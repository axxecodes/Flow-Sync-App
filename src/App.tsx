import React, { useState, useEffect, useRef } from 'react';
import { 
  useAppState, 
  AppDatabase 
} from './store';
import { 
  Task, 
  SubTask, 
  Habit, 
  Goal, 
  Workspace 
} from './types';
import { 
  Sparkles, 
  Layers, 
  CheckSquare, 
  Clock, 
  Calendar, 
  TrendingUp, 
  Users, 
  Settings, 
  Bot, 
  Plus, 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  Play, 
  Pause, 
  RotateCcw, 
  Check, 
  Trash2, 
  ArrowRight, 
  Flag, 
  Bookmark, 
  ChevronRight, 
  X, 
  MessageSquare, 
  Download, 
  Sliders, 
  Globe, 
  User, 
  Zap, 
  HelpCircle,
  Hash,
  Activity,
  PlusCircle,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  Cell 
} from 'recharts';

export default function App() {
  const {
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
  } = useAppState();

  // Navigation and Layout View States
  const [activeTab, setActiveTab] = useState<'dashboard' | 'tasks' | 'calendar' | 'analytics' | 'team' | 'ai' | 'settings'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Dialog Open States
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [isWorkspaceModalOpen, setIsWorkspaceModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);
  
  // Assistant Chat States
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; content: string; timestamp: Date }[]>([
    {
      role: 'assistant',
      content: "Hello Elena, I'm FlowSync AI. I've synced your performance timeline and designed three automated optimization tracks for today. How can I boost your workflow productivity?",
      timestamp: new Date(),
    }
  ]);
  const [isAiCalculating, setIsAiCalculating] = useState(false);
  const [aiInsights, setAiInsights] = useState<string[]>([
    '⚡ **High Cognitive Cost Detected**: You have three critical dependencies on CSS Rendering paths today. Address them before midday fatigue.',
    '💧 **Habit Consistency Award**: Elena, your 7-day hydration goal is perfectly on target. Your productivity index went up by 12% over yesterday.',
    '📈 **Workspace Focus Velocity**: Deep Focus block "Draft onboarding flows" accounted for 60% of focus duration. Double down on block timing.'
  ]);

  // Pomodoro Focus Timer Local States
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerDuration, setTimerDuration] = useState(1500); // 25 mins in seconds
  const [activeTimerTaskId, setActiveTimerTaskId] = useState<string>('');
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Form Field States
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<'Low' | 'Medium' | 'High' | 'Critical'>('Medium');
  const [newTaskCategory, setNewTaskCategory] = useState('Design System & UX');
  const [newTaskDueDate, setNewTaskDueDate] = useState('2026-05-22');
  const [newTaskTagsString, setNewTaskTagsString] = useState('UI, Layout');

  // Interactive comments state
  const [newCommentText, setNewCommentText] = useState('');

  // New Habit local draft
  const [newHabitTitle, setNewHabitTitle] = useState('');
  const [newHabitFreq, setNewHabitFreq] = useState<'daily' | 'weekly'>('daily');

  // New Goal local draft
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalCategory, setNewGoalCategory] = useState('Engineering');
  const [newGoalTarget, setNewGoalTarget] = useState(100);
  const [newGoalUnit, setNewGoalUnit] = useState('units');

  // Join workspace local code
  const [workspaceJoinCode, setWorkspaceJoinCode] = useState('');
  const [newWsName, setNewWsName] = useState('');
  const [newWsCode, setNewWsCode] = useState('');
  const [newWsDesc, setNewWsDesc] = useState('');

  // Simple authentication triggers (Onboarding layout triggers)
  const [authEmail, setAuthEmail] = useState('');
  const [authName, setAuthName] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  // Platform Google Analytics states
  const [platformAnalytics, setPlatformAnalytics] = useState<any>(null);
  const [loadingAnalytics, setLoadingAnalytics] = useState<boolean>(false);

  const fetchPlatformAnalytics = async () => {
    try {
      setLoadingAnalytics(true);
      const res = await fetch('/api/analytics');
      const data = await res.json();
      setPlatformAnalytics(data);
    } catch (err) {
      console.error('Failed to resolve platform analytics', err);
    } finally {
      setLoadingAnalytics(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'analytics') {
      fetchPlatformAnalytics();
    }
  }, [activeTab]);

  // Google Analytics Initialization & custom event tracking
  useEffect(() => {
    const trackingId = import.meta.env.VITE_GA_TRACKING_ID;
    if (!trackingId) return;

    // Standard dynamic injection of gtag script tags
    const script1 = document.createElement('script');
    script1.async = true;
    script1.src = `https://www.googletagmanager.com/gtag/js?id=${trackingId}`;
    document.head.appendChild(script1);

    const script2 = document.createElement('script');
    script2.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${trackingId}', { 'page_title': 'FlowSync App' });
    `;
    document.head.appendChild(script2);

    console.log(`[Google Analytics] Initialized tracking bundle using ID: ${trackingId}`);
  }, []);

  // Track pageviews whenever tabs switch
  useEffect(() => {
    const trackingId = import.meta.env.VITE_GA_TRACKING_ID;
    if (trackingId && (window as any).gtag) {
      (window as any).gtag('event', 'screen_view', {
        app_name: 'FlowSync',
        screen_name: activeTab
      });
    }
  }, [activeTab]);

  // Voice command simulation mock
  const [isListeningVoice, setIsListeningVoice] = useState(false);

  // Trigger loading details of AI schedule recommendations from Server API
  const fetchAISuggestions = async () => {
    setIsAiCalculating(true);
    try {
      const res = await fetch('/api/ai/suggest', { method: 'POST' });
      const data = await res.json();
      if (data.insights) {
        setAiInsights(data.insights);
        triggerNotification('ai', 'AI Insights Synced', 'Successfully generated latest workspace productivity forecasts.');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiCalculating(false);
    }
  };

  // Run AI schedule alignment simulation 
  const applyAIScheduleAlignment = () => {
    setIsAiCalculating(true);
    setTimeout(() => {
      setIsAiCalculating(false);
      triggerNotification('ai', 'Smart Schedule Leveraged', 'Tasks auto-prioritized and distributed perfectly across Elena’s calendar windows.');
    }, 1500);
  };

  // Trigger breakdown checklist using server API
  const triggerAiSubtaskBreakdown = async (task: Task) => {
    setIsAiCalculating(true);
    try {
      const res = await fetch('/api/ai/breakdown', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: task.title, description: task.description })
      });
      const data = await res.json();
      if (data.subtasks) {
        const formattedSubtasks: SubTask[] = data.subtasks.map((st: any, i: number) => ({
          id: `subt-${Math.random().toString(36).substr(2, 4)}-${i}`,
          title: st.title,
          completed: false,
        }));
        const updatedTaskObj = {
          ...task,
          subtasks: [...task.subtasks, ...formattedSubtasks]
        };
        updateTask(updatedTaskObj);
        setSelectedTask(updatedTaskObj);
        triggerNotification('ai', 'Checklist Generated', `Smart decomposed "${task.title}" with 3 AI-suggested milestones.`);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiCalculating(false);
    }
  };

  // Chat message engine
  const handleSendChatMessage = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim();
    setChatInput('');
    const updatedMessages = [
      ...chatMessages,
      { role: 'user' as const, content: userMsg, timestamp: new Date() }
    ];
    setChatMessages(updatedMessages);

    setIsAiCalculating(true);
    try {
      // Direct call to our beautiful backend
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({ role: m.role, content: m.content })),
          taskContext: selectedTask ? { title: selectedTask.title, description: selectedTask.description } : null
        })
      });
      const data = await res.json();
      if (data.responseText) {
        setChatMessages(prev => [
          ...prev,
          { role: 'assistant', content: data.responseText, timestamp: new Date() }
        ]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiCalculating(false);
    }
  };

  // Trigger quick voice task creation mock
  const handleVoiceInputSim = () => {
    setIsListeningVoice(true);
    setTimeout(() => {
      setIsListeningVoice(false);
      const voiceTaskTitle = 'Release production security hotfix bundle';
      addTask({
        title: voiceTaskTitle,
        description: 'Transcribed from voice: Safeguard key dependencies and compile safe boundaries.',
        status: 'Todo',
        priority: 'Critical',
        dueDate: '2026-05-23',
        category: 'Design System & UX',
        tags: ['Voice', 'Hotfix'],
        subtasks: [{ id: 'vs-1', title: 'Verify dependencies tree integrity', completed: false }],
        dependencies: []
      });
      triggerNotification('task', 'Voice Task Transcribed', `Understood: "${voiceTaskTitle}"`);
    }, 2500);
  };

  // Focus Timer Clock ticker
  useEffect(() => {
    if (isTimerRunning) {
      timerIntervalRef.current = setInterval(() => {
        setTimerDuration((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
            // Log focus session completed!
            const associatedTask = db?.tasks.find(t => t.id === activeTimerTaskId);
            addFocusTrack(1500, activeTimerTaskId || undefined, associatedTask?.title);
            return 1500;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    }
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [isTimerRunning, activeTimerTaskId, db]);

  const handleStartTimer = () => {
    setIsTimerRunning(true);
    triggerNotification('ai', 'Focus Engine Initialized', 'Deep work mode activated. Distraction shields are online.');
  };

  const handlePauseTimer = () => {
    setIsTimerRunning(false);
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setTimerDuration(1500);
  };

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  // Dynamic status badges mapping
  const getPriorityStyle = (priority: string) => {
    switch(priority) {
      case 'Critical': 
        return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
      case 'High': 
        return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'Medium': 
        return 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20';
      default: 
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  // Filter tasks based on search index and workspace filter
  const filteredTasks = db?.tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          task.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (activeWorkspaceId === 'all') return matchesSearch;
    const ws = db.workspaces.find(w => w.id === activeWorkspaceId);
    return matchesSearch && task.category === ws?.name;
  }) || [];

  // Metrics summary calculated from the live store
  const summary = getProductivitySummary();

  // Export utility for CSV file downloading
  const handleExportCSV = () => {
    if (!db) return;
    const headers = ['ID', 'Title', 'Status', 'Priority', 'Due Date', 'Category', 'Time Spent (Sec)'];
    const rows = db.tasks.map(t => [
      t.id, 
      `"${t.title.replace(/"/g, '""')}"`, 
      t.status, 
      t.priority, 
      t.dueDate, 
      t.category, 
      t.timeSpent || 0
    ]);
    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `flowsync-task-report-2026.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerNotification('ai', 'Data Export Accomplished', 'Successfully generated and compiled CSV work logs.');
  };

  // Quick preset triggers for chatbot
  const launchPresetAssistantQuery = async (promptText: string) => {
    setChatInput(promptText);
    setTimeout(() => {
      // Trigger chatbot sending directly
      const btn = document.getElementById('chat-send-btn');
      if (btn) btn.click();
    }, 100);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-[#0c0d0e] text-slate-300 font-sans">
        <div className="relative mb-6">
          <div className="w-16 h-16 rounded-2xl border-2 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-indigo-400 animate-pulse" />
          </div>
        </div>
        <h2 className="text-xl font-display font-semibold text-white tracking-wide">Syncing Workspace Environment...</h2>
        <p className="text-xs text-slate-500 mt-2 font-mono">FLOWSYNC COGNITIVE CORE v2.4</p>
      </div>
    );
  }

  // ONBOARDING / LANDING PAGE FOR NON-AUTHENTICATED USERS
  if (!db?.currentUser) {
    return (
      <div className="min-h-screen bg-[#0c0d0e] text-slate-300 flex flex-col px-4 font-sans relative overflow-hidden selection:bg-indigo-500 selection:text-white pb-16">
        <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-indigo-900/10 via-transparent to-transparent pointer-events-none"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/5 blur-[120px] rounded-full"></div>

        {/* Top Navbar */}
        <header className="max-w-6xl w-full mx-auto py-6 flex justify-between items-center border-b border-white/5 relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-white tracking-tight">FlowSync</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
            <a href="#ai" className="hover:text-white transition-colors">AI Core</a>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => handleLogin('elena.r@flowsync.io', 'password')}
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Demo Access
            </button>
            <a 
              href="#onboard-box" 
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-600/20 transition-all duration-200"
            >
              Get Started
            </a>
          </div>
        </header>

        {/* Hero Section */}
        <main className="max-w-6xl w-full mx-auto flex-1 flex flex-col items-center mt-12 md:mt-20 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/[0.03] border border-white/10 rounded-full text-xs font-semibold text-indigo-400 mb-6 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5" />
            Intelligent Task Orchestration Suite
          </div>

          <h1 className="text-4xl md:text-7xl font-display font-bold text-white tracking-tight max-w-4xl leading-[1.1] mb-6">
            The intelligent center for <span className="bg-gradient-to-r from-indigo-400 via-indigo-200 to-violet-400 bg-clip-text text-transparent">fast workspaces</span>.
          </h1>

          <p className="text-base md:text-lg text-slate-400 max-w-2xl leading-relaxed mb-10">
            Inspired by Linear, Notion and Apple ergonomics. FlowSync marries high-speed project checklist boards, granular focus blocks, custom habits tracking, and local workspace sync.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-20">
            <a 
              href="#onboard-box" 
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 rounded-xl text-sm font-semibold shadow-xl shadow-indigo-600/20 transition-all"
            >
              Create Account Workspace
            </a>
            <button 
              onClick={() => handleLogin('elena.r@flowsync.io', 'password')}
              className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-3.5 rounded-xl text-sm font-semibold backdrop-blur-sm transition-all flex items-center gap-2"
            >
              Interactive Preview <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Preview Container Card */}
          <div className="w-full max-w-5xl rounded-2xl border border-white/10 bg-white/[0.01] p-2 backdrop-blur-md mb-24 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0c0d0e] border border-white/10 px-3 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase text-slate-500 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-ping"></span>
              Live Product Sandbox View
            </div>
            
            <div className="rounded-xl overflow-hidden bg-[#121315]/90 border border-white/5 p-6 flex flex-col md:flex-row gap-6 text-left">
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500/70"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/70"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/70"></div>
                  <span className="text-xs font-mono text-slate-500 ml-2">CORE-UX • Taskboard Interface</span>
                </div>
                
                <div className="space-y-3">
                  <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 flex justify-between items-center">
                    <div>
                      <h4 className="text-sm font-semibold text-white">Reflow key layout framework assets</h4>
                      <p className="text-xs text-slate-500 mt-0.5">Marketing • High Priority</p>
                    </div>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300">Pending</span>
                  </div>

                  <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 flex justify-between items-center opacity-60">
                    <div>
                      <h4 className="text-sm font-semibold text-white line-through">Draft design system tokens</h4>
                      <p className="text-xs text-slate-500 mt-0.5">Design • Completed</p>
                    </div>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-green-500/20 border border-green-500/30 text-green-300">Done</span>
                  </div>
                </div>
              </div>
              
              <div className="w-full md:w-80 bg-white/[0.02] border border-white/5 rounded-xl p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-white">AI Real-time Optimizer</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  "Grouping task workflows regarding Onboarding Flow will minimize context switching penalties by 18%."
                </p>
                <div className="pt-2 border-t border-white/5 flex justify-between items-center text-[11px] text-slate-500">
                  <span>Workspace Consistency</span>
                  <span className="text-indigo-400 font-bold">12 Days Streak</span>
                </div>
              </div>
            </div>
          </div>

          {/* Features Column Grid */}
          <section id="features" className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 text-left mb-24">
            <div className="bg-white/[0.01] border border-white/5 p-6 rounded-2xl">
              <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-400 mb-4">
                <Bot className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Cognitive AI Assistant</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Break large tasks into instant checklist subtasks, generate key productivity metrics, and design optimal schedules.
              </p>
            </div>

            <div className="bg-white/[0.01] border border-white/5 p-6 rounded-2xl">
              <div className="w-10 h-10 bg-violet-500/10 border border-violet-500/20 rounded-xl flex items-center justify-center text-violet-400 mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Deep Focus Blocks</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Log deep work sections directly within granular tasks with the Pomodoro tracker. Protect concentration loops.
              </p>
            </div>

            <div className="bg-white/[0.01] border border-white/5 p-6 rounded-2xl">
              <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400 mb-4">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Shared Workspace Clusters</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Join or instantiate work rooms using alphanumeric pairing keys. Align checklist items with team comments.
              </p>
            </div>
          </section>

          {/* Secure Workspace Authentication / Sign Onboarding Form */}
          <div id="onboard-box" className="w-full max-w-md rounded-2xl border border-white/10 bg-[#121315]/80 p-8 text-left backdrop-blur-md relative mx-auto scroll-mt-6">
            
            {/* Auth Mode Toggle Tabs */}
            <div className="flex border-b border-white/10 mb-6 font-sans">
              <button
                type="button"
                className={`flex-1 pb-3 text-sm font-semibold border-b-2 transition-all ${
                  authMode === 'login'
                    ? 'border-indigo-500 text-white'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
                onClick={() => {
                  setAuthMode('login');
                  setAuthPassword('');
                }}
              >
                Log In
              </button>
              <button
                type="button"
                className={`flex-1 pb-3 text-sm font-semibold border-b-2 transition-all ${
                  authMode === 'signup'
                    ? 'border-indigo-500 text-white'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
                onClick={() => {
                  setAuthMode('signup');
                  setAuthPassword('');
                }}
              >
                Sign Up
              </button>
            </div>

            <div className="text-center mb-6 font-sans">
              <h3 className="text-xl font-display font-medium text-white tracking-wide">
                {authMode === 'login' ? 'Welcome Back to FlowSync' : 'Create FlowSync Account'}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {authMode === 'login'
                  ? 'Access your personal task center and synchronized metrics.'
                  : 'Establish a new secure workspace and seed your state database.'}
              </p>
            </div>

            {authError && (
              <div className="mb-4 p-3.5 bg-red-500/10 border border-red-500/20 text-red-200 text-xs rounded-xl backdrop-blur-sm shadow-inner flex items-center gap-2">
                <Lock className="w-4 h-4 text-red-400 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={async (e) => {
              e.preventDefault();
              if (authMode === 'login') {
                if (!authEmail || !authPassword) {
                  triggerNotification('ai', 'Credentials Required', 'Please supply valid email and password.');
                  return;
                }
                const success = await handleLogin(authEmail, authPassword);
                if (success) {
                  triggerNotification('ai', 'Access Granted', 'Successfully reconnected to your workspace.');
                }
              } else {
                if (!authEmail || !authName || !authPassword) {
                  triggerNotification('ai', 'Details Required', 'Please fill in all details for registration.');
                  return;
                }
                const success = await handleRegister(authName, authEmail, authPassword);
                if (success) {
                  triggerNotification('ai', 'Workspace Provisioned', 'A dynamic personal database was successfully established.');
                }
              }
            }} className="space-y-4">
              
              {authMode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">User Name</label>
                  <input 
                    type="text" 
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="Elena Rostova" 
                    className="w-full bg-[#0c0d0e] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    required={authMode === 'signup'}
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                <input 
                  type="email" 
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="name@company.com" 
                  className="w-full bg-[#0c0d0e] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Password</label>
                <input 
                  type="password" 
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full bg-[#0c0d0e] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  required
                />
              </div>

              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-semibold transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2"
                >
                  {authMode === 'login' ? 'Log In Securely' : 'Configure Personal Hub'} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>

            <div className="mt-6 pt-6 border-t border-white/5 text-center space-y-2">
              <span className="block text-[11px] text-slate-500">
                {authMode === 'login' 
                  ? "Don't have an account? Click the 'Sign Up' tab to configure your own persistent workspace."
                  : "Already have an account? Toggle 'Log In' or use email elena.r@flowsync.io with password 'password' for demo."}
              </span>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className={`flex min-h-screen ${theme === 'light' ? 'bg-[#F4F7FA] text-slate-800' : 'bg-[#0c0d0e] text-slate-300'} font-sans antialiased overflow-x-hidden selection:bg-indigo-500 selection:text-white`}>
      {/* SIDEBAR NAVIGATION - Premium Linear UI style */}
      <aside className={`w-64 fixed inset-y-0 left-0 flex flex-col z-30 transition-colors border-r ${theme === 'light' ? 'bg-white border-slate-200' : 'bg-[#121315] border-white/5'}`}>
        {/* Hub Logo */}
        <div className="p-6 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Zap className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="font-display font-bold text-lg text-white tracking-tight">FlowSync</span>
          </div>
          <span className="text-[9px] font-mono tracking-wider bg-white/5 text-slate-400 px-1.5 py-0.5 rounded">v2.4</span>
        </div>

        {/* Workspace Selector Segment */}
        <div className="p-4 border-b border-white/5">
          <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">Scope Filters</label>
          <div className="relative">
            <select 
              value={activeWorkspaceId} 
              onChange={(e) => {
                setActiveWorkspaceId(e.target.value);
                triggerNotification('workspace', 'Workspace Scope Filtered', `View filtered strictly.`);
              }}
              className="w-full text-xs font-medium px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500 appearance-none cursor-pointer"
            >
              <option value="all" className="bg-[#121315]">All Shared Areas</option>
              {db.workspaces.map((ws) => (
                <option key={ws.id} value={ws.id} className="bg-[#121315]">{ws.name}</option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none text-slate-500">
              <ChevronRight className="w-3 h-3 rotate-90" />
            </div>
          </div>
        </div>

        {/* Primary Navigation links with Dynamic count badges */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          <button 
            onClick={() => setActiveTab('dashboard')} 
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <Layers className="w-4 h-4" />
            Dashboard
          </button>

          <button 
            onClick={() => setActiveTab('tasks')} 
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'tasks' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <span className="flex items-center gap-3">
              <CheckSquare className="w-4 h-4" />
              Taskboards
            </span>
            <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full text-white">{db.tasks.filter(t => t.status !== 'Done').length}</span>
          </button>

          <button 
            onClick={() => setActiveTab('calendar')} 
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'calendar' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <Calendar className="w-4 h-4" />
            Timeline View
          </button>

          <button 
            onClick={() => setActiveTab('analytics')} 
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'analytics' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <span className="flex items-center gap-3">
              <TrendingUp className="w-4 h-4" />
              Metrics Insights
            </span>
            <span className="text-[10px] font-bold text-emerald-400">+{summary.completionRate}%</span>
          </button>

          <button 
            onClick={() => setActiveTab('team')} 
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'team' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <span className="flex items-center gap-3">
              <Users className="w-4 h-4" />
              SaaS Workspaces
            </span>
            <span className="text-xs bg-indigo-500/20 text-indigo-400 px-1.5 py-0.5 rounded font-mono">x{db.workspaces.length}</span>
          </button>

          <div className="pt-4 pb-1 px-3.5 text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center justify-between">
            <span>AI Copilot Core</span>
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
          </div>

          <button 
            onClick={() => setActiveTab('ai')} 
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'ai' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <Bot className="w-4 h-4" />
            AI Assistant Chat
          </button>

          <button 
            onClick={() => setActiveTab('settings')} 
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'settings' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <Settings className="w-4 h-4" />
            Settings & Safety
          </button>
        </nav>

        {/* Streak Consistency Banner */}
        <div className="p-4 mx-3 my-2 rounded-xl bg-gradient-to-br from-indigo-900/40 via-indigo-950/30 to-slate-900 border border-white/5 text-left">
          <div className="flex items-center gap-2 mb-1.5 ">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-xs font-bold text-white uppercase tracking-wider">Consistency Streak</span>
          </div>
          <p className="text-2xl font-bold text-indigo-300 font-mono inline-flex items-baseline gap-1">
            {summary.activeStreak} <span className="text-xs text-slate-400 font-sans font-normal">Active streak days</span>
          </p>
          <div className="mt-2 h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-500 rounded-full transition-all" 
              style={{ width: `${Math.min(100, Math.max(15, summary.activeStreak * 12.5))}%` }}
            ></div>
          </div>
        </div>

        {/* Current Active User Profile Card */}
        <div className="p-4 border-t border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img 
              src={db.currentUser.avatar} 
              alt={db.currentUser.name} 
              className="w-8 h-8 rounded-full border border-indigo-500/20 object-cover" 
            />
            <div className="overflow-hidden">
              <h4 className="text-xs font-bold text-white truncate">{db.currentUser.name}</h4>
              <p className="text-[10px] text-slate-500 truncate">{db.currentUser.email}</p>
            </div>
          </div>

          <button 
            onClick={handleLogout} 
            title="Log Out Session" 
            className="p-1.5 hover:bg-white/5 rounded-lg text-slate-500 hover:text-rose-400 transition-all"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* CORE VIEWPORT CAROUSEL */}
      <div className="flex-1 min-h-screen pl-64 flex flex-col relative">
        
        {/* TOP COMPONENT HEADER BAR */}
        <header className={`h-16 border-b fixed top-0 right-0 left-64 z-20 flex items-center justify-between px-8 backdrop-blur-md transition-all ${theme === 'light' ? 'bg-white/85 border-slate-200 text-slate-800' : 'bg-[#0c0d0e]/85 border-white/5 text-white'}`}>
          
          {/* Action Search Bar */}
          <div className="relative w-96">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 pointer-events-none">
              <Search className="w-4 h-4" />
            </span>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search workspaces (e.g. UX, CSS)..." 
              className={`block w-full pl-9 pr-4 py-1.5 border rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-transparent ${theme === 'light' ? 'bg-slate-100/70 border-slate-200' : 'bg-white/5 border-white/10 text-white'}`}
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-2 flex items-center text-slate-500 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Quick Actions Panel */}
          <div className="flex items-center gap-4">
            
            {/* Syncing State Indicator */}
            {saving ? (
              <span className="text-[10px] font-mono font-semibold text-indigo-400 flex items-center gap-1.5 animate-pulse">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-ping"></span>
                Autosyncing
              </span>
            ) : (
              <span className="text-[10px] font-mono font-medium text-slate-500 flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded">
                Cloud Synced
              </span>
            )}

            {/* AI Agent Status Button */}
            <div 
              onClick={fetchAISuggestions}
              className="flex items-center gap-2 px-3 py-1 bg-indigo-500/10 hover:bg-indigo-500/20 rounded-full text-xs font-bold text-indigo-400 cursor-pointer border border-indigo-500/20 transition-all hover:-translate-y-0.5"
            >
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              AI PILOT LIVE
            </div>

            {/* Notification bell dropdown toggle */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowNotificationsDropdown(!showNotificationsDropdown);
                  clearNotifications();
                }}
                className={`p-2 rounded-lg relative transition-all ${theme === 'light' ? 'hover:bg-slate-100 text-slate-500' : 'hover:bg-white/5 text-slate-400 hover:text-white'}`}
              >
                <Bell className="w-4.5 h-4.5" />
                {db.notifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></span>
                )}
              </button>

              {/* Slide notification dropdown */}
              {showNotificationsDropdown && (
                <div className={`absolute right-0 mt-2.5 w-80 rounded-xl border p-4 shadow-xl z-50 text-left ${theme === 'light' ? 'bg-white border-slate-200' : 'bg-[#121315] border-white/10 text-white'}`}>
                  <div className="flex items-center justify-between pb-2 border-b border-white/5 mb-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Workspace Alerts</h4>
                    <button 
                      onClick={() => setShowNotificationsDropdown(false)} 
                      className="text-slate-500 hover:text-white text-xs"
                    >
                      Close
                    </button>
                  </div>
                  <div className="max-h-64 overflow-y-auto space-y-2.5 pr-1">
                    {db.notifications.length === 0 ? (
                      <p className="text-xs text-slate-500 text-center py-4">No active notifications</p>
                    ) : (
                      db.notifications.map((n) => (
                        <div key={n.id} className="p-2 rounded bg-white/5 text-left text-xs transition-colors hover:bg-white/10 border-l-2 border-indigo-500">
                          <div className="flex justify-between items-start font-bold">
                            <span>{n.title}</span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{n.text}</p>
                          <span className="text-[9px] text-slate-500 block text-right mt-1">2026-05-21 UTC</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Dark & Light Theme Switcher with customized body triggers */}
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all ${theme === 'light' ? 'hover:bg-slate-100 text-slate-500' : 'hover:bg-white/5 text-slate-400 hover:text-white'}`}
              title="Toggle Light / Dark theme"
            >
              {theme === 'light' ? <Moon className="w-4.5 h-4.5" /> : <Sun className="w-4.5 h-4.5 text-amber-400" />}
            </button>

            {/* Quick Add floating action icon */}
            <button 
              onClick={() => setIsQuickAddOpen(true)}
              className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold px-3 py-1.5 shadow-lg shadow-indigo-600/20 active:scale-95 transition-all flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> Add Task
            </button>
          </div>
        </header>

        {/* CONTAINER WORKSPACE TAB CONTENT BODY (offset absolute height of header) */}
        <main className="flex-1 mt-16 p-8 h-[calc(100vh-4rem)] overflow-y-auto">

          {/* DYNAMIC TAB VIEW 1: MAIN DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6 text-left">
              
              {/* Intelligent welcome banner with active day details */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h1 className="text-2xl font-display font-bold tracking-tight text-white inline-flex items-center gap-2">
                    Today's Flow <span className="text-sm font-sans font-normal text-slate-400">/ 2026-05-21 • Workspace Hub</span>
                  </h1>
                  <p className="text-xs text-slate-400 mt-1">
                    Hey Elena, you have completed <span className="text-indigo-300 font-bold font-mono">{db.tasks.filter(t => t.status === 'Done').length} tasks</span> today, resulting in an automated optimization velocity index of <span className="text-emerald-400 font-bold font-mono">+{summary.completionRate}%</span>.
                  </p>
                </div>
                
                {/* Voice Input Transcriber Button */}
                <button 
                  onClick={handleVoiceInputSim} 
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold tracking-wide border transition-all flex items-center gap-2 ${isListeningVoice ? 'bg-rose-500/25 border-rose-500 text-rose-300 animate-pulse' : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'}`}
                >
                  <Bot className="w-4 h-4 text-indigo-400" />
                  {isListeningVoice ? 'Listening voice commands...' : 'Voice-to-Task Input (Sim)'}
                </button>
              </div>

              {/* Smart Quick stats layout */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                
                <div className="p-4 rounded-xl border bg-white/[0.01] border-white/5 flex flex-col justify-between">
                  <span className="text-xs text-slate-500 tracking-wider">Completion Velocity</span>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-3xl font-display font-bold font-mono text-white">{summary.completionRate}%</span>
                    <span className="text-xs text-emerald-400 font-bold">Target: 80%</span>
                  </div>
                  <div className="mt-3 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${summary.completionRate}%` }}></div>
                  </div>
                </div>

                <div className="p-4 rounded-xl border bg-white/[0.01] border-white/5 flex flex-col justify-between">
                  <span className="text-xs text-slate-500 tracking-wider">Active Workspace Goals</span>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-3xl font-display font-bold font-mono text-indigo-300">
                      {db.goals.length} <span className="text-xs text-slate-500">active</span>
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-3 truncate">
                    Next Due: {db.goals[0]?.title || 'None'}
                  </p>
                </div>

                <div className="p-4 rounded-xl border bg-white/[0.01] border-white/5 flex flex-col justify-between">
                  <span className="text-xs text-slate-500 tracking-wider">Focus Performance logged</span>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-3xl font-display font-bold font-mono text-white">
                      {summary.focusTimeMinutes} <span className="text-xs text-slate-500">mins</span>
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-1 text-[10px] text-slate-400">
                    <Activity className="w-3 h-3 text-indigo-400" />
                    <span>{db.focusLogs.length} blocks achieved this week</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl border bg-white/[0.01] border-white/5 flex flex-col justify-between">
                  <span className="text-xs text-slate-500 tracking-wider">Current Habits Streak</span>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-3xl font-display font-bold font-mono text-emerald-400">{summary.activeStreak} Days</span>
                  </div>
                  <div className="mt-3 flex gap-1">
                    {db.habits.slice(0, 3).map((h, i) => (
                      <span key={h.id} className="text-[9px] bg-white/5 px-2 py-0.5 rounded text-slate-400 font-semibold truncate max-w-[70px]">
                        Streak: {h.streak}d
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Two-column major layout */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left Column: Tasks Board Overview & Scheduler */}
                <div className="lg:col-span-2 space-y-6">
                  
                  {/* AI Smart recommendation list bar */}
                  <div className="bg-gradient-to-r from-indigo-950/40 via-indigo-900/10 to-transparent border border-indigo-600/20 p-4 rounded-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400 mt-0.5">
                        <Sparkles className="w-4 h-4 animate-bounce" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest">Workspace Optimization Suggestions</h4>
                        <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                          "Grouping task workflows regarding <strong>UX Layouts</strong> will minimize cognitive cost and boost completion rates."
                        </p>
                      </div>
                    </div>
                    <button 
                      onClick={applyAIScheduleAlignment} 
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-lg shadow-lg shadow-indigo-600/20 active:scale-95 transition-all text-nowrap"
                    >
                      Align Schedule Now
                    </button>
                  </div>

                  {/* Tasks Checklist Grid */}
                  <div className="p-6 bg-white/[0.01] border border-white/5 rounded-2xl space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Today's Focus Checklist</h3>
                      <button 
                        onClick={() => {
                          setIsQuickAddOpen(true);
                          triggerNotification('ai', 'Intelligent Panel Prompted', 'Let us draft another project task milestone.');
                        }}
                        className="text-indigo-400 hover:text-indigo-300 text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" /> Quick Add Task
                      </button>
                    </div>

                    <div className="space-y-3">
                      {filteredTasks.length === 0 ? (
                        <div className="p-8 text-center border border-dashed border-white/10 rounded-xl">
                          <p className="text-xs text-slate-500">No tasks match your scope or search query.</p>
                          <button 
                            onClick={() => {
                              setSearchQuery('');
                              setActiveWorkspaceId('all');
                            }} 
                            className="text-xs text-indigo-400 font-bold underline mt-2"
                          >
                            Clear state filters
                          </button>
                        </div>
                      ) : (
                        filteredTasks.slice(0, 5).map(task => (
                          <div 
                            key={task.id} 
                            className={`p-4 rounded-xl border transition-all flex items-center gap-4 ${task.status === 'Done' ? 'bg-[#121315]/40 opacity-50 border-white/5' : 'bg-[#121315] hover:bg-white/[0.03] border-white/5'}`}
                          >
                            {/* Complete Click toggle */}
                            <button 
                              onClick={() => {
                                const nextStatus = task.status === 'Done' ? 'Todo' : 'Done';
                                updateTask({ ...task, status: nextStatus });
                                triggerNotification('task', 'Task State Modified', `"${task.title}" updated to ${nextStatus}`);
                              }}
                              className={`w-5.5 h-5.5 rounded-full border-2 flex items-center justify-center transition-all ${task.status === 'Done' ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-500 hover:border-indigo-400'}`}
                            >
                              {task.status === 'Done' && <Check className="w-3.5 h-3.5" />}
                            </button>

                            <div 
                              className="flex-1 cursor-pointer" 
                              onClick={() => setSelectedTask(task)}
                            >
                              <h4 className={`text-xs font-semibold ${task.status === 'Done' ? 'line-through text-slate-500' : 'text-slate-100'}`}>
                                {task.title}
                              </h4>
                              <p className="text-[10px] text-slate-500 mt-1">
                                {task.category} • {task.subtasks.filter(st => st.completed).length}/{task.subtasks.length} subtasks completed
                              </p>
                            </div>

                            <div className="flex items-center gap-2">
                              {/* Display Tag */}
                              {task.tags[0] && (
                                <span className="hidden sm:inline-block text-[9px] bg-white/5 px-2 py-0.5 rounded text-slate-400">
                                  #{task.tags[0]}
                                </span>
                              )}

                              {/* Priority Badge */}
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${getPriorityStyle(task.priority)}`}>
                                {task.priority}
                              </span>

                              {/* Due indicator */}
                              <span className="text-[10px] text-slate-500 font-mono">
                                {task.dueDate.split('-')[2] || task.dueDate}
                              </span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Aesthetic visual completion trends widget */}
                  <div className="p-5 bg-white/[0.01] border border-white/5 rounded-2xl">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Workspace Yield Velocity Chart</h4>
                    <div className="h-44">
                      {/* Simple responsive area outline widget representing mock data logs synced from store */}
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={[
                          { name: 'Mon', tasks: 2, focus: 45 },
                          { name: 'Tue', tasks: 4, focus: 110 },
                          { name: 'Wed', tasks: 3, focus: 85 },
                          { name: 'Thu', tasks: 5, focus: 150 },
                          { name: 'Fri', tasks: db.tasks.filter(t => t.status === 'Done').length + 2, focus: summary.focusTimeMinutes },
                        ]}>
                          <XAxis dataKey="name" stroke="#6b7280" fontSize={10} tickLine={false} />
                          <YAxis stroke="#6b7280" fontSize={10} tickLine={false} />
                          <Tooltip contentStyle={{ backgroundColor: '#121315', borderColor: '#334155', color: '#fff', borderRadius: '8px' }} />
                          <Area type="monotone" dataKey="tasks" stroke="#4f46e5" fillOpacity={0.1} fill="url(#colorTasks)" />
                          <defs>
                            <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                {/* Right Column: Mini Widgets, Pomodoro Focus & Habits */}
                <div className="space-y-6">

                  {/* POMODORO DEEP WORK CLOCK */}
                  <div className="p-5 bg-[#121315]/90 border border-white/5 rounded-2xl shadow-xl text-center relative overflow-hidden">
                    <div className="absolute top-2 right-3 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-ping"></span>
                      <span className="text-[9px] font-mono uppercase text-slate-500 font-bold">Concentration Shield</span>
                    </div>

                    <h4 className="text-xs font-bold text-slate-400 text-left uppercase tracking-widest mb-3">Pomodoro Focus Timer</h4>
                    
                    {/* Associated Task dropdown for focus */}
                    <div className="mb-4">
                      <select 
                        value={activeTimerTaskId} 
                        onChange={(e) => setActiveTimerTaskId(e.target.value)}
                        className="w-full text-[10px] bg-white/5 border border-white/10 rounded-lg py-1 px-2.5 text-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      >
                        <option value="">-- Associate Active Task --</option>
                        {db.tasks.map((t) => (
                          <option key={t.id} value={t.id}>{t.title}</option>
                        ))}
                      </select>
                    </div>

                    <div className="py-2.5">
                      <p className="text-4xl font-mono font-bold tracking-widest text-white">{formatTime(timerDuration)}</p>
                      <p className="text-[9px] text-slate-500 uppercase tracking-wider mt-1.5">Standard 25:00 Time Block</p>
                    </div>

                    <div className="mt-4 flex gap-2">
                      {isTimerRunning ? (
                        <button 
                          onClick={handlePauseTimer}
                          className="flex-1 py-1.5 bg-amber-600 hover:bg-amber-500 hover:text-white rounded text-xs font-bold transition-all flex items-center justify-center gap-1"
                        >
                          <Pause className="w-3.5 h-3.5" /> Pause
                        </button>
                      ) : (
                        <button 
                          onClick={handleStartTimer}
                          className="flex-1 py-1.5 bg-indigo-600 hover:bg-indigo-500 hover:text-white rounded text-xs font-bold transition-all flex items-center justify-center gap-1"
                        >
                          <Play className="w-3.5 h-3.5" /> Start Focus
                        </button>
                      )}
                      
                      <button 
                        onClick={handleResetTimer}
                        className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 rounded text-xs transition-all flex items-center justify-center"
                        title="Reset block clock"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* DAILY HABITS PROGRESS */}
                  <div className="p-5 bg-white/[0.01] border border-white/5 rounded-2xl relative">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center justify-between">
                      <span>Daily Habits Tracker</span>
                      <span className="text-[10px] text-indigo-400 font-bold">Streaks</span>
                    </h4>

                    <div className="space-y-3">
                      {db.habits.map((h) => {
                        const todayStr = new Date('2026-05-21T17:04:49Z').toISOString().split('T')[0];
                        const isCompletedToday = h.completedDays.includes(todayStr);

                        return (
                          <div key={h.id} className="flex justify-between items-center p-2 rounded bg-white/[0.02] border border-white/5">
                            <div className="flex items-center gap-2.5 pl-1.5">
                              <span className="text-xs text-slate-200 truncate max-w-[130px]" title={h.title}>{h.title}</span>
                              <span className="text-[10px] font-mono text-indigo-400 font-bold bg-indigo-500/10 px-1.5 py-0.5 rounded">
                                🔥 {h.streak}d
                              </span>
                            </div>

                            <button
                              onClick={() => {
                                toggleHabit(h.id);
                                triggerNotification('ai', 'Habit Synced', `Streak modifier logged for: "${h.title}"`);
                              }}
                              className={`text-[10px] font-bold px-2.5 py-1 rounded transition-all ${isCompletedToday ? 'bg-green-600/20 text-green-400 border border-green-500/30' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow'}`}
                            >
                              {isCompletedToday ? 'Finished' : 'Mark Done'}
                            </button>
                          </div>
                        );
                      })}

                      {/* Micro inline form for habit registration */}
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        if (!newHabitTitle.trim()) return;
                        createHabit(newHabitTitle.trim(), newHabitFreq);
                        setNewHabitTitle('');
                        triggerNotification('ai', 'Habit Initiated', 'New dynamic target synced properly.');
                      }} className="pt-2.5 border-t border-white/5 space-y-2">
                        <input 
                          type="text" 
                          placeholder="Create Custom Habit..." 
                          value={newHabitTitle}
                          onChange={(e) => setNewHabitTitle(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        />
                        <div className="flex gap-2">
                          <select 
                            value={newHabitFreq} 
                            onChange={(e) => setNewHabitFreq(e.target.value as any)}
                            className="bg-zinc-900 border border-white/10 text-[10px] rounded px-2 py-0.5 flex-1 select-none"
                          >
                            <option value="daily">Daily</option>
                            <option value="weekly">Weekly</option>
                          </select>
                          <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white rounded px-3 py-1 text-[10px] font-bold">Add</button>
                        </div>
                      </form>
                    </div>
                  </div>

                  {/* ACTIVE GOALS PERFORMANCE */}
                  <div className="p-5 bg-white/[0.01] border border-white/5 rounded-2xl">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Enterprise Goals Progression</h4>
                    
                    <div className="space-y-4">
                      {db.goals.map((goal) => {
                        const progressPercent = Math.min(100, Math.round((goal.currentValue / goal.targetValue) * 100));

                        return (
                          <div key={goal.id} className="space-y-1.5 text-xs text-slate-300">
                            <div className="flex justify-between items-center text-[11px]">
                              <span className="font-semibold text-slate-200">{goal.title}</span>
                              <span className="font-mono text-indigo-300">{goal.currentValue}/{goal.targetValue} {goal.unit}</span>
                            </div>
                            
                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden flex">
                              <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${progressPercent}%` }}></div>
                            </div>
                            
                            <div className="flex justify-between text-[9px] text-slate-500">
                              <span>Due {goal.dueDate}</span>
                              <span className="font-semibold text-emerald-400">{progressPercent}%</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              </div>

            </div>
          )}

          {/* DYNAMIC TAB VIEW 2: DETAILED TASK KANBAN AND MANAGEMENT */}
          {activeTab === 'tasks' && (
            <div className="space-y-6 text-left">
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h1 className="text-2xl font-display font-bold tracking-tight text-white inline-flex items-center gap-1.5">
                    Workspace Taskboard
                  </h1>
                  <p className="text-xs text-slate-400 mt-1">
                    Toggle task lanes between statuses. Run cognitive AI decomposition or draft milestones on selection.
                  </p>
                </div>

                <button 
                  onClick={() => setIsQuickAddOpen(true)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold px-4 py-2 shadow transition-all flex items-center gap-2 self-start"
                >
                  <Plus className="w-4 h-4" /> Create Workspace Task
                </button>
              </div>

              {/* Kanban Column View Layout */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
                
                {/* Column Loop */}
                {['Todo', 'In Progress', 'Review', 'Done'].map((status) => {
                  const laneTasks = filteredTasks.filter(t => t.status === status);

                  return (
                    <div key={status} className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-3.5">
                      <div className="flex justify-between items-center pb-2.5 border-b border-white/5">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${status === 'Done' ? 'bg-green-400' : status === 'Review' ? 'bg-amber-400' : 'bg-indigo-400'}`}></span>
                          {status}
                        </span>
                        <span className="text-[10px] bg-white/5 text-slate-400 px-2 py-0.5 rounded-full font-mono">
                          {laneTasks.length}
                        </span>
                      </div>

                      <div className="space-y-3 min-h-[300px]">
                        {laneTasks.length === 0 ? (
                          <div className="text-center py-10 border border-dashed border-white/5 rounded-lg text-slate-500 text-xs">
                            Empty Lane
                          </div>
                        ) : (
                          laneTasks.map((t) => (
                            <div 
                              key={t.id}
                              className="p-3.5 bg-gradient-to-br from-[#121315] to-[#121315]/80 hover:to-[#16171a] border border-white/5 rounded-xl text-xs space-y-3 relative transition-all duration-200 cursor-pointer shadow-sm hover:translate-y-[-1px] hover:border-white/10"
                              onClick={() => setSelectedTask(t)}
                            >
                              <div className="flex justify-between items-start gap-2">
                                <span className="font-semibold text-slate-100 leading-snug">{t.title}</span>
                              </div>

                              <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">{t.description}</p>
                              
                              <div className="flex justify-between items-center text-[10px] pt-2 border-t border-white/5">
                                <div className="flex items-center gap-1">
                                  {t.assignedTo && (
                                    <img 
                                      src={t.assignedTo.avatar} 
                                      alt={t.assignedTo.name} 
                                      className="w-4 h-4 rounded-full border border-indigo-500/20" 
                                      title={t.assignedTo.name}
                                    />
                                  )}
                                  <span className="text-[9px] text-slate-500 font-mono truncate max-w-[80px]">
                                    {t.category}
                                  </span>
                                </div>

                                <div className="flex items-center gap-1.5">
                                  {/* Fast column shift control */}
                                  <button 
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      const states = ['Todo', 'In Progress', 'Review', 'Done'];
                                      const nextIdx = (states.indexOf(t.status) + 1) % 4;
                                      const updated = { ...t, status: states[nextIdx] as any };
                                      updateTask(updated);
                                      triggerNotification('task', 'Task State Dynamic Progress', `Shifted "${t.title}" to ${states[nextIdx]}`);
                                    }}
                                    className="p-1 hover:bg-white/10 rounded tracking-tighter hover:text-indigo-400 select-none text-[9px] font-bold text-indigo-300 pointer-events-auto"
                                    title="Advance task process status"
                                  >
                                    Move ➔
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  );
                })}

              </div>

            </div>
          )}

          {/* DYNAMIC TAB VIEW 3: TIMELINE / GANTT PLANNER */}
          {activeTab === 'calendar' && (
            <div className="space-y-6 text-left">
              
              <div>
                <h1 className="text-2xl font-display font-bold tracking-tight text-white leading-tight">
                  SaaS Milestone Timeline
                </h1>
                <p className="text-xs text-slate-400 mt-1">
                  Chronological planning showing direct dependencies, categories allocations, and optimal due-date milestones.
                </p>
              </div>

              {/* Beautiful custom Gantt / Timeline visualization */}
              <div className="p-6 bg-[#121315] border border-white/5 rounded-2xl space-y-4">
                
                <div className="flex justify-between items-center border-b border-white/5 pb-4 text-xs text-slate-400 flex-wrap gap-2">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5 font-bold"><span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span> Design System & UX</span>
                    <span className="flex items-center gap-1.5 font-bold"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Growth & Marketing</span>
                  </div>

                  <span className="font-semibold font-mono">Current reference date: 2026-05-21 UTC</span>
                </div>

                <div className="space-y-4">
                  
                  {/* Horizontal Bar Scheduler Track */}
                  {db.tasks.map((task, i) => {
                    const statusColor = task.status === 'Done' ? 'bg-green-500/30 text-green-400 border-green-500/20' 
                                      : task.status === 'In Progress' ? 'bg-indigo-500/30 text-indigo-400 border-indigo-500/20'
                                      : 'bg-slate-500/20 text-slate-400 border-slate-500/10';
                    
                    // Simulated offsets based on offset index
                    const offsetPct = Math.min(65, (i * 12) + 5);

                    return (
                      <div key={task.id} className="grid grid-cols-1 md:grid-cols-4 items-center gap-4 py-3.5 border-b border-white/5 last:border-b-0">
                        <div className="text-xs font-semibold text-slate-200">
                          <span>{task.title}</span>
                          <span className="block text-[10px] text-slate-500 font-normal mt-0.5">{task.category}</span>
                        </div>

                        <div className="md:col-span-3 flex items-center pr-4 relative">
                          {/* Timeline tracks visual overlay guide */}
                          <div className="absolute inset-x-0 h-4 bg-white/[0.01] rounded"></div>

                          <div 
                            className={`p-2 rounded-lg border text-[10px] font-semibold flex items-center justify-between gap-4 z-10 select-none ${statusColor}`}
                            style={{ 
                              marginLeft: `${offsetPct}%`,
                              width: '45%'
                            }}
                          >
                            <span className="truncate">{task.dueDate} ({task.status})</span>
                            <span className="text-[9px] uppercase tracking-wider bg-white/10 px-1.5 rounded">{task.priority}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                </div>

                <div className="pt-4 border-t border-white/5 text-center">
                  <span className="text-[11px] text-slate-500 leading-normal">
                    💡 Micro-optimization: Clicking any milestone in the taskboards automatically reflects inside this schedule generator timeline instantly.
                  </span>
                </div>
              </div>

            </div>
          )}

          {/* DYNAMIC TAB VIEW 4: PERFORMANCE ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6 text-left">
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h1 className="text-2xl font-display font-bold tracking-tight text-white leading-tight">
                    Performance Control Suite
                  </h1>
                  <p className="text-xs text-slate-400 mt-1">
                    Granular charts analyzing daily completion trends, Pomodoro minutes logged, and weekly output growth.
                  </p>
                </div>

                <button 
                  onClick={handleExportCSV}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold px-4 py-2 text-white transition-all flex items-center gap-2 self-start"
                >
                  <Download className="w-4 h-4" /> Export Task Logs (CSV)
                </button>
              </div>

              {/* SECTION A: INDIVIDUAL DESKTOP WORKSPACE ANALYTICS */}
              <div>
                <h2 className="text-xs uppercase font-bold tracking-widest text-[#6366f1] mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#6366f1]"></span>
                  Personal Workspace Performance
                </h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">
                  {/* Chart 1: Daily Completes comparison */}
                  <div className="p-6 bg-[#121315] border border-white/5 rounded-2xl">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-6 font-display">Task Accomplishments Trend</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[
                          { name: 'Completed Tasks', value: db.tasks.filter(t => t.status === 'Done').length },
                          { name: 'Active Queue', value: db.tasks.filter(t => t.status !== 'Done').length },
                          { name: 'High Priority', value: db.tasks.filter(t => t.priority === 'High' || t.priority === 'Critical').length },
                          { name: 'Workspace Tags', value: 4 },
                        ]}>
                          <XAxis dataKey="name" stroke="#6b7280" fontSize={10} tickLine={false} />
                          <YAxis stroke="#6b7280" fontSize={10} tickLine={false} />
                          <Tooltip contentStyle={{ backgroundColor: '#121315', borderColor: '#334155', color: '#fff' }} />
                          <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                            {[
                              <Cell key="1" fill="#4f46e5" />,
                              <Cell key="2" fill="#6366f1" />,
                              <Cell key="3" fill="#ec4899" />,
                              <Cell key="4" fill="#3b82f6" />,
                            ]}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Chart 2: Focus time breakdown */}
                  <div className="p-6 bg-[#121315] border border-white/5 rounded-2xl">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 font-display">Pomodoro Minute Blocks Logged</h3>
                      <span className="text-[10px] bg-[#6366f1]/10 text-[#6366f1] font-bold px-2 py-0.5 rounded font-mono">
                        Total Focus: {summary.focusTimeMinutes} Minutes
                      </span>
                    </div>

                    {db.focusLogs.length === 0 ? (
                      <div className="text-center py-16 text-slate-500 text-xs border border-dashed border-white/5 rounded-xl">
                        No focus intervals registered yet. Go to Pomodoro Focus timer under Dashboard view to initialize metrics!
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {db.focusLogs.slice(0, 5).map((log) => (
                          <div key={log.id} className="p-3 bg-white/[0.02] border border-white/5 rounded-xl flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                                <Clock className="w-4 h-4" />
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-slate-200 truncate max-w-[180px]">
                                  {log.taskTitle || "General Focus block session"}
                                </p>
                                <span className="text-[9px] text-slate-500 block">{log.completedAt.split('T')[0]}</span>
                              </div>
                            </div>

                            <span className="text-xs font-mono font-bold text-emerald-400">{Math.round(log.durationSeconds / 60)} Mins</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* SECTION B: CORE AGGREGATED PLATFORM ANALYTICS */}
              <div className="space-y-6 pt-6 border-t border-white/5">
                <div className="flex justify-between items-center">
                  <h2 className="text-xs uppercase font-bold tracking-widest text-[#10b981] flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
                    FlowSync Cloud Clusters (Google Analytics Integrated)
                  </h2>
                  <span className="text-[10px] font-mono text-slate-500">Live Telemetry Synchronized</span>
                </div>

                {loadingAnalytics ? (
                  <div className="p-12 text-center bg-[#121315]/85 border border-white/5 rounded-2xl flex flex-col items-center justify-center gap-3">
                    <div className="w-8 h-8 rounded-xl border-2 border-emerald-500/20 border-t-emerald-500 animate-spin"></div>
                    <span className="text-xs text-slate-400 font-mono">Aggregating Global Activity Indicators...</span>
                  </div>
                ) : platformAnalytics ? (
                  <div className="space-y-6">
                    {/* Telemetry Numeric Grid */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="p-4 bg-[#121315] border border-white/5 rounded-xl text-left">
                        <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Registered Users</span>
                        <p className="text-2xl font-bold text-white font-mono mt-1">{platformAnalytics.totalUsers}</p>
                        <span className="text-[9px] text-emerald-400 mt-0.5 block">● Active growth rate</span>
                      </div>
                      <div className="p-4 bg-[#121315] border border-white/5 rounded-xl text-left">
                        <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Total Tasks Created</span>
                        <p className="text-2xl font-bold text-white font-mono mt-1">{platformAnalytics.totalTasksCreated}</p>
                        <span className="text-[9px] text-indigo-400 mt-0.5 block">Shared task blocks</span>
                      </div>
                      <div className="p-4 bg-[#121315] border border-white/5 rounded-xl text-left">
                        <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Avg Completion Rate</span>
                        <p className="text-2xl font-bold text-white font-mono mt-1">{platformAnalytics.completionRate}%</p>
                        <span className="text-[9px] text-emerald-400 mt-0.5 block">Healthy task throughput</span>
                      </div>
                      <div className="p-4 bg-[#121315] border border-white/5 rounded-xl text-left">
                        <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Total Focused Minutes</span>
                        <p className="text-2xl font-bold text-white font-mono mt-1">{platformAnalytics.totalFocusMinutes}</p>
                        <span className="text-[9px] text-violet-400 mt-0.5 block">Cumulative focused hours</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Cohort Retention Index */}
                      <div className="p-5 bg-[#121315] border border-white/5 rounded-xl text-left">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 font-display">User Retention Index</h3>
                        <div className="h-44">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={platformAnalytics.retention}>
                              <XAxis dataKey="day" stroke="#4b5563" fontSize={9} tickLine={false} />
                              <YAxis stroke="#4b5563" fontSize={9} tickLine={false} />
                              <Tooltip contentStyle={{ backgroundColor: '#121315', borderColor: '#334155', color: '#fff' }} />
                              <Bar dataKey="rate" fill="#10b981" radius={[3, 3, 0, 0]} />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      {/* Cumulative User Growth AreaChart */}
                      <div className="p-5 bg-[#121315] border border-white/5 rounded-xl text-left">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 font-display">User Base Growth (Daily)</h3>
                        <div className="h-44">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={platformAnalytics.growth}>
                              <XAxis dataKey="date" stroke="#4b5563" fontSize={9} tickLine={false} />
                              <YAxis stroke="#4b5563" fontSize={9} tickLine={false} />
                              <Tooltip contentStyle={{ backgroundColor: '#121315', borderColor: '#334155', color: '#fff' }} />
                              <Area type="monotone" dataKey="count" stroke="#6366f1" fill="rgba(99, 102, 241, 0.1)" strokeWidth={2} />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      {/* Feature Adoption splits */}
                      <div className="p-5 bg-[#121315] border border-white/5 rounded-xl text-left flex flex-col">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 font-display">Feature Frequencies</h3>
                        <div className="space-y-3.5 flex-1 flex flex-col justify-center">
                          {platformAnalytics.featureUsage && platformAnalytics.featureUsage.map((f: any, i: number) => (
                            <div key={i}>
                              <div className="flex justify-between text-[10px] font-semibold text-slate-300 font-display">
                                <span>{f.name}</span>
                                <span className="font-mono text-emerald-400">{f.count} instances</span>
                              </div>
                              <div className="w-full bg-white/5 h-1.5 rounded-full mt-1.5 overflow-hidden font-display">
                                <div 
                                  className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full"
                                  style={{ width: `${Math.min(100, (f.count / 200) * 100)}%` }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center bg-[#121315] border border-white/5 rounded-2xl text-xs text-slate-500">
                    Failed to sync Google Analytics platform indicators. Please reload page workspace to retry.
                  </div>
                )}
              </div>

            </div>
          )}

          {/* DYNAMIC TAB VIEW 5: WORKSPACES MANAGER */}
          {activeTab === 'team' && (
            <div className="space-y-6 text-left">
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h1 className="text-2xl font-display font-bold tracking-tight text-white leading-tight">
                    SaaS Workspace Matrix
                  </h1>
                  <p className="text-xs text-slate-400 mt-1">
                    Organize milestones into cluster environments. Join existing cohorts via alphanumerics or spawn raw clusters.
                  </p>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => setIsWorkspaceModalOpen(true)}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold px-4 py-2 shadow transition-all flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> Create Workspace
                  </button>
                </div>
              </div>

              {/* Workspaces loop layout */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {db.workspaces.map((ws) => (
                  <div key={ws.id} className="p-6 bg-[#121315] border border-white/5 rounded-2xl space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h2 className="text-base font-bold text-white tracking-wide">{ws.name}</h2>
                        <span className="text-[10px] font-mono select-all bg-indigo-500/15 text-indigo-300 px-2 py-0.5 rounded font-bold border border-indigo-500/10">
                          ID Code: {ws.code}
                        </span>
                      </div>

                      <div className="flex -space-x-1 overflow-hidden">
                        {ws.members.map((m, idx) => (
                          <img 
                            key={idx}
                            src={m.avatar} 
                            alt={m.name} 
                            className="inline-block h-6 w-6 rounded-full ring-2 ring-[#121315]"
                            title={`${m.name} (${m.role})`}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">{ws.description}</p>
                    
                    <div className="pt-4 border-t border-white/5 flex justify-between items-center text-xs">
                      <span className="text-[10px] text-slate-500">Workspace populated</span>
                      <button 
                        onClick={() => {
                          setActiveWorkspaceId(ws.id);
                          setActiveTab('dashboard');
                          triggerNotification('workspace', 'Focused workspace folder', `Selected workspace: "${ws.name}"`);
                        }}
                        className="text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-1"
                      >
                        Enter Workspace Tasks ➔
                      </button>
                    </div>
                  </div>
                ))}

                {/* Left/Right Column: Join Area Block */}
                <div className="p-6 bg-white/[0.01] border border-dashed border-white/10 rounded-2xl flex flex-col justify-center text-left">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-2">Connect to teammate workspace</h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-4">
                    Type an alpha-numeric invitation hash (e.g., <strong>GROWTH-MKT</strong> or <strong>CORE-UX</strong>) to connect workflows.
                  </p>

                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="e.g. CORE-UX" 
                      value={workspaceJoinCode}
                      onChange={(e) => setWorkspaceJoinCode(e.target.value)}
                      className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 uppercase"
                    />
                    <button 
                      onClick={() => {
                        if (!workspaceJoinCode) return;
                        const matched = joinWorkspaceCode(workspaceJoinCode);
                        if (matched) {
                          setWorkspaceJoinCode('');
                        } else {
                          triggerNotification('ai', 'Invalid Invite Hash', 'Workspace code not found in current local scope.');
                        }
                      }}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold px-3.5 py-1.5 transition-all"
                    >
                      Verify & Join
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* DYNAMIC TAB VIEW 6: COGNITIVE AI CHAT ASSISTANT */}
          {activeTab === 'ai' && (
            <div className="space-y-6 text-left max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col justify-between">
              
              <div className="pb-3 border-b border-white/5">
                <h1 className="text-2xl font-display font-bold tracking-tight text-white inline-flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-400 animate-spin" /> FlowSync AI Cognitive Core
                </h1>
                <p className="text-xs text-slate-400 mt-1">
                  Query Gemini models concerning project blockage mitigation, daily schedule scheduling, or task refinement suggestions.
                </p>
              </div>

              {/* Chat timeline messages list */}
              <div className="flex-1 overflow-y-auto my-4 space-y-4 pr-2">
                {chatMessages.map((msg, idx) => (
                  <div 
                    key={idx} 
                    className={`flex gap-3 text-xs leading-relaxed max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center border shrink-0 ${msg.role === 'user' ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-white/5 border-white/10 text-indigo-400'}`}>
                      {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>

                    <div className={`p-4 rounded-2xl border ${msg.role === 'user' ? 'bg-indigo-500/10 border-indigo-500/20 text-slate-100 rounded-tr-none' : 'bg-[#121315] border-white/5 text-slate-200 rounded-tl-none'}`}>
                      {/* Sub-formatting markdown code blocks check */}
                      <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                    </div>
                  </div>
                ))}
                
                {isAiCalculating && (
                  <div className="flex gap-3 justify-start max-w-[80%]">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                      <Bot className="w-4 h-4 animate-bounce" />
                    </div>
                    <div className="p-3 rounded-2xl border bg-[#121315] border-white/5 text-slate-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                      <span className="text-[10px] text-slate-500">Engine orchestrating insights...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat prompts suggestion shortcuts */}
              <div className="flex gap-2 py-2 overflow-x-auto select-none no-scrollbar">
                <button 
                  onClick={() => launchPresetAssistantQuery("Suggest optimal task schedule based on active checklist priorities")}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-3.5 py-1.5 text-[10px] font-bold text-slate-300 tracking-wide text-nowrap"
                >
                  ⚡ Suggest schedule
                </button>
                <button 
                  onClick={() => launchPresetAssistantQuery("Synthesize performance logs and generate a weekly productivity summary")}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-3.5 py-1.5 text-[10px] font-bold text-slate-300 tracking-wide text-nowrap"
                >
                  📊 Synthesize metrics
                </button>
                <button 
                  onClick={() => launchPresetAssistantQuery("Break taskboard dependencies and highlight blockages on CSS Rendering")}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-3.5 py-1.5 text-[10px] font-bold text-slate-300 tracking-wide text-nowrap"
                >
                  🛠️ Unblock CSS bottlenecks
                </button>
              </div>

              {/* Chat action footer input */}
              <div className="flex gap-2 pt-2 border-t border-white/5">
                <input 
                  type="text" 
                  placeholder="Ask FlowSync AI concerning schedules or optimization blockages..." 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
                  className="w-full bg-[#121315] border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
                
                <button 
                  id="chat-send-btn"
                  onClick={handleSendChatMessage}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold px-5 py-3 shadow shadow-indigo-600/20 active:scale-95 transition-all text-nowrap"
                >
                  Send Query
                </button>
              </div>

            </div>
          )}

          {/* DYNAMIC TAB VIEW 7: COMPREHENSIVE SETTINGS & API KEY SAFETY */}
          {activeTab === 'settings' && (
            <div className="max-w-2xl mx-auto space-y-6 text-left">
              
              <div className="border-b border-white/5 pb-4">
                <h1 className="text-2xl font-display font-bold tracking-tight text-white leading-tight">
                  Core App Settings
                </h1>
                <p className="text-xs text-slate-400 mt-1">
                  Manage external configurations, export data archives, and learn about our API keys and database transparency parameters.
                </p>
              </div>

              {/* Sub-card: Secret Key guidance */}
              <div className="p-5 bg-gradient-to-br from-[#121315] to-[#121315]/80 border border-white/5 rounded-2xl space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Lock className="w-4 h-4 text-indigo-400" />
                  Gemini API Key configuration (Google AI Studio)
                </h3>
                <p className="text-xs text-indigo-100/70 leading-relaxed">
                  Your server-side AI endpoints communicate directly with <strong>Gemini 3.5 Flash</strong> when keys exist. If you see responses labeled "offline simulation", insert your own secret token securely.
                </p>

                <div className="p-3.5 bg-white/[0.02] border border-white/10 rounded-xl">
                  <p className="text-[11px] font-mono text-slate-400 leading-normal">
                    <strong>Instructions to activate Live AI features:</strong><br />
                    1. Navigate to your AI Studio **Secrets Panel** in the builder.<br />
                    2. Add a new key: **GEMINI_API_KEY** with your Google AI Studio API credential.<br />
                    3. The Express back-end will auto-detect the variable on the next automatic build refresh!
                  </p>
                </div>
              </div>

              {/* Sub-card: Local workspace credentials */}
              <div className="p-5 bg-white/[0.01] border border-white/5 rounded-2xl space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Local Workspace Properties</h3>
                
                <div className="space-y-3.5 text-xs text-slate-300">
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-slate-400">Interactive User name</span>
                    <span className="font-semibold text-slate-200">{db.currentUser.name}</span>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-slate-400">Authenticated Email</span>
                    <span className="font-semibold text-slate-200">{db.currentUser.email}</span>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-slate-400">Active Streaks recorded</span>
                    <span className="font-bold text-emerald-400 font-mono">{summary.activeStreak} Days</span>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-slate-400">Total Database Tasks</span>
                    <span className="font-bold text-indigo-400 font-mono">{db.tasks.length} items logged</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    onClick={handleLogout} 
                    className="px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-400 text-xs font-bold rounded-lg transition-all"
                  >
                    Disconnect and reset session credentials
                  </button>
                </div>
              </div>

              {/* Sub-card: Export data */}
              <div className="p-5 bg-white/[0.01] border border-white/5 rounded-2xl space-y-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Export Backups</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  FlowSync supports high fidelity offline transfers. Download complete task schemas for direct import in spreadsheet processors.
                </p>

                <div className="pt-2">
                  <button 
                    onClick={handleExportCSV}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-indigo-600/10 flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" /> Download 2026 CSV Task Sheet
                  </button>
                </div>
              </div>

            </div>
          )}

        </main>
      </div>

      {/* DIALOG POPUP: QUICK-ADD TASK SYSTEM */}
      {isQuickAddOpen && (
        <div className="fixed inset-0 bg-[#0c0d0e]/65 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#121315] border border-white/10 rounded-2xl w-full max-w-lg p-6 text-left shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-2.5 border-b border-white/5">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200 inline-flex items-center gap-1.5">
                <PlusCircle className="w-5 h-5 text-indigo-400" /> Spawn Workspace Task milestone
              </h2>
              <button onClick={() => setIsQuickAddOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              if (!newTaskTitle.trim()) return;
              addTask({
                title: newTaskTitle.trim(),
                description: newTaskDesc.trim(),
                status: 'Todo',
                priority: newTaskPriority,
                dueDate: newTaskDueDate,
                category: newTaskCategory,
                tags: newTaskTagsString.split(',').map(s => s.trim()).filter(Boolean),
                subtasks: [],
                dependencies: []
              });
              setNewTaskTitle('');
              setNewTaskDesc('');
              setNewTaskTagsString('UI, Mock');
              setIsQuickAddOpen(false);
            }} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 uppercase font-semibold text-[10px] tracking-wider mb-1.5">Task title</label>
                <input 
                  type="text" 
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="e.g. Optimize CSS transitions rendering pipelines" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-400 uppercase font-semibold text-[10px] tracking-wider mb-1.5">Task detailed description</label>
                <textarea 
                  value={newTaskDesc}
                  onChange={(e) => setNewTaskDesc(e.target.value)}
                  placeholder="Draft specifications matching Apple / Linear spacing guides..." 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 h-20"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 uppercase font-semibold text-[10px] tracking-wider mb-1.5">Priority</label>
                  <select 
                    value={newTaskPriority}
                    onChange={(e) => setNewTaskPriority(e.target.value as any)}
                    className="w-full bg-[#16171a] border border-white/10 rounded-xl px-3 py-2 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 uppercase font-semibold text-[10px] tracking-wider mb-1.5">Workspace Target</label>
                  <select 
                    value={newTaskCategory}
                    onChange={(e) => setNewTaskCategory(e.target.value)}
                    className="w-full bg-[#16171a] border border-white/10 rounded-xl px-3 py-2 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                  >
                    {db.workspaces.map((ws) => (
                      <option key={ws.id} value={ws.name}>{ws.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 uppercase font-semibold text-[10px] tracking-wider mb-1.5">Due date</label>
                  <input 
                    type="date" 
                    value={newTaskDueDate}
                    onChange={(e) => setNewTaskDueDate(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 uppercase font-semibold text-[10px] tracking-wider mb-1.5">Tags (Comma separated)</label>
                  <input 
                    type="text" 
                    value={newTaskTagsString}
                    onChange={(e) => setNewTaskTagsString(e.target.value)}
                    placeholder="UX, copy, mobile" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2.5">
                <button 
                  type="button" 
                  onClick={() => setIsQuickAddOpen(false)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs text-slate-400 transition-all font-semibold"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow shadow-indigo-600/10"
                >
                  Confirm & Sync
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DIALOG POPUP: CREATE WORKSPACE MULTI-TENANCY */}
      {isWorkspaceModalOpen && (
        <div className="fixed inset-0 bg-[#0c0d0e]/65 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#121315] border border-white/15 rounded-2xl w-full max-w-md p-6 text-left shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-2.5 border-b border-white/5">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200">Spawn SaaS Workspace cluster</h2>
              <button onClick={() => setIsWorkspaceModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              if (!newWsName.trim() || !newWsCode.trim()) return;
              const created = createNewWorkspace(newWsName.trim(), newWsDesc.trim(), newWsCode.trim());
              setNewWsName('');
              setNewWsCode('');
              setNewWsDesc('');
              setIsWorkspaceModalOpen(false);
              if (created) {
                setActiveWorkspaceId(created.id);
              }
            }} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 uppercase font-semibold text-[10px] tracking-wider mb-1">Workspace Hub Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Analytics Platform" 
                  value={newWsName}
                  onChange={(e) => setNewWsName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-400 uppercase font-semibold text-[10px] tracking-wider mb-1">Workspace Code (alphanumerics pairing)</label>
                <input 
                  type="text" 
                  placeholder="e.g. CORE-UX" 
                  value={newWsCode}
                  onChange={(e) => setNewWsCode(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 uppercase"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-400 uppercase font-semibold text-[10px] tracking-wider mb-1">Hub Description Purpose</label>
                <textarea 
                  placeholder="Draft project specifications concerning launch objectives..." 
                  value={newWsDesc}
                  onChange={(e) => setNewWsDesc(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 h-16"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2.5">
                <button 
                  type="button" 
                  onClick={() => setIsWorkspaceModalOpen(false)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs text-slate-400 transition-all font-semibold"
                >
                  Close
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow shadow-indigo-600/10"
                >
                  Provision Hub
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DETAILED WORKSPACE TASK DETAIL DRAWER VIEW MODAL */}
      {selectedTask && (
        <div className="fixed inset-0 bg-[#0c0d0e]/65 backdrop-blur-sm z-40 flex justify-end">
          <div className="bg-[#121315] border-l border-white/10 w-full max-w-xl p-8 text-left shadow-2xl h-full overflow-y-auto flex flex-col justify-between transform transition-transform duration-200">
            
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-white/5">
                <span className="text-[10px] font-mono uppercase bg-indigo-500/15 text-indigo-300 font-bold px-2 py-0.5 rounded border border-indigo-500/10">
                  {selectedTask.id} • {selectedTask.category}
                </span>

                <button 
                  onClick={() => setSelectedTask(null)}
                  className="p-1.5 hover:bg-white/5 rounded text-slate-400 hover:text-white transition-all"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Title Section */}
              <div className="space-y-2">
                <h2 className="text-lg font-bold text-white tracking-wide">{selectedTask.title}</h2>
                <p className="text-xs text-slate-400 leading-relaxed">{selectedTask.description}</p>
              </div>

              {/* Priority dates tags parameters indicators */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 p-4 bg-white/[0.01] border border-white/5 rounded-xl text-[11px] text-slate-400">
                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-slate-500 font-bold mb-0.5">Focus State</span>
                  <select 
                    value={selectedTask.status} 
                    onChange={(e) => {
                      const updated = { ...selectedTask, status: e.target.value as any };
                      updateTask(updated);
                      setSelectedTask(updated);
                      triggerNotification('task', 'Task State Altered', `"${selectedTask.title}" is now ${e.target.value}`);
                    }}
                    className="bg-transparent text-slate-200 font-bold focus:outline-none cursor-pointer"
                  >
                    <option value="Todo" className="bg-[#121315]">Todo</option>
                    <option value="In Progress" className="bg-[#121315]">In Progress</option>
                    <option value="Review" className="bg-[#121315]">Review</option>
                    <option value="Done" className="bg-[#121315]">Done</option>
                  </select>
                </div>

                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-slate-500 font-bold mb-0.5">Priority Level</span>
                  <select 
                    value={selectedTask.priority} 
                    onChange={(e) => {
                      const updated = { ...selectedTask, priority: e.target.value as any };
                      updateTask(updated);
                      setSelectedTask(updated);
                    }}
                    className="bg-transparent text-slate-200 font-bold focus:outline-none cursor-pointer"
                  >
                    <option value="Low" className="bg-[#121315]">Low</option>
                    <option value="Medium" className="bg-[#121315]">Medium</option>
                    <option value="High" className="bg-[#121315]">High</option>
                    <option value="Critical" className="bg-[#121315]">Critical</option>
                  </select>
                </div>

                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-slate-500 font-bold mb-0.5">Due Date milestone</span>
                  <input 
                    type="date" 
                    value={selectedTask.dueDate} 
                    onChange={(e) => {
                      const updated = { ...selectedTask, dueDate: e.target.value };
                      updateTask(updated);
                      setSelectedTask(updated);
                    }}
                    className="bg-transparent text-slate-200 focus:outline-none cursor-pointer font-bold font-mono"
                  />
                </div>
              </div>

              {/* Cognitive Intelligent subtasks decomposition engine */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Action Checklists</h4>
                  <button 
                    onClick={() => triggerAiSubtaskBreakdown(selectedTask)}
                    className="bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 text-[10px] font-bold px-2.5 py-1 rounded border border-indigo-500/20 transition-all flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3 animate-pulse" /> Decompose Task with AI
                  </button>
                </div>

                {/* Subtask milestones list loop */}
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {selectedTask.subtasks.map((sub) => (
                    <div 
                      key={sub.id} 
                      onClick={() => {
                        toggleSubtask(selectedTask.id, sub.id);
                        // Update locally displayed copy
                        const localSubtasks = selectedTask.subtasks.map(s => 
                          s.id === sub.id ? { ...s, completed: !s.completed } : s
                        );
                        setSelectedTask({
                          ...selectedTask,
                          subtasks: localSubtasks
                        });
                        triggerNotification('task', 'Subtask toggle recorded', `Milestone checklist updated.`);
                      }}
                      className="p-2.5 bg-white/[0.02] border border-white/5 rounded-lg flex items-center gap-3 hover:bg-white/[0.04] transition-all cursor-pointer text-xs"
                    >
                      <button className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${sub.completed ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-500'}`}>
                        {sub.completed && <Check className="w-2.5 h-2.5" />}
                      </button>
                      <span className={`text-slate-200 ${sub.completed && 'line-through text-slate-500 font-normal'}`}>{sub.title}</span>
                    </div>
                  ))}

                  {selectedTask.subtasks.length === 0 && (
                    <p className="text-[11px] text-slate-500 italic py-2 text-center">No checklist subtasks established. Press "Decompose Task with AI" above to generate micro-targets dynamically.</p>
                  )}
                </div>
              </div>

              {/* Task Comments Timeline Section */}
              <div className="space-y-3.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Workspace Discussion logs</h4>
                
                <div className="space-y-3.5 max-h-44 overflow-y-auto pr-1">
                  {selectedTask.comments?.map((cc) => (
                    <div key={cc.id} className="p-3 bg-white/[0.01] border border-white/5 rounded-xl space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <img src={cc.authorAvatar} alt={cc.authorName} className="w-5 h-5 rounded-full object-cover" />
                          <span className="text-[10px] font-bold text-slate-200">{cc.authorName}</span>
                        </div>
                        <span className="text-[9px] text-slate-500 font-mono">2026-05-21</span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed font-sans">{cc.text}</p>
                    </div>
                  ))}

                  {(!selectedTask.comments || selectedTask.comments.length === 0) && (
                    <p className="text-[11px] text-slate-500 italic py-2 text-center">No discussion records currently.</p>
                  )}
                </div>

                {/* Submitting comments inline */}
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Contribute to this task checklist discussion..." 
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && newCommentText.trim()) {
                        addTaskComment(selectedTask.id, newCommentText.trim());
                        // Update locally displayed drawer copy
                        const updatedComments = [
                          ...(selectedTask.comments || []),
                          {
                            id: 'c-' + Math.random().toString(36).substr(2, 4),
                            authorName: db.currentUser?.name || "Elena Rostova",
                            authorAvatar: db.currentUser?.avatar || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
                            text: newCommentText.trim(),
                            createdAt: new Date().toISOString()
                          }
                        ];
                        setSelectedTask({ ...selectedTask, comments: updatedComments });
                        setNewCommentText('');
                      }
                    }}
                    className="w-full bg-white/5 border border-white/5 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white"
                  />
                  <button 
                    onClick={() => {
                      if (!newCommentText.trim()) return;
                      addTaskComment(selectedTask.id, newCommentText.trim());
                      const updatedComments = [
                        ...(selectedTask.comments || []),
                        {
                          id: 'c-' + Math.random().toString(36).substr(2, 4),
                          authorName: db.currentUser?.name || "Elena Rostova",
                          authorAvatar: db.currentUser?.avatar || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
                          text: newCommentText.trim(),
                          createdAt: new Date().toISOString()
                        }
                      ];
                      setSelectedTask({ ...selectedTask, comments: updatedComments });
                      setNewCommentText('');
                    }}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl px-4 py-2 transition-all"
                  >
                    Post
                  </button>
                </div>
              </div>

            </div>

            {/* Delete/Close controls footer */}
            <div className="pt-6 border-t border-white/5 flex justify-between items-center text-xs">
              <button 
                onClick={() => {
                  deleteTask(selectedTask.id);
                  setSelectedTask(null);
                  triggerNotification('task', 'Task Deleted', 'Milestone purged from localized database scope.');
                }}
                className="text-rose-400 hover:text-rose-300 font-bold transition-all flex items-center gap-1"
                title="Purge task permanently"
              >
                <Trash2 className="w-4 h-4" /> Delete Task
              </button>

              <button 
                onClick={() => setSelectedTask(null)}
                className="bg-white/5 hover:bg-white/10 text-slate-300 font-bold px-4 py-2 rounded-xl transition-all"
              >
                Close Drawer
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
