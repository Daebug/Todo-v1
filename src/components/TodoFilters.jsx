import React from 'react';
import { useTodoContext } from '../context/TodoContext';

const TodoFilters = ({ filter, setFilter }) => {
  const { todos, deleteAllCompleted } = useTodoContext();

  return (
    <div className="flex justify-between items-center mb-6">
      <div className="flex space-x-2 flex-wrap">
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
  );
};

export default TodoFilters;