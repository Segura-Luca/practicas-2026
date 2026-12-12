import React, { useState, useEffect } from 'react';
import type { Todo } from './types';
import { TodoForm } from './TodoForm';
import { TodoItem } from './TodoItem';
import './TodoList.css';

export const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      const saved = localStorage.getItem('todos');
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
      return [];
    } catch (e) {
      console.error("Error parsing todos from localStorage", e);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const newId = typeof crypto !== 'undefined' && crypto.randomUUID 
      ? crypto.randomUUID() 
      : Date.now().toString() + Math.random().toString(36).substring(2);
      
    const newTodo: Todo = {
      id: newId,
      text,
      completed: false,
    };
    setTodos(prev => [...prev, newTodo]);
  };

  const toggleTodo = (id: string) => {
    setTodos(prev =>
      prev.map(todo => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  return (
    <div className="todo-container">
      <h2 className="todo-title">Lista de Tareas</h2>
      
      <TodoForm onAdd={addTodo} />
      
      <div className="todo-list">
        {todos.length === 0 ? (
          <p className="empty-state">No hay tareas pendientes. ¡Agrega una!</p>
        ) : (
          todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))
        )}
      </div>
      
      {todos.length > 0 && (
        <div className="todo-stats">
          <span>{todos.filter(t => !t.completed).length} pendientes</span>
          <span>{todos.filter(t => t.completed).length} completadas</span>
        </div>
      )}
    </div>
  );
};
