import React, { useMemo, useState, useEffect } from 'react';
import TodoForm from '../components/TodoForm';
import TodoItem from '../components/TodoItem';
import { STORAGE_KEY } from '../interfaces/todo';

const loadTodos = () => {
  try {
    const savedTodos = localStorage.getItem(STORAGE_KEY);
    return savedTodos ? JSON.parse(savedTodos) : [];
  } catch (error) {
    console.error('Kayitli gorevler okunamadi', error);
    return [];
  }
};

const Home = () => {
  const [todos, setTodos] = useState(loadTodos);

  // Save to LocalStorage whenever todos change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  // Create
  const addTodo = (text) => {
    const cleanText = text.trim();
    if (!cleanText) return;

    const newTodo = {
      id: globalThis.crypto?.randomUUID?.() ?? Date.now().toString(),
      text: cleanText,
      completed: false,
      createdAt: Date.now()
    };
    setTodos(currentTodos => [newTodo, ...currentTodos]);
  };

  // Update (Toggle Complete)
  const toggleComplete = (id) => {
    setTodos(currentTodos => currentTodos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // Update (Edit Text)
  const updateTodo = (id, newText) => {
    const cleanText = newText.trim();
    if (!cleanText) return;

    setTodos(currentTodos => currentTodos.map(todo =>
      todo.id === id ? { ...todo, text: cleanText } : todo
    ));
  };

  // Delete
  const deleteTodo = (id) => {
    setTodos(currentTodos => currentTodos.filter(todo => todo.id !== id));
  };

  const completedCount = useMemo(
    () => todos.filter(todo => todo.completed).length,
    [todos]
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-2xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500 mb-2">
            Görev Yöneticisi
          </h1>
          <p className="text-gray-500">
            {todos.length === 0 
              ? 'Henüz bir görev eklenmedi. Hadi başlayalım!'
              : `${todos.length} görevden ${completedCount} tanesi tamamlandı.`}
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white/60 backdrop-blur-lg rounded-2xl shadow-xl p-6 md:p-8 border border-white/20">
          
          <TodoForm addTodo={addTodo} />

          {/* List */}
          <div className="mt-8 space-y-1">
            {todos.length > 0 ? (
              todos.map(todo => (
                <TodoItem 
                  key={todo.id} 
                  todo={todo} 
                  toggleComplete={toggleComplete}
                  deleteTodo={deleteTodo}
                  updateTodo={updateTodo}
                />
              ))
            ) : (
              <div className="text-center py-12 bg-gray-50/50 rounded-xl border-2 border-dashed border-gray-200">
                <p className="text-gray-400 font-medium">Henüz görev yok.</p>
                <p className="text-sm text-gray-400 mt-1">Yukarıdan ilk görevini ekleyebilirsin.</p>
              </div>
            )}
          </div>

        </div>
        
        {/* Footer */}
        <p className="text-center text-sm text-gray-400 mt-8">
          Web Geliştirme Javascript Projesi
        </p>

      </div>
    </div>
  );
};

export default Home;
