import { useState, useEffect } from 'react';
import { Task, Workspace, Habit, Goal, FocusLog, ProductivitySummary, UserSession } from './types';

// Let's create a modular state structure that can be accessed across views
export interface AppDatabase {
  currentUser: UserSession | null;
  workspaces: Workspace[];
  tasks: Task[];
  habits: Habit[];
  goals: Goal[];
  focusLogs: FocusLog[];
  notifications: { id: string; type: string; title: string; text: string; read: boolean; createdAt: string }[];
}

export const useAppState = () => {
  const [db, setDb] = useState<AppDatabase | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [theme, setThemeState] = useState<'dark' | 'light'>('dark');
  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string>('all');
  const [authError, setAuthError] = useState<string | null>(null);

  // Synchronize dynamic dark/light theme classes on body
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setThemeState(nextTheme);
    if (nextTheme === 'light') {
      document.body.style.backgroundColor = '#f9fafb';
      document.body.style.color = '#1f2937';
    } else {
      document.body.style.backgroundColor = '#0c0d0e';
      document.body.style.color = '#f3f4f6';
    }
  };

  const fetchDatabase = async () => {
    try {
      setLoading(true);
      setAuthError(null);
      const token = localStorage.getItem('flowsync-token');
      const headers: Record<string, string> = {};
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      const res = await fetch('/api/db', { headers });
      if (!res.ok) throw new Error('Unauthenticated user session.');
      const data = await res.json();
      setDb(data);
    } catch (err: any) {
      console.error('[FlowSync db fetch error]', err);
    } finally {
      setLoading(false);
    }
  };

  const saveDatabase = async (updatedDb: AppDatabase) => {
    try {
      setSaving(true);
      const token = localStorage.getItem('flowsync-token');
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      const res = await fetch('/api/db/update', {
        method: 'POST',
        headers,
        body: JSON.stringify(updatedDb),
      });
      if (!res.ok) throw new Error('Failed to save to cloud database');
    } catch (err) {
      console.error('[FlowSync db save error]', err);
    } finally {
      setSaving(false);
    }
  };

  // Fetch db on setup
  useEffect(() => {
    fetchDatabase();
    // Default system check
    const savedTheme = localStorage.getItem('flowsync-theme') as 'dark' | 'light';
    if (savedTheme) {
      setThemeState(savedTheme);
      if (savedTheme === 'light') {
        document.body.style.backgroundColor = '#f9fafb';
        document.body.style.color = '#1f2937';
      }
    }
  }, []);

  const updateStateAndSync = (updater: (prev: AppDatabase) => AppDatabase) => {
    if (!db) return;
    const nextState = updater(db);
    setDb(nextState);
    saveDatabase(nextState);
  };

  // Auth Operations
  const handleLogin = async (email: string, nameOrPassword?: string): Promise<boolean> => {
    try {
      setLoading(true);
      setAuthError(null);
      const password = nameOrPassword || 'password';
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Identity verification failed.');
      }
      if (data.user && data.user.token) {
        localStorage.setItem('flowsync-token', data.user.token);
        const dbRes = await fetch('/api/db', {
          headers: { 'Authorization': `Bearer ${data.user.token}` }
        });
        const dbData = await dbRes.json();
        setDb(dbData);
        return true;
      }
      return false;
    } catch (err: any) {
      setAuthError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (name: string, email: string, password?: string): Promise<boolean> => {
    try {
      setLoading(true);
      setAuthError(null);
      const pass = password || 'password';
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password: pass }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Account generation failed.');
      }
      if (data.user && data.user.token) {
        localStorage.setItem('flowsync-token', data.user.token);
        const dbRes = await fetch('/api/db', {
          headers: { 'Authorization': `Bearer ${data.user.token}` }
        });
        const dbData = await dbRes.json();
        setDb(dbData);
        return true;
      }
      return false;
    } catch (err: any) {
      setAuthError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('flowsync-token');
    setDb({
      currentUser: null,
      workspaces: [],
      tasks: [],
      habits: [],
      goals: [],
      focusLogs: [],
      notifications: []
    });
  };

  // Task Operations
  const addTask = (taskData: Omit<Task, 'id' | 'timeSpent' | 'comments' | 'isAiGenerated'> & { isAiGenerated?: boolean }) => {
    const newTask: Task = {
      ...taskData,
      id: 'task-' + Math.random().toString(36).substr(2, 6),
      timeSpent: 0,
      comments: [],
    };
    updateStateAndSync((prev) => ({
      ...prev,
      tasks: [newTask, ...prev.tasks],
    }));
    triggerNotification('task', 'New Task Scheduled', `Drafted task: "${newTask.title}"`);
    return newTask;
  };

  const updateTask = (updatedTask: Task) => {
    updateStateAndSync((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)),
    }));
  };

  const deleteTask = (taskId: string) => {
    updateStateAndSync((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== taskId),
    }));
  };

  const toggleSubtask = (taskId: string, subtaskId: string) => {
    updateStateAndSync((prev) => {
      const nextTasks = prev.tasks.map((t) => {
        if (t.id !== taskId) return t;
        const nextSubtasks = t.subtasks.map((st) =>
          st.id === subtaskId ? { ...st, completed: !st.completed } : st
        );
        
        // Auto-advance task status to "Done" if all subtasks are finished (optional helper)
        let nextStatus = t.status;
        const allCompleted = nextSubtasks.every((st) => st.completed);
        const originallyInTodo = t.status === 'Todo' || t.status === 'In Progress';
        if (allCompleted && originallyInTodo && nextSubtasks.length > 0) {
          nextStatus = 'Review';
        }

        return {
          ...t,
          subtasks: nextSubtasks,
          status: nextStatus,
        };
      });
      return { ...prev, tasks: nextTasks };
    });
  };

  const addTaskComment = (taskId: string, text: string) => {
    if (!db || !db.currentUser) return;
    const newComment = {
      id: 'c-' + Math.random().toString(36).substr(2, 6),
      authorName: db.currentUser.name,
      authorAvatar: db.currentUser.avatar,
      text,
      createdAt: new Date().toISOString(),
    };
    updateStateAndSync((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => {
        if (t.id !== taskId) return t;
        return {
          ...t,
          comments: [...(t.comments || []), newComment],
        };
      }),
    }));
    triggerNotification('comment', 'New Comment Added', `${db.currentUser.name} commented on a workspace task.`);
  };

  // Habit Operations
  const toggleHabit = (habitId: string) => {
    const todayStr = new Date('2026-05-21T17:04:49Z').toISOString().split('T')[0];
    updateStateAndSync((prev) => {
      const nextHabits = prev.habits.map((h) => {
        if (h.id !== habitId) return h;
        const isCompletedToday = h.completedDays.includes(todayStr);
        let nextCompletedDays = [...h.completedDays];
        let nextStreak = h.streak;

        if (isCompletedToday) {
          nextCompletedDays = nextCompletedDays.filter((d) => d !== todayStr);
          nextStreak = Math.max(0, h.streak - 1);
        } else {
          nextCompletedDays.push(todayStr);
          nextStreak = h.streak + 1;
        }

        return {
          ...h,
          completedDays: nextCompletedDays,
          streak: nextStreak,
        };
      });
      return { ...prev, habits: nextHabits };
    });
  };

  const createHabit = (title: string, frequency: 'daily' | 'weekly') => {
    const newHabit: Habit = {
      id: 'hab-' + Math.random().toString(36).substr(2, 6),
      title,
      streak: 0,
      completedDays: [],
      frequency,
    };
    updateStateAndSync((prev) => ({
      ...prev,
      habits: [...prev.habits, newHabit],
    }));
  };

  // Focused Pomodoro Logging
  const addFocusTrack = (durationSeconds: number, taskId?: string, taskTitle?: string) => {
    const newLog: FocusLog = {
      id: 'log-' + Math.random().toString(36).substr(2, 6),
      durationSeconds,
      taskId,
      taskTitle,
      completedAt: new Date().toISOString(),
    };
    updateStateAndSync((prev) => {
      // Also update timeSpent on the associated task if exists
      const nextTasks = taskId
        ? prev.tasks.map((t) => (t.id === taskId ? { ...t, timeSpent: (t.timeSpent || 0) + durationSeconds } : t))
        : prev.tasks;

      return {
        ...prev,
        focusLogs: [newLog, ...prev.focusLogs],
        tasks: nextTasks,
      };
    });
    triggerNotification('ai', 'Focus Block Achieved', `Logged ${Math.round(durationSeconds / 60)}m focus time successfully.`);
  };

  // Goal Tracker
  const updateGoalProgress = (goalId: string, value: number) => {
    updateStateAndSync((prev) => ({
      ...prev,
      goals: prev.goals.map((g) => (g.id === goalId ? { ...g, currentValue: value } : g)),
    }));
  };

  const createGoal = (goalData: Omit<Goal, 'id'>) => {
    const newGoal: Goal = {
      ...goalData,
      id: 'goal-' + Math.random().toString(36).substr(2, 6),
    };
    updateStateAndSync((prev) => ({
      ...prev,
      goals: [...prev.goals, newGoal],
    }));
  };

  // Workspace Operations
  const createNewWorkspace = (name: string, description: string, code: string) => {
    if (!db || !db.currentUser) return;
    const newWorkspace: Workspace = {
      id: 'ws-' + Math.random().toString(36).substr(2, 6),
      name,
      code: code.toUpperCase(),
      description,
      members: [
        {
          name: db.currentUser.name,
          email: db.currentUser.email,
          avatar: db.currentUser.avatar,
          role: 'Owner',
        },
      ],
    };
    updateStateAndSync((prev) => ({
      ...prev,
      workspaces: [...prev.workspaces, newWorkspace],
    }));
    triggerNotification('workspace', 'Workspace Created', `Created shared hub: "${newWorkspace.name}"`);
    return newWorkspace;
  };

  const joinWorkspaceCode = (code: string) => {
    if (!db || !db.currentUser) return null;
    const cleanCode = code.toUpperCase().trim();
    const foundWs = db.workspaces.find((w) => w.code === cleanCode);
    if (!foundWs) return null;

    // Check if already member
    const isMember = foundWs.members.some((m) => m.email === db.currentUser?.email);
    if (isMember) return foundWs;

    const updatedWs = {
      ...foundWs,
      members: [
        ...foundWs.members,
        {
          name: db.currentUser.name,
          email: db.currentUser.email,
          avatar: db.currentUser.avatar,
          role: 'Member' as const,
        },
      ],
    };

    updateStateAndSync((prev) => ({
      ...prev,
      workspaces: prev.workspaces.map((w) => (w.id === foundWs.id ? updatedWs : w)),
    }));
    triggerNotification('workspace', 'Joined Workspace', `Successfully linked into "${foundWs.name}" workspace.`);
    return updatedWs;
  };

  // Push Notifications Mock/Trigger
  const triggerNotification = (type: string, title: string, text: string) => {
    const newNotif = {
      id: 'n-' + Math.random().toString(36).substr(2, 6),
      type,
      title,
      text,
      read: false,
      createdAt: new Date().toISOString(),
    };
    // Update local state and sync back
    setDb((prev) => {
      if (!prev) return null;
      const updated = {
        ...prev,
        notifications: [newNotif, ...prev.notifications].slice(0, 30), // keep max 30
      };
      // Keep silent save or sync
      return updated;
    });
  };

  const clearNotifications = () => {
    updateStateAndSync((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  // Summary Metrics Analysis Helper
  const getProductivitySummary = (): ProductivitySummary => {
    if (!db) return { completionRate: 0, tasksCompleted: 0, focusTimeMinutes: 0, activeStreak: 0, insights: [] };

    const totalTasks = db.tasks.length;
    const finishedTasks = db.tasks.filter((t) => t.status === 'Done').length;
    const completionRate = totalTasks > 0 ? Math.round((finishedTasks / totalTasks) * 100) : 0;

    const totalFocusSec = db.focusLogs.reduce((acc, log) => acc + log.durationSeconds, 0);
    const focusTimeMinutes = Math.round(totalFocusSec / 60);

    const activeStreak = db.habits.reduce((max, h) => (h.streak > max ? h.streak : max), 0);

    return {
      completionRate,
      tasksCompleted: finishedTasks,
      focusTimeMinutes,
      activeStreak,
      insights: db.notifications.filter((n) => n.type === 'ai').map((n) => n.text),
    };
  };

  return {
    db,
    loading,
    saving,
    theme,
    toggleTheme,
    activeWorkspaceId,
    setActiveWorkspaceId,
    handleLogin,
    handleRegister,
    handleLogout,
    authError,
    addTask,
    updateTask,
    deleteTask,
    toggleSubtask,
    addTaskComment,
    toggleHabit,
    createHabit,
    addFocusTrack,
    updateGoalProgress,
    createGoal,
    createNewWorkspace,
    joinWorkspaceCode,
    clearNotifications,
    triggerNotification,
    getProductivitySummary,
  };
};
