import { useState } from 'react';
import { getAnimalEmoji, getAnimalState } from '../context/TaskContext';
import './TaskAnimal.css';

const TaskAnimal = ({ task, onComplete, onDelete, onPositionChange, onClick }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [showDetails, setShowDetails] = useState(false);
  const [animationDelay] = useState(() => Math.random() * 2); // Random delay between 0-2s

  const emoji = getAnimalEmoji(task);
  const state = getAnimalState(task);

  const handleMouseDown = (e) => {
    if (e.target.closest('.task-actions')) return;
    setIsDragging(true);
    setDragStart({
      x: e.clientX - (task.position.x * window.innerWidth / 100),
      y: e.clientY - (task.position.y * window.innerHeight / 100)
    });
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    
    const newX = ((e.clientX - dragStart.x) / window.innerWidth) * 100;
    const newY = ((e.clientY - dragStart.y) / window.innerHeight) * 100;
    
    const clampedX = Math.max(5, Math.min(95, newX));
    const clampedY = Math.max(10, Math.min(90, newY));
    
    onPositionChange(task.id, { x: clampedX, y: clampedY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const getDaysUntilDue = () => {
    const now = new Date();
    const dueDate = new Date(task.dueDate);
    const days = Math.ceil((dueDate - now) / (1000 * 60 * 60 * 24));
    
    if (days < 0) return `${Math.abs(days)} days overdue`;
    if (days === 0) return 'Due today!';
    if (days === 1) return '1 day left';
    return `${days} days left`;
  };

  const getStateLabel = () => {
    const labels = {
      egg: '🥚 Egg',
      hatchling: '🐣 Hatchling',
      adult: '🦊 Adult',
      ghost: '👻 Ghost',
      ascended: '🌈 Ascended',
      completed: '✅ Completed'
    };
    return labels[state] || state;
  };

  return (
    <>
      <div
        className={`task-animal ${state} ${isDragging ? 'dragging' : ''}`}
        style={{
          left: `${task.position.x}%`,
          top: `${task.position.y}%`,
          cursor: isDragging ? 'grabbing' : 'grab',
          animationDelay: `${animationDelay}s`
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onClick={() => setShowDetails(!showDetails)}
      >
        <div 
          className="animal-emoji"
          style={{ animationDelay: `${animationDelay}s` }}
        >
          {emoji}
        </div>
        
        {/* Show task name label for hatchling and adult only */}
        {(state === 'hatchling' || state === 'adult') && (
          <div className="task-name-label">
            {task.title}
          </div>
        )}
        
        <div className="animal-tooltip">
          <div className="tooltip-title">{task.title}</div>
          <div className="tooltip-state">{getStateLabel()}</div>
        </div>

        {showDetails && (
          <div className="animal-details" onClick={(e) => e.stopPropagation()}>
            <div className="details-header">
              <h3>{task.title}</h3>
              <button className="details-close" onClick={() => setShowDetails(false)}>×</button>
            </div>
            
            {task.description && (
              <p className="details-description">{task.description}</p>
            )}
            
            <div className="details-info">
              <div className="info-item">
                <span className="info-label">Category:</span>
                <span className="info-value">{task.category}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Due:</span>
                <span className="info-value">{new Date(task.dueDate).toLocaleDateString()}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Status:</span>
                <span className="info-value">{getDaysUntilDue()}</span>
              </div>
              <div className="info-item">
                <span className="info-label">State:</span>
                <span className="info-value">{getStateLabel()}</span>
              </div>
            </div>

            {task.reflected && task.reflection && (
              <div className="details-reflection">
                <strong>Reflection:</strong>
                <p>{task.reflection}</p>
              </div>
            )}

            <div className="task-actions">
              {!task.completed && (
                <button 
                  className="btn-complete"
                  onClick={() => onComplete(task.id)}
                >
                  ✨ Complete
                </button>
              )}
              <button 
                className="btn-delete"
                onClick={() => onDelete(task.id)}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default TaskAnimal;

