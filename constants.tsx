
import { Project, MaterialRequest, AttendanceRecord, DailyProgressReport, Task } from './types';

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'P1',
    name: 'Ganga Residency Phase 1',
    location: 'Sector 62, Noida',
    budget: 45000000,
    spent: 28000000,
    progress: 65,
    status: 'On Track',
    engineer: 'Rajesh Kumar',
    startDate: '2023-01-15',
    thumbnail: 'https://picsum.photos/seed/const1/400/300'
  },
  {
    id: 'P2',
    name: 'Metropark Business Hub',
    location: 'Whitefield, Bangalore',
    budget: 85000000,
    spent: 12000000,
    progress: 15,
    status: 'Delayed',
    engineer: 'Suresh Varma',
    startDate: '2023-08-10',
    thumbnail: 'https://picsum.photos/seed/const2/400/300'
  },
  {
    id: 'P3',
    name: 'Coastal Highway Extension',
    location: 'Mumbai - Goa Hwy',
    budget: 120000000,
    spent: 45000000,
    progress: 40,
    status: 'Critical',
    engineer: 'Amit Singh',
    startDate: '2023-03-22',
    thumbnail: 'https://picsum.photos/seed/const3/400/300'
  }
];

export const MOCK_TASKS: Task[] = [
  {
    id: 'T1',
    projectId: 'P1',
    title: 'Slab reinforcement inspection',
    description: 'Ensure all TMT bars are placed according to the structural drawing for the 4th floor slab.',
    priority: 'High',
    status: 'In Progress',
    dueDate: '2024-05-25',
    assignedTo: 'Rajesh Kumar'
  },
  {
    id: 'T2',
    projectId: 'P1',
    title: 'Electrical conduit layout',
    description: 'Install electrical conduits before slab casting.',
    priority: 'Medium',
    status: 'To Do',
    dueDate: '2024-05-26',
    assignedTo: 'Anil Gupta'
  },
  {
    id: 'T3',
    projectId: 'P2',
    title: 'Excavation completion',
    description: 'Verify depth of foundation excavation against soil report.',
    priority: 'High',
    status: 'Completed',
    dueDate: '2024-05-18',
    assignedTo: 'Suresh Varma'
  }
];

export const MOCK_MATERIAL_REQUESTS: MaterialRequest[] = [
  {
    id: 'MR1',
    itemName: 'OPC Cement (53 Grade)',
    quantity: '500',
    unit: 'Bags',
    requestedBy: 'Suresh Varma',
    date: '2024-05-20',
    status: 'Pending',
    siteName: 'Metropark Business Hub'
  },
  {
    id: 'MR2',
    itemName: 'TMT Bars 12mm',
    quantity: '5',
    unit: 'Tonnes',
    requestedBy: 'Rajesh Kumar',
    date: '2024-05-19',
    status: 'Approved',
    siteName: 'Ganga Residency Phase 1'
  }
];

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  {
    id: 'A1',
    workerName: 'Lokesh Yadav',
    role: 'Mason',
    checkIn: '08:15 AM',
    location: { lat: 28.6139, lng: 77.2090 },
    isGeoVerified: true,
    siteId: 'P1'
  },
  {
    id: 'A2',
    workerName: 'Babulal Singh',
    role: 'Helper',
    checkIn: '08:30 AM',
    location: { lat: 28.6140, lng: 77.2091 },
    isGeoVerified: true,
    siteId: 'P1'
  },
  {
    id: 'A3',
    workerName: 'Munna Kumar',
    role: 'Electrician',
    checkIn: '09:00 AM',
    location: { lat: 28.6100, lng: 77.2000 },
    isGeoVerified: false,
    siteId: 'P1'
  }
];
