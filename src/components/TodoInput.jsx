import React, { useState } from 'react';
import { Calendar, Clock } from 'lucide-react';
import { useTodoContext } from '../context/TodoContext';

const TodoInput = () => {
  const [newTodoText, setNewTodoText] = useState('');
  const [newTodoDeadline, setNewTodoDeadline] = useState('');
  const [newTodoTime, setNewTodoTime] = useState('');
  const [isDeadlineEnabled, setIsDeadlineEnabled] = useState(false);

  const { addTodo } = useTodoContext();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;

    const todoData = {
      text: newTodoText,
      deadline: isDeadlineEnabled ? newTodoDeadline : null,
      time: isDeadlineEnabled ? newTodoTime : null,
    };

    addTodo(todoData);

    // Reset form
    setNewTodoText('');
    setNewTodoDeadline('');
    setNewTodoTime('');
    setIsDeadlineEnabled(false);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 space-y-2">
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
  );
};

export default TodoInput;