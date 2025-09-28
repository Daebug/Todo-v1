# Todo List Application

A modern, feature-rich todo list application built with React, featuring a beautiful animated interface, deadline management, and comprehensive task organization.

## 🚀 Features

### Core Functionality
- **Task Management**: Add, edit, complete, and delete tasks
- **Deadline Support**: Set optional deadlines with specific times for tasks
- **Overdue Detection**: Automatic identification of overdue tasks with visual indicators
- **Task Filtering**: Filter tasks by status (all, active, completed, overdue)
- **Persistent Storage**: All data is stored locally using localStorage

### Advanced Features
- **Deleted Tasks Recovery**: Soft delete with restore functionality
- **Bulk Operations**: Clear all completed tasks at once
- **Real-time Updates**: Instant UI updates with smooth animations
- **Responsive Design**: Optimized for both desktop and mobile devices

### User Experience
- **Animated Background**: Beautiful floating particle animation
- **Smooth Transitions**: Framer Motion animations for all interactions
- **Modern UI**: Gradient design with glass morphism effects
- **Intuitive Interface**: Clean and user-friendly design

## 🛠️ Technology Stack

### Frontend Framework
- **React 19.0.0**: Modern React with latest features
- **JSX**: Component-based architecture

### Styling & UI
- **Tailwind CSS 4.0.17**: Utility-first CSS framework
- **Framer Motion 12.6.3**: Advanced animation library
- **Lucide React 0.486.0**: Beautiful icon set

### Development Tools
- **Vite 6.2.0**: Fast build tool and development server
- **ESLint 9.21.0**: Code linting and quality assurance
- **@vitejs/plugin-react 4.3.4**: React integration for Vite

### Build & Development
- **Node.js**: JavaScript runtime
- **npm**: Package manager

## 📁 Project Structure

```
todo-v1/
├── public/
│   └── vite.svg                 # Application favicon
├── src/
│   ├── components/              # Reusable React components
│   │   ├── BackgroundAnimation.jsx  # Floating particles animation
│   │   ├── DeletedTodosList.jsx     # Deleted tasks management
│   │   ├── TodoFilters.jsx          # Task filtering controls
│   │   ├── TodoInput.jsx            # Task input form with deadline
│   │   ├── TodoLayout.jsx           # Main layout component
│   │   └── TodoList.jsx             # Task list display
│   ├── context/
│   │   └── TodoContext.jsx      # React Context for state management
│   ├── assets/
│   │   └── react.svg            # React logo asset
│   ├── App.jsx                  # Root application component
│   ├── main.jsx                 # Application entry point
│   ├── index.css                # Global styles (Tailwind imports)
│   └── TodoApp.jsx              # Legacy monolithic component
├── index.html                   # HTML entry point
├── package.json                 # Project dependencies and scripts
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint configuration
└── README.md                   # Project documentation
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd todo-v1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint code analysis

## 💡 Usage

### Adding Tasks
1. Type your task in the input field
2. Optionally click "Add Deadline" to set a due date and time
3. Click "Add" or press Enter to create the task

### Managing Tasks
- **Complete**: Click the checkbox to mark as completed
- **Delete**: Click the "✕" button to move to deleted tasks
- **Filter**: Use the filter buttons (All, Active, Completed, Overdue)
- **Bulk Delete**: Use "Clear Completed" to remove all finished tasks

### Deadline Features
- Tasks with deadlines show date and time information
- Overdue tasks are highlighted with red styling
- Filter by "Overdue" to see only past-due tasks

### Deleted Tasks
- Deleted tasks appear in a separate section
- Individual restore or permanent delete options
- "Restore All" button to recover all deleted tasks

## 🏗️ Architecture

### Component Architecture
The application follows a modular component structure:

- **App.jsx**: Root component that provides TodoContext
- **TodoLayout.jsx**: Main layout orchestrating all components
- **TodoContext.jsx**: Centralized state management using React Context
- **Individual Components**: Focused, reusable UI components

### State Management
- **React Context**: Global state for todos and deleted todos
- **localStorage**: Persistent data storage across sessions
- **Local State**: Component-specific UI state (filters, form inputs)

### Data Flow
1. User interactions trigger context functions
2. Context updates state and localStorage
3. Components re-render with updated data
4. Animations provide smooth visual feedback

## 🎨 Design System

### Color Palette
- **Primary**: Pink to Purple gradient (`from-pink-500 to-purple-500`)
- **Background**: Light blue gradient (`from-[#f5f7fa] to-[#e8eef3]`)
- **Overdue**: Red accent (`bg-red-50 border-red-200`)
- **Completed**: Gray muted (`bg-gray-100 text-gray-400`)

### Typography
- **Heading**: 4xl font-extrabold with gradient text
- **Body**: Standard font weights with proper contrast
- **Small Text**: xs size for metadata and timestamps

### Animations
- **Entry/Exit**: Framer Motion fade and slide animations
- **Background**: Continuous floating particle effects
- **Interactions**: Hover states and smooth transitions

## 🔧 Configuration

### Vite Configuration
- React plugin for JSX support
- Tailwind CSS integration via @tailwindcss/vite
- Hot module replacement enabled

### ESLint Configuration
- React hooks linting rules
- React refresh compatibility
- Modern ECMAScript standards
- Unused variables detection

### Tailwind CSS
- Configured as CSS-in-JS via Vite plugin
- Custom color schemes and gradients
- Responsive design utilities

## 📱 Browser Support

- Modern browsers with ES2020 support
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers with JavaScript enabled

## 🔐 Data Privacy

- All data stored locally in browser localStorage
- No external data transmission
- Data persists until manually cleared or browser data reset

## 🤝 Contributing

This is a personal project. The codebase follows these conventions:

- **React Hooks**: Functional components with hooks
- **ES6+ Syntax**: Modern JavaScript features
- **Component Composition**: Reusable, focused components
- **Context Pattern**: Centralized state management
- **Tailwind Classes**: Utility-first styling approach

## 📄 License

This project is part of a personal portfolio. All rights reserved.

## 🎯 Future Enhancements

Potential improvements based on the current architecture:

- **Categories/Tags**: Organize tasks by categories
- **Priority Levels**: High, medium, low priority system
- **Search Functionality**: Find tasks by text content
- **Export/Import**: JSON data export and import features
- **Dark Mode**: Theme switching capability
- **Keyboard Shortcuts**: Enhanced accessibility
- **Task Notes**: Additional details for tasks
- **Recurring Tasks**: Repeat tasks on schedules

---

*Built with ❤️ using React, Tailwind CSS, and Framer Motion*