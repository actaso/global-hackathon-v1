import { useState } from 'react';
import { TaskProvider, useTaskContext } from './context/TaskContext';
import Ground from './components/Ground';
import TaskForm from './components/TaskForm';
import ReflectionModal from './components/ReflectionModal';
import './App.css';

const AppContent = () => {
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [legendCollapsed, setLegendCollapsed] = useState(false);
  const { 
    addTask, 
    showReflectionModal, 
    setShowReflectionModal, 
    selectedTask, 
    saveReflection,
    tasks 
  } = useTaskContext();

  const handleAddTask = (taskData) => {
    addTask(taskData);
    setShowTaskForm(false);
  };

  const getTaskStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const ascended = tasks.filter(t => t.reflected).length;
    const ghost = tasks.filter(t => {
      const now = new Date();
      const dueDate = new Date(t.dueDate);
      return dueDate < now && !t.completed;
    }).length;

    return { total, completed, ascended, ghost };
  };

  const stats = getTaskStats();

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <h1 className="app-title">Animal Task Tracker</h1>
          <p className="app-subtitle">Watch your tasks evolve from eggs to legendary creatures</p>
        </div>
        
        <div className="header-stats">
          <div className="stat">
            <span className="stat-emoji">📋</span>
            <div className="stat-content">
              <span className="stat-value">{stats.total}</span>
              <span className="stat-label">Total</span>
            </div>
          </div>
          <div className="stat">
            <span className="stat-emoji">✅</span>
            <div className="stat-content">
              <span className="stat-value">{stats.completed}</span>
              <span className="stat-label">Done</span>
            </div>
          </div>
          <div className="stat">
            <span className="stat-emoji">🌈</span>
            <div className="stat-content">
              <span className="stat-value">{stats.ascended}</span>
              <span className="stat-label">Ascended</span>
            </div>
          </div>
          {stats.ghost > 0 && (
            <div className="stat ghost">
              <span className="stat-emoji">👻</span>
              <div className="stat-content">
                <span className="stat-value">{stats.ghost}</span>
                <span className="stat-label">Overdue</span>
              </div>
            </div>
          )}
        </div>

        <button className="btn-new-task" onClick={() => setShowTaskForm(true)}>
          <span className="btn-icon">➕</span>
          <span>New Task</span>
        </button>
      </header>

      <Ground />

      {showTaskForm && (
        <TaskForm
          onSubmit={handleAddTask}
          onClose={() => setShowTaskForm(false)}
        />
      )}

      {showReflectionModal && selectedTask && (
        <ReflectionModal
          task={selectedTask}
          onSave={saveReflection}
          onClose={() => setShowReflectionModal(false)}
        />
      )}

      <div className={`legend ${legendCollapsed ? 'collapsed' : ''}`}>
        <div className="legend-header" onClick={() => setLegendCollapsed(!legendCollapsed)}>
          <h3>🧬 Evolution Stages</h3>
          <button className="legend-toggle" aria-label={legendCollapsed ? 'Expand' : 'Collapse'}>
            {legendCollapsed ? '▲' : '▼'}
          </button>
        </div>
        {!legendCollapsed && (
          <div className="legend-items">
            <div className="legend-item">
              <span className="legend-emoji">🥚</span>
              <span className="legend-text">Egg: Just created</span>
            </div>
            <div className="legend-item">
              <span className="legend-emoji">🐣</span>
              <span className="legend-text">Hatchling: 7 days until due</span>
            </div>
            <div className="legend-item">
              <span className="legend-emoji">🦊</span>
              <span className="legend-text">Adult: Due date reached</span>
            </div>
            <div className="legend-item">
              <span className="legend-emoji">👻</span>
              <span className="legend-text">Ghost: Past due</span>
            </div>
            <div className="legend-item">
              <span className="legend-emoji">🌈</span>
              <span className="legend-text">Ascended: Completed + reflected</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function App() {
  return (
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  );
}

export default App;
