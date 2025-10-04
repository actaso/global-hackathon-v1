# 🐾 Animal Task Tracker

A gamified task tracker where your tasks evolve from eggs into legendary creatures! Watch your productivity come to life as each task transforms based on its lifecycle and your progress.

## ✨ Concept

Each task is represented as an "animal" that evolves over time:
- 🥚 **Egg**: Freshly created task
- 🐣 **Hatchling**: 7 days before due date
- 🦊 **Adult Animal**: On due date (different animals for each category)
- 👻 **Ghost**: Past due and not completed
- 🌈 **Ascended**: Completed with reflection

## 🎮 Features

### Task Creation
- Create tasks with title, description, due date, and category
- Categories: Quick Win 🦊, Deep Work 🦉, Habit 🐝, Project 🦁
- Each category evolves into a unique adult animal

### Lifecycle Evolution
- Tasks automatically evolve based on the current date vs. due date
- Visual feedback through emoji transformations
- Real-time state updates

### Freeform Ground View
- Animals roam freely on a beautiful grass and sky background
- **Drag and drop** animals anywhere on the ground
- No rigid grid - complete creative freedom
- Animated backgrounds with clouds, sun, and flowers

### Task Completion
- Mark tasks complete to trigger the evolution
- Reflection system - write your thoughts on completed tasks
- Ascended animals (🌈) represent tasks with both completion AND reflection

### Interactive Features
- Click on any animal to see full task details
- Hover for quick tooltips
- Beautiful animations for each lifecycle stage
- Statistics dashboard showing your progress

## 🚀 Getting Started

### Installation

```bash
# Navigate to the project directory
cd animal-tasks

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

```bash
# Build the app
npm run build

# Preview the production build
npm run preview
```

## 🎨 Design Features

### Beautiful UI
- Gradient backgrounds and buttons
- Smooth animations and transitions
- Responsive design for all screen sizes
- Glass-morphism effects

### Animations
- Floating animals with unique movements per state
- Ghost animals have ethereal floating
- Ascended animals glow and rotate
- Eggs wobble, hatchlings bounce
- Cloud movements and sun pulse

### User Experience
- Intuitive drag-and-drop interface
- Clear visual hierarchy
- Helpful tooltips and legends
- Empty state guidance

## 📊 Task States Explained

| State | Emoji | Condition | Description |
|-------|-------|-----------|-------------|
| Egg | 🥚 | Just created | More than 7 days until due date |
| Hatchling | 🐣 | Hatching soon | 0-7 days until due date |
| Adult | 🦊🦉🐝🦁 | Due now | On the due date |
| Ghost | 👻 | Overdue | Past due date, not completed |
| Ascended | 🌈 | Legendary | Completed + reflected upon |

## 🎯 Categories

Each category evolves into a unique adult animal:
- **Quick Win** 🦊 → Fox
- **Deep Work** 🦉 → Owl
- **Habit** 🐝 → Bee
- **Project** 🦁 → Lion

## 💾 Data Persistence

Tasks are automatically saved to browser localStorage, so your animal garden persists across sessions!

## 🛠️ Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Context API** - State management
- **CSS3** - Styling and animations
- **LocalStorage** - Data persistence

## 📱 Responsive Design

Fully responsive and works great on:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## 🎓 How to Use

1. **Create a Task**: Click the "+ New Task" button in the header
2. **Fill Details**: Add title, description, due date, and category
3. **Watch It Hatch**: Your egg appears on the ground
4. **Arrange Your Garden**: Drag animals anywhere you like
5. **Track Progress**: Watch as they evolve based on deadlines
6. **Complete Tasks**: Click an animal, then click "Complete"
7. **Reflect**: Write your thoughts to ascend the animal to legendary status
8. **Build Your Collection**: Create a beautiful garden of completed tasks!

## 🌟 Tips

- **Drag animals** to organize your ground however you like
- **Hover** over animals for quick info
- **Click** for full details and actions
- **Complete early** to avoid ghost animals 👻
- **Reflect** on completed tasks to unlock the ascended state 🌈
- Watch the **stats** in the header to track your progress

## 🎨 Future Ideas

- Custom animal types
- Achievement system
- Sound effects
- Sharing capabilities
- Team collaboration
- More visual customization
- Different ground themes


**Made with ❤️ and lots of emojis**
