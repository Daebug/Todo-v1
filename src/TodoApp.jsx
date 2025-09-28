import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, X } from 'lucide-react';

const BackgroundAnimation = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: -100,
            scale: Math.random() * 0.5 + 0.5,
            opacity: Math.random() * 0.5 + 0.3
          }}
          animate={{ 
            y: window.innerHeight + 100,
            x: Math.random() * window.innerWidth,
            rotate: 360
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear"
          }}
          className="absolute w-4 h-4 bg-pink-200/50 rounded-full"
        />
      ))}
    </div>
  );
};

const TodoApp = () => {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('unique-todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [deletedTodos, setDeletedTodos] = useState(() => {
    const savedDeletedTodos = localStorage.getItem('unique-deleted-todos');
    return savedDeletedTodos ? JSON.parse(savedDeletedTodos) : [];
  });

  const [newTodoText, setNewTodoText] = useState('');
  const [newTodoDeadline, setNewTodoDeadline] = useState('');
  const [newTodoTime, setNewTodoTime] = useState('');
  const [isDeadlineEnabled, setIsDeadlineEnabled] = useState(false);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('unique-todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('unique-deleted-todos', JSON.stringify(deletedTodos));
  }, [deletedTodos]);

  // Check if a todo is overdue
  const isOverdue = (deadline, time) => {
    if (!deadline) return false;
    const now = new Date();
    const deadlineDateTime = new Date(`${deadline}T${time || '23:59:59'}`);
    return deadlineDateTime < now;
  };

  const addTodo = (e) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: newTodoText,
      completed: false,
      deadline: isDeadlineEnabled ? newTodoDeadline : null,
      time: isDeadlineEnabled ? newTodoTime : null,
      createdAt: new Date()
    };

    setTodos([...todos, newTodo]);
    setNewTodoText('');
    setNewTodoDeadline('');
    setNewTodoTime('');
    setIsDeadlineEnabled(false);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (todo) => {
    // Move to deleted todos
    const deletedTodo = {
      ...todo,
      deletedAt: new Date()
    };
    setDeletedTodos([deletedTodo, ...deletedTodos]);

    // Remove from active todos
    setTodos(todos.filter(t => t.id !== todo.id));
  };

  const deleteAllCompleted = () => {
    // Move completed todos to deleted todos
    const completedTodos = todos.filter(todo => todo.completed);
    const deletedCompletedTodos = completedTodos.map(todo => ({
      ...todo,
      deletedAt: new Date()
    }));

    // Add to deleted todos
    setDeletedTodos([...deletedCompletedTodos, ...deletedTodos]);

    // Remove completed todos from active todos
    setTodos(todos.filter(todo => !todo.completed));
  };

  const permanentlyDeleteTodo = (todoToDelete) => {
    setDeletedTodos(deletedTodos.filter(todo => todo.id !== todoToDelete.id));
  };

  const restoreTodo = (todoToRestore) => {
    // Remove from deleted todos
    setDeletedTodos(deletedTodos.filter(todo => todo.id !== todoToRestore.id));
    
    // Add back to active todos
    setTodos([...todos, {
      ...todoToRestore,
      deletedAt: undefined
    }]);
  };

  const restoreAllDeleted = () => {
    // Add all deleted todos back to active todos
    setTodos([...todos, ...deletedTodos.map(todo => ({
      ...todo,
      deletedAt: undefined
    }))]);

    // Clear deleted todos
    setDeletedTodos([]);
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    if (filter === 'overdue') return isOverdue(todo.deadline, todo.time) && !todo.completed;
    return true;
  });

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#f5f7fa] to-[#e8eef3] flex items-center justify-center p-4">
      <BackgroundAnimation />
      <div className="relative z-10 w-full max-w-md bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-gray-100">
        <h1 className="text-4xl font-extrabold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
          Todo List
        </h1>

        {/* Todo Input */}
        <form onSubmit={addTodo} className="mb-6 space-y-2">
          <div className="flex">
            <input 
              type="text"
              value={newTodoText}
              onChange={(e) => setNewTodoText(e.target.value)}
              placeholder="What's your next task?"
              className="flex-grow p-3 rounded-l-lg border-2 border-r-0 border-gray-200 focus:border-pink-400 outline-none transition-colors"
              required
            />
            <button 
              type="submit"
              className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 rounded-r-lg hover:opacity-90 transition-opacity"
            >
              Add
            </button>
          </div>
          
          {/* Deadline Toggle */}
          <div className="flex items-center space-x-2 mt-2">
            <button
              type="button"
              onClick={() => setIsDeadlineEnabled(!isDeadlineEnabled)}
              className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm transition-colors ${
                isDeadlineEnabled 
                  ? 'bg-pink-100 text-pink-600' 
                  : 'bg-gray-100 text-gray-500'
              }`}
            >
              <Calendar className="h-4 w-4" />
              <span>Add Deadline</span>
            </button>

            {isDeadlineEnabled && (
              <div className="flex space-x-2 flex-grow">
                <input 
                  type="date"
                  value={newTodoDeadline}
                  onChange={(e) => setNewTodoDeadline(e.target.value)}
                  className="p-2 border border-gray-200 rounded-lg flex-grow"
                  required
                />
                <input 
                  type="time"
                  value={newTodoTime}
                  onChange={(e) => setNewTodoTime(e.target.value)}
                  className="p-2 border border-gray-200 rounded-lg"
                />
              </div>
            )}
          </div>
        </form>

        {/* Filter and Actions */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex space-x-2">
            {['all', 'active', 'completed', 'overdue'].map(tab => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`capitalize px-3 py-1 rounded-full text-sm transition-colors ${
                  filter === tab 
                    ? 'bg-pink-100 text-pink-600' 
                    : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          {todos.some(todo => todo.completed) && (
            <button 
              onClick={deleteAllCompleted}
              className="text-red-500 hover:bg-red-50 px-2 py-1 rounded text-sm"
            >
              Clear Completed
            </button>
          )}
        </div>

        {/* Todo List */}
        <AnimatePresence>
          {filteredTodos.map(todo => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className={`flex items-center p-3 mb-2 rounded-lg transition-all ${
                todo.completed 
                  ? 'bg-gray-100 line-through text-gray-400' 
                  : isOverdue(todo.deadline, todo.time) 
                    ? 'bg-red-50 border border-red-200' 
                    : 'bg-white shadow-sm hover:shadow-md'
              }`}
            >
              <input 
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="mr-3 h-5 w-5 text-pink-500 rounded focus:ring-pink-400"
              />
              <div className="flex-grow">
                <span>{todo.text}</span>
                {todo.deadline && (
                  <div className={`text-xs mt-1 flex items-center space-x-1 ${
                    isOverdue(todo.deadline, todo.time) && !todo.completed 
                      ? 'text-red-500' 
                      : 'text-gray-400'
                  }`}>
                    <Clock className="h-3 w-3 mr-1" />
                    <span>{todo.deadline}</span>
                    {todo.time && <span>{todo.time}</span>}
                  </div>
                )}
              </div>
              <button 
                onClick={() => deleteTodo(todo)}
                className="text-red-500 hover:bg-red-50 p-1 rounded"
              >
                ✕
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Empty State */}
        {filteredTodos.length === 0 && (
          <p className="text-center text-gray-400 mt-4">
            No tasks. Add something to get started!
          </p>
        )}

        {/* Deleted Todos Section */}
        {deletedTodos.length > 0 && (
          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-600">
                Deleted Todos
              </h2>
              <button 
                onClick={restoreAllDeleted}
                className="text-green-500 hover:bg-green-50 px-2 py-1 rounded text-sm"
              >
                Restore All
              </button>
            </div>
            {deletedTodos.map(todo => (
              <div 
                key={todo.id} 
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-2"
              >
                <div>
                  <span className="line-through text-gray-500">{todo.text}</span>
                  {todo.deadline && (
                    <div className="text-xs text-gray-400">
                      Deadline: {todo.deadline} {todo.time && `at ${todo.time}`}
                    </div>
                  )}
                  <div className="text-xs text-gray-400">
                    Deleted: {new Date(todo.deletedAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => restoreTodo(todo)}
                    className="text-green-500 hover:bg-green-50 p-1 rounded"
                  >
                    Restore
                  </button>
                  <button 
                    onClick={() => permanentlyDeleteTodo(todo)}
                    className="text-red-500 hover:bg-red-50 p-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoApp;