// FlowSync Types Definition

export type PriorityLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export type TaskStatus = 'Todo' | 'In Progress' | 'Review' | 'Done';

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface TaskComment {
  id: string;
  authorName: string;
  authorAvatar: string;
  text: string;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: PriorityLevel;
  dueDate: string;
  category: string; // e.g., 'Marketing', 'Development', 'Design'
  tags: string[];
  subtasks: SubTask[];
  dependencies: string[]; // list of Task IDs this task depends on
  assignedTo?: {
    name: string;
    avatar: string;
    email: string;
  };
  recurring?: 'daily' | 'weekly' | 'none';
  timeSpent?: number; // focus time in seconds
  comments?: TaskComment[];
  isAiGenerated?: boolean;
}

export interface Workspace {
  id: string;
  name: string;
  code: string;
  description: string;
  members: {
    name: string;
    email: string;
    avatar: string;
    role: 'Owner' | 'Admin' | 'Member';
  }[];
}

export interface Habit {
  id: string;
  title: string;
  streak: number;
  completedDays: string[]; // Dates in YYYY-MM-DD
  frequency: 'daily' | 'weekly';
}

export interface Goal {
  id: string;
  title: string;
  category: string;
  currentValue: number;
  targetValue: number;
  unit: string;
  dueDate: string;
}

export interface FocusLog {
  id: string;
  durationSeconds: number;
  taskId?: string;
  taskTitle?: string;
  completedAt: string;
}

export interface ProductivitySummary {
  completionRate: number;
  tasksCompleted: number;
  focusTimeMinutes: number;
  activeStreak: number;
  insights: string[];
}

export interface UserSession {
  id: string;
  email: string;
  name: string;
  avatar: string;
  token?: string;
}
