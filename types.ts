
export enum UserRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  VIEWER = 'VIEWER'
}

export type SiteStatus = 'On Track' | 'Delayed' | 'Critical' | 'Completed';

export type TaskPriority = 'Low' | 'Medium' | 'High';
export type TaskStatus = 'To Do' | 'In Progress' | 'Completed';

export interface Comment {
  id: string;
  author: string;
  text: string;
  timestamp: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  assignedTo: string;
  comments?: Comment[];
}

export interface Project {
  id: string;
  name: string;
  location: string;
  budget: number;
  spent: number;
  progress: number;
  status: SiteStatus;
  engineer: string;
  startDate: string;
  thumbnail: string;
}

export interface AttendanceRecord {
  id: string;
  workerName: string;
  role: string;
  checkIn: string;
  location: { lat: number; lng: number };
  isGeoVerified: boolean;
  siteId: string;
}

export interface MaterialRequest {
  id: string;
  itemName: string;
  quantity: string;
  unit: string;
  requestedBy: string;
  date: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  siteName: string;
}

export interface DailyProgressReport {
  id: string;
  projectId: string;
  date: string;
  activities: string[];
  issues: string;
  photos: string[];
  manpowerCount: number;
}
