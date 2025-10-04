import { useTaskContext } from '../context/TaskContext';
import TaskAnimal from './TaskAnimal';
import './Ground.css';

const Ground = () => {
  const { tasks, completeTask, deleteTask, updateTaskPosition } = useTaskContext();

  return (
    <div className="ground-container">
      <div className="ground-background">
        <div className="sky-layer">
          <div className="cloud cloud-1"></div>
          <div className="cloud cloud-2"></div>
          <div className="cloud cloud-3"></div>
          <div className="cloud cloud-4"></div>
          <div className="cloud cloud-5"></div>
          <div className="cloud cloud-6"></div>
        </div>
        <div className="horizon-layer-near"></div>
        <div className="horizon-layer-mid"></div>
        <div className="horizon-layer-distant"></div>
        <div className="horizon-layer-far"></div>
        <div className="grass-layer"></div>
      </div>

      <div className="ground-content">
        {tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-emoji">🌱</div>
            <h2>Your Animal Garden Awaits</h2>
            <p>Create your first task to hatch an egg and watch it grow!</p>
          </div>
        ) : (
          tasks.map(task => (
            <TaskAnimal
              key={task.id}
              task={task}
              onComplete={completeTask}
              onDelete={deleteTask}
              onPositionChange={updateTaskPosition}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Ground;

