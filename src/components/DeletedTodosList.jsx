import React from 'react';
import { useTodoContext } from '../context/TodoContext';

const DeletedTodosList = () => {
  const { 
    deletedTodos, 
    restoreAllDeleted, 
    restoreTodo, 
    permanentlyDeleteTodo 
  } = useTodoContext();

  if (deletedTodos.length === 0) return null;

  return (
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
  );
};

export default DeletedTodosList;