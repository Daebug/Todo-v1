import React, { useState } from 'react';
import BackgroundAnimation from './BackgroundAnimation';
import TodoInput from './TodoInput';
import TodoList from './TodoList';
import TodoFilters from './TodoFilters';
import DeletedTodosList from './DeletedTodosList';
import { useTodoContext } from '../context/TodoContext';

const TodoLayout = () => {
  const [filter, setFilter] = useState('all');
  const { todos, isOverdue } = useTodoContext();

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    if (filter === 'overdue') return isOverdue(todo.deadline, todo.time) && !todo.completed;
    return true;
  });

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#f5f7fa] to-[#e8eef3] flex items-center justify-center p-4">
      <BackgroundAnimation />
      <div className="relative z-10 w-full max-w-md bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-gray-100 md:max-w-lg">
        <h1 className="text-4xl font-extrabold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
          Todo List
        </h1>

        <TodoInput />
        
        <TodoFilters 
          filter={filter} 
          setFilter={setFilter} 
        />

        <TodoList filteredTodos={filteredTodos} />

        <DeletedTodosList />
      </div>
    </div>
  );
};

export default TodoLayout;
