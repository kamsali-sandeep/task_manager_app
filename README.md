# Task Manager App 📋

A clean, modern React application for managing tasks with persistent storage using localStorage.

## Features ✨

- ✅ Add new tasks
- ✅ Mark tasks as completed
- ✅ Delete tasks
- ✅ Auto-save to browser localStorage
- ✅ Responsive design
- ✅ Clean and intuitive UI
- ✅ Keyboard support (Enter to add task)

## Project Structure 📁

```
task-manager-app/
├── public/
│   └── index.html                 # HTML template
├── src/
│   ├── components/
│   │   ├── App.js                 # Main app container
│   │   ├── TaskInput.js           # Task input component
│   │   ├── TaskList.js            # Task list container
│   │   └── TaskItem.js            # Individual task component
│   ├── styles/
│   │   ├── App.css                # App container styles
│   │   ├── TaskInput.css          # Input component styles
│   │   ├── TaskList.css           # Task list styles
│   │   └── TaskItem.css           # Task item styles
│   ├── index.js                   # React entry point
│   └── index.css                  # Global styles
├── package.json                   # Dependencies and scripts
├── .gitignore                     # Git ignore rules
└── README.md                      # This file
```

## Getting Started 🚀

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd task-manager-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and go to `http://localhost:3000`

## Usage 💡

1. **Add a Task**: Type in the input field and click "Add" or press Enter
2. **Complete a Task**: Click the checkbox next to a task to mark it as complete
3. **Delete a Task**: Click the trash icon to remove a task
4. **Persistent Storage**: Your tasks are automatically saved and will persist after browser refresh

## Technical Highlights 🛠️

### React Hooks Used
- **useState**: For managing tasks and input state
- **useEffect**: For localStorage integration (load on mount, save on change)

### Key Features
- **Functional Components**: All components are modern functional components
- **Hooks-based State Management**: No Redux needed for this simple app
- **localStorage Integration**: Tasks persist across browser sessions
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Accessibility**: Proper ARIA labels and semantic HTML
- **Clean Code**: Well-commented and organized code structure

### Component Architecture

**App.js** (Main Container)
- Manages global task state
- Handles localStorage operations
- Provides callbacks to child components

**TaskInput.js** (Input Component)
- Handles user input
- Supports Enter key submission
- Input validation

**TaskList.js** (List Container)
- Organizes tasks into sections (Active/Completed)
- Renders TaskItem components

**TaskItem.js** (Individual Task)
- Displays single task
- Provides toggle and delete actions
- Visual feedback for completed state

## Styling 🎨

- **Modern CSS**: Uses gradients, animations, and transitions
- **Responsive Design**: Mobile-first approach with media queries
- **Color Scheme**: Purple gradient theme with neutral accents
- **Accessibility**: Proper contrast ratios and focus states

## Browser Support 🌐

Works on all modern browsers that support:
- ES6+ JavaScript
- CSS Flexbox
- localStorage API

## Future Enhancements 🔮

- Task categories/tags
- Task priority levels
- Due dates
- Task editing
- Export/Import functionality
- Dark mode theme
- Search and filter
- Task reminders

## License 📄

This project is open source and available under the MIT License.

## Author ✍️

Created as a demonstration of React best practices for a modern task management application.
