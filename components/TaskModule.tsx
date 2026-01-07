
import React, { useState } from 'react';
import { Task, TaskPriority, TaskStatus, Comment } from '../types';
import { MOCK_TASKS } from '../constants';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  Plus, 
  AlertCircle, 
  Calendar, 
  User, 
  Edit2, 
  X, 
  Trash2, 
  AlertTriangle,
  MessageSquare,
  Send
} from 'lucide-react';

interface TaskModuleProps {
  projectId: string;
}

type ConfirmActionType = 'complete' | 'delete';

interface ConfirmState {
  task: Task;
  type: ConfirmActionType;
}

const TaskModule: React.FC<TaskModuleProps> = ({ projectId }) => {
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS.filter(t => t.projectId === projectId));
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [confirmState, setConfirmState] = useState<ConfirmState | null>(null);
  const [expandedComments, setExpandedComments] = useState<Record<string, boolean>>({});
  const [newCommentText, setNewCommentText] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Medium' as TaskPriority,
    dueDate: '',
    assignedTo: ''
  });

  const handleStatusToggleRequest = (task: Task) => {
    if (task.status !== 'Completed') {
      setConfirmState({ task, type: 'complete' });
    } else {
      performToggleStatus(task.id);
    }
  };

  const performToggleStatus = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const nextStatus: TaskStatus = t.status === 'Completed' ? 'To Do' : 'Completed';
        return { ...t, status: nextStatus };
      }
      return t;
    }));
    setConfirmState(null);
  };

  const handleDeleteRequest = (task: Task) => {
    setConfirmState({ task, type: 'delete' });
  };

  const performDelete = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    setConfirmState(null);
  };

  const handleAddComment = (taskId: string) => {
    const text = newCommentText[taskId];
    if (!text?.trim()) return;

    const newComment: Comment = {
      id: `C${Date.now()}`,
      author: 'Arjun Sharma', // Current User
      text: text.trim(),
      timestamp: new Date().toLocaleString('en-IN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short' })
    };

    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return { ...t, comments: [...(t.comments || []), newComment] };
      }
      return t;
    }));
    setNewCommentText(prev => ({ ...prev, [taskId]: '' }));
  };

  const resetForm = () => {
    setFormData({ title: '', description: '', priority: 'Medium', dueDate: '', assignedTo: '' });
    setShowAddForm(false);
    setEditingTask(null);
  };

  const handleEditClick = (task: Task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.dueDate,
      assignedTo: task.assignedTo
    });
    setShowAddForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTask) {
      setTasks(prev => prev.map(t => 
        t.id === editingTask.id 
          ? { ...t, ...formData } 
          : t
      ));
    } else {
      const task: Task = {
        id: `T${Date.now()}`,
        projectId,
        title: formData.title,
        description: formData.description,
        priority: formData.priority,
        status: 'To Do',
        dueDate: formData.dueDate,
        assignedTo: formData.assignedTo || 'Unassigned',
        comments: []
      };
      setTasks([task, ...tasks]);
    }
    resetForm();
  };

  const isOverdue = (dueDate: string, status: TaskStatus) => {
    if (status === 'Completed') return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const date = new Date(dueDate);
    return date < today;
  };

  const getPriorityBadgeStyles = (p: TaskPriority) => {
    switch (p) {
      case 'High': return 'text-rose-600 bg-rose-50 border-rose-100';
      case 'Medium': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'Low': return 'text-indigo-600 bg-indigo-50 border-indigo-100';
    }
  };

  const toggleComments = (taskId: string) => {
    setExpandedComments(prev => ({ ...prev, [taskId]: !prev[taskId] }));
  };

  return (
    <div className="mt-8 relative">
      {/* Confirmation Modal Overlay */}
      {confirmState && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${confirmState.type === 'delete' ? 'bg-rose-50 text-rose-600' : 'bg-indigo-50 text-indigo-600'}`}>
              {confirmState.type === 'delete' ? <Trash2 size={28} /> : <AlertTriangle size={28} />}
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2">
              {confirmState.type === 'delete' ? 'Delete Task?' : 'Mark as Completed?'}
            </h3>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed">
              {confirmState.type === 'delete' 
                ? `Are you sure you want to delete "${confirmState.task.title}"? This action cannot be undone.`
                : `By marking "${confirmState.task.title}" as completed, you are confirming that site inspection is finished.`}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => setConfirmState(null)}
                className="px-4 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => confirmState.type === 'delete' ? performDelete(confirmState.task.id) : performToggleStatus(confirmState.task.id)}
                className={`px-4 py-3 rounded-xl font-bold text-white shadow-lg transition-all active:scale-95 ${confirmState.type === 'delete' ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-100' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100'}`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-slate-800">Tasks & Milestones</h3>
        {!showAddForm && !editingTask && (
          <button 
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
          >
            <Plus size={16} /> New Task
          </button>
        )}
      </div>

      {(showAddForm || editingTask) && (
        <div className="mb-6 p-4 bg-slate-50 border border-slate-200 rounded-xl animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-sm font-bold text-slate-700">
              {editingTask ? 'Edit Task' : 'Create New Task'}
            </h4>
            <button onClick={resetForm} className="text-slate-400 hover:text-slate-600">
              <X size={18} />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                required
                type="text" 
                placeholder="Task Title" 
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                className="p-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
              />
              <input 
                type="text" 
                placeholder="Assignee Name" 
                value={formData.assignedTo}
                onChange={e => setFormData({...formData, assignedTo: e.target.value})}
                className="p-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
              />
            </div>
            <textarea 
              placeholder="Detailed instructions..." 
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              className="w-full p-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 bg-white h-20"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase">Priority:</span>
                <select 
                  value={formData.priority}
                  onChange={e => setFormData({...formData, priority: e.target.value as TaskPriority})}
                  className="p-2 border border-slate-200 rounded-lg outline-none bg-white text-sm font-medium"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
              <input 
                required
                type="date" 
                value={formData.dueDate}
                onChange={e => setFormData({...formData, dueDate: e.target.value})}
                className="p-2 border border-slate-200 rounded-lg outline-none bg-white text-sm font-medium"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button 
                type="button" 
                onClick={resetForm}
                className="px-4 py-2 text-sm font-bold text-slate-500 hover:text-slate-700"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 shadow-md shadow-indigo-100"
              >
                {editingTask ? 'Update Task' : 'Add Task'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-3">
        {tasks.length > 0 ? tasks.map(task => {
          const overdue = isOverdue(task.dueDate, task.status);
          const isHighPriority = task.priority === 'High' && task.status !== 'Completed';
          const isBeingEdited = editingTask?.id === task.id;
          const isCommentsExpanded = expandedComments[task.id];
          const commentCount = task.comments?.length || 0;
          
          return (
            <div 
              key={task.id} 
              className={`group flex flex-col border rounded-xl transition-all relative overflow-hidden
                ${task.status === 'Completed' ? 'bg-slate-100 border-slate-200' : 
                  overdue ? 'bg-rose-50/30 border-rose-500 border-2 shadow-sm' : 
                  isHighPriority ? 'bg-rose-50 border-rose-200 shadow-sm' :
                  'bg-white border-slate-200 hover:border-indigo-300 shadow-sm'}
                ${isHighPriority && !overdue && task.status !== 'Completed' ? 'border-l-4 border-l-rose-400' : ''}
                ${isBeingEdited ? 'ring-2 ring-indigo-500 border-transparent shadow-indigo-100' : ''}
              `}
            >
              <div className={`flex items-start gap-4 p-4 ${task.status === 'Completed' ? 'opacity-50 grayscale' : ''}`}>
                <button 
                  onClick={() => handleStatusToggleRequest(task)}
                  className={`mt-1 transition-colors ${task.status === 'Completed' ? 'text-slate-400' : overdue ? 'text-rose-600' : 'text-slate-300 group-hover:text-indigo-400'}`}
                >
                  {task.status === 'Completed' ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                </button>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className={`font-bold text-sm truncate ${task.status === 'Completed' ? 'text-slate-500 line-through' : 'text-slate-900'}`}>
                      {task.title}
                    </h4>
                    <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${getPriorityBadgeStyles(task.priority)}`}>
                      {task.priority}
                    </div>
                  </div>
                  <p className={`text-xs mb-3 line-clamp-2 ${task.status === 'Completed' ? 'text-slate-400 font-normal' : 'text-slate-600 font-medium'}`}>
                    {task.description}
                  </p>
                  
                  <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-tight">
                    <span className={`flex items-center gap-1 font-semibold ${overdue ? 'text-rose-600' : 'text-slate-400'}`}>
                      {overdue && <AlertCircle size={12} className="animate-pulse" />}
                      <Calendar size={12} className={overdue ? 'text-rose-500' : 'text-indigo-400'} /> 
                      {overdue ? `OVERDUE: ${task.dueDate}` : `Due: ${task.dueDate}`}
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-slate-400">
                      <User size={12} className="text-indigo-400" /> {task.assignedTo}
                    </span>
                    <button 
                      onClick={() => toggleComments(task.id)}
                      className={`flex items-center gap-1 hover:text-indigo-600 transition-colors ${isCommentsExpanded ? 'text-indigo-600' : 'text-slate-400'}`}
                    >
                      <MessageSquare size={12} /> {commentCount} Comments
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  {task.status !== 'Completed' && (
                    <button 
                      onClick={() => handleEditClick(task)}
                      className="p-1 text-slate-400 hover:text-indigo-600 transition-colors opacity-0 group-hover:opacity-100"
                      title="Edit Task"
                    >
                      <Edit2 size={16} />
                    </button>
                  )}
                  <button 
                    onClick={() => handleDeleteRequest(task)}
                    className="p-1 text-slate-400 hover:text-rose-600 transition-colors opacity-0 group-hover:opacity-100"
                    title="Delete Task"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Comments Section */}
              {isCommentsExpanded && (
                <div className="border-t border-slate-100 bg-slate-50/50 p-4 animate-in slide-in-from-top-1 duration-200">
                  <div className="space-y-4 mb-4 max-h-48 overflow-y-auto custom-scrollbar">
                    {task.comments && task.comments.length > 0 ? task.comments.map((comment) => (
                      <div key={comment.id} className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-[10px] uppercase shrink-0">
                          {comment.author.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-[11px] font-bold text-slate-900">{comment.author}</span>
                            <span className="text-[9px] font-medium text-slate-400">{comment.timestamp}</span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed bg-white p-2 rounded-lg border border-slate-100">
                            {comment.text}
                          </p>
                        </div>
                      </div>
                    )) : (
                      <div className="text-center py-2">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">No notes yet.</p>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Write a note..."
                      value={newCommentText[task.id] || ''}
                      onChange={(e) => setNewCommentText(prev => ({ ...prev, [task.id]: e.target.value }))}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddComment(task.id)}
                      className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                    />
                    <button 
                      onClick={() => handleAddComment(task.id)}
                      disabled={!newCommentText[task.id]?.trim()}
                      className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:bg-slate-300 shadow-sm"
                    >
                      <Send size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        }) : (
          <div className="text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-200">
             <Clock size={32} className="mx-auto text-slate-200 mb-2" />
             <p className="text-sm text-slate-500 font-medium">No tasks found for this site.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskModule;
