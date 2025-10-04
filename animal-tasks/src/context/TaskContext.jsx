import { createContext, useContext, useState, useEffect } from 'react';

const TaskContext = createContext();

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within TaskProvider');
  }
  return context;
};

// Helper function to determine animal state based on dates
export const getAnimalState = (task) => {
  if (task.completed && task.reflected) {
    return 'ascended'; // 🌈 Ascended Animal
  }
  
  if (task.completed) {
    return 'completed'; // Still adult but completed
  }

  const now = new Date();
  const dueDate = new Date(task.dueDate);
  const daysUntilDue = Math.ceil((dueDate - now) / (1000 * 60 * 60 * 24));

  if (daysUntilDue > 7) {
    return 'egg'; // 🥚 Egg
  } else if (daysUntilDue >= 0 && daysUntilDue <= 7) {
    return 'hatchling'; // 🐣 Hatchling
  } else if (daysUntilDue === 0) {
    return 'adult'; // 🦊 Adult Animal
  } else {
    return 'ghost'; // 👻 Ghost Animal (past due)
  }
};

// Animal emoji mapping
export const animalEmojis = {
  egg: '🥚',
  hatchling: '🐣',
  adult: {
    'quick win': '🦊',
    'deep work': '🦉',
    'habit': '🐝',
    'project': '🦁'
  },
  ghost: '👻',
  ascended: '🌈'
};

export const getAnimalEmoji = (task) => {
  const state = getAnimalState(task);
  
  if (state === 'ascended') {
    return animalEmojis.ascended;
  } else if (state === 'ghost') {
    return animalEmojis.ghost;
  } else if (state === 'egg') {
    return animalEmojis.egg;
  } else if (state === 'hatchling') {
    return animalEmojis.hatchling;
  } else if (state === 'adult' || state === 'completed') {
    return animalEmojis.adult[task.category] || animalEmojis.adult['quick win'];
  }
  
  return animalEmojis.egg;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('animalTasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedTask, setSelectedTask] = useState(null);
  const [showReflectionModal, setShowReflectionModal] = useState(false);

  useEffect(() => {
    localStorage.setItem('animalTasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    const newTask = {
      ...task,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      completed: false,
      reflected: false,
      reflection: '',
      // Random position on the ground
      position: {
        x: Math.random() * 70 + 10, // 10-80% from left
        y: Math.random() * 60 + 20  // 20-80% from top
      }
    };
    setTasks([...tasks, newTask]);
  };

  const completeTask = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (task && !task.completed) {
      setSelectedTask(task);
      setShowReflectionModal(true);
    }
  };

  const saveReflection = (taskId, reflection) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, completed: true, reflected: true, reflection, completedAt: new Date().toISOString() }
        : task
    ));
    setShowReflectionModal(false);
    setSelectedTask(null);
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const updateTaskPosition = (taskId, position) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, position } : task
    ));
  };

  return (
    <TaskContext.Provider value={{
      tasks,
      addTask,
      completeTask,
      deleteTask,
      updateTaskPosition,
      selectedTask,
      showReflectionModal,
      setShowReflectionModal,
      saveReflection
    }}>
      {children}
    </TaskContext.Provider>
  );
};

