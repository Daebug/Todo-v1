import React, { createContext, useState, useContext, useEffect } from 'react';

const TodoContext = createContext();

export const useTodoContext = () => useContext(TodoContext);

export default function TodoProvider({ children }) {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('unique-todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [deletedTodos, setDeletedTodos] = useState(() => {
    const savedDeletedTodos = localStorage.getItem('unique-deleted-todos');
    return savedDeletedTodos ? JSON.parse(savedDeletedTodos) : [];
  });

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

  const addTodo = (todoData) => {
    const newTodo = {
      id: Date.now(),
      ...todoData,
      completed: false,
      createdAt: new Date()
    };

    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (todo) => {
    const deletedTodo = {
      ...todo,
      deletedAt: new Date()
    };
    setDeletedTodos([deletedTodo, ...deletedTodos]);
    setTodos(todos.filter(t => t.id !== todo.id));
  };

  const deleteAllCompleted = () => {
    const completedTodos = todos.filter(todo => todo.completed);
    const deletedCompletedTodos = completedTodos.map(todo => ({
      ...todo,
      deletedAt: new Date()
    }));

    setDeletedTodos([...deletedCompletedTodos, ...deletedTodos]);
    setTodos(todos.filter(todo => !todo.completed));
  };

  const permanentlyDeleteTodo = (todoToDelete) => {
    setDeletedTodos(deletedTodos.filter(todo => todo.id !== todoToDelete.id));
  };

  const restoreTodo = (todoToRestore) => {
    setDeletedTodos(deletedTodos.filter(todo => todo.id !== todoToRestore.id));
    setTodos([...todos, {
      ...todoToRestore,
      deletedAt: undefined
    }]);
  };

  const restoreAllDeleted = () => {
    setTodos([...todos, ...deletedTodos.map(todo => ({
      ...todo,
      deletedAt: undefined
    }))]);
    setDeletedTodos([]);
  };
  
  const editTodo = (id, updatedTodoData) => {
    setTodos(todos.map(todo => 
      todo.id === id 
        ? { 
            ...todo, 
            text: updatedTodoData.text, 
            deadline: updatedTodoData.deadline, 
            time: updatedTodoData.time 
          } 
        : todo
    ));
  };

  return (
    <TodoContext.Provider value={{
      todos,
      deletedTodos,
      isOverdue,
      addTodo,
      toggleTodo,
      deleteTodo,
      deleteAllCompleted,
      permanentlyDeleteTodo,
      restoreTodo,
      restoreAllDeleted,
      editTodo,
      setTodos,
      setDeletedTodos
    }}>
      {children}
    </TodoContext.Provider>
  );
}