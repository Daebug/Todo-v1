import React from 'react';
import TodoProvider from './context/TodoContext';
import TodoLayout from './components/TodoLayout';

function App() {
  return (
    <TodoProvider>
      <TodoLayout />
    </TodoProvider>
  );
}

export default App;