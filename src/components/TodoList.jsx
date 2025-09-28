import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, AlertTriangle, Edit, Check, X, Calendar } from 'lucide-react';
import { useTodoContext } from '../context/TodoContext';

const TodoList = ({ filteredTodos }) => {
  const { toggleTodo, deleteTodo, editTodo, isOverdue } = useTodoContext();
  const [editingTodoId, setEditingTodoId] = useState(null);
  const [editText, setEditText] = useState('');
  const [editDeadline, setEditDeadline] = useState('');
  const [editTime, setEditTime] = useState('');
  const [isEditDeadlineEnabled, setIsEditDeadlineEnabled] = useState(false);

  const startEditing = (todo) => {
    setEditingTodoId(todo.id);
    setEditText(todo.text);
    setEditDeadline(todo.deadline || '');
    setEditTime(todo.time || '');
    setIsEditDeadlineEnabled(!!todo.deadline);
  };

  const cancelEditing = () => {
    setEditingTodoId(null);
    setEditText('');
    setEditDeadline('');
    setEditTime('');
    setIsEditDeadlineEnabled(false);
  };

  const saveEdit = (id) => {
    editTodo(id, {
      text: editText,
      deadline: isEditDeadlineEnabled ? editDeadline : null,
      time: isEditDeadlineEnabled ? editTime : null
    });
    cancelEditing();
  };

  return (
    <>
      <AnimatePresence>
        {filteredTodos.map(todo => (
          <motion.div
            key={todo.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className={`p-3 mb-2 rounded-lg transition-all ${
              todo.completed 
                ? 'bg-gray-100 text-gray-400' 
                : isOverdue(todo.deadline, todo.time) 
                  ? 'bg-red-50 border border-red-200' 
                  : 'bg-white shadow-sm hover:shadow-md'
            }`}
          >
            {editingTodoId === todo.id ? (
              // Edit Mode
              <div className="space-y-2">
                <div className="flex">
                  <input 
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="flex-grow p-2 rounded-lg border border-gray-200 focus:border-pink-400 outline-none"
                    autoFocus
                  />
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => setIsEditDeadlineEnabled(!isEditDeadlineEnabled)}
                    className={`flex items-center space-x-1 px-2 py-1 rounded-full text-sm transition-colors ${
                      isEditDeadlineEnabled 
                        ? 'bg-pink-100 text-pink-600' 
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    <Calendar className="h-3 w-3" />
                    <span>Deadline</span>
                  </button>

                  {isEditDeadlineEnabled && (
                    <div className="flex space-x-2 flex-grow">
                      <input 
                        type="date"
                        value={editDeadline}
                        onChange={(e) => setEditDeadline(e.target.value)}
                        className="p-1 text-sm border border-gray-200 rounded-lg flex-grow"
                      />
                      <input 
                        type="time"
                        value={editTime}
                        onChange={(e) => setEditTime(e.target.value)}
                        className="p-1 text-sm border border-gray-200 rounded-lg"
                      />
                    </div>
                  )}
                </div>
                
                <div className="flex justify-end space-x-2 mt-2">
                  <button 
                    onClick={cancelEditing}
                    className="flex items-center text-gray-500 hover:bg-gray-100 px-2 py-1 rounded text-sm"
                  >
                    <X className="h-4 w-4 mr-1" /> Cancel
                  </button>
                  <button 
                    onClick={() => saveEdit(todo.id)}
                    className="flex items-center text-green-500 hover:bg-green-50 px-2 py-1 rounded text-sm"
                  >
                    <Check className="h-4 w-4 mr-1" /> Save
                  </button>
                </div>
              </div>
            ) : (
              // View Mode
              <div className="flex items-center">
                <input 
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="mr-3 h-5 w-5 text-pink-500 rounded focus:ring-pink-400"
                />
                <div className="flex-grow">
                  <span className={todo.completed ? 'line-through' : ''}>{todo.text}</span>
                  {todo.deadline && (
                    <div className={`text-xs mt-1 flex items-center space-x-1 ${
                      isOverdue(todo.deadline, todo.time) && !todo.completed 
                        ? 'text-red-500' 
                        : 'text-gray-400'
                    }`}>
                      <Clock className="h-3 w-3 mr-1" />
                      <span>{todo.deadline}</span>
                      {todo.time && <span>{todo.time}</span>}
                      {isOverdue(todo.deadline, todo.time) && !todo.completed && (
                        <AlertTriangle className="h-3 w-3 ml-1 text-red-500" />
                      )}
                    </div>
                  )}
                </div>
                <div className="flex space-x-1">
                  <button 
                    onClick={() => startEditing(todo)}
                    className="text-blue-500 hover:bg-blue-50 p-1 rounded"
                    disabled={todo.completed}
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => deleteTodo(todo)}
                    className="text-red-500 hover:bg-red-50 p-1 rounded"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      {filteredTodos.length === 0 && (
        <p className="text-center text-gray-400 mt-4">
          No tasks. Add something to get started!
        </p>
      )}
    </>
  );
};

export default TodoList;