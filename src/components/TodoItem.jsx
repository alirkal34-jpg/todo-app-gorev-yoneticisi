import React, { useState } from 'react';

const TodoItem = ({ todo, toggleComplete, deleteTodo, updateTodo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleUpdate = () => {
    const cleanText = editText.trim();

    if (cleanText && cleanText !== todo.text) {
      updateTodo(todo.id, cleanText);
    } else {
      setEditText(todo.text);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleUpdate();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <div className={`group flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border mb-3 transition-all duration-200 hover:shadow-md ${todo.completed ? 'border-green-200 bg-green-50/30' : 'border-gray-100'}`}>
      
      {/* Checkbox */}
      <button 
        type="button"
        onClick={() => toggleComplete(todo.id)}
        aria-label={todo.completed ? 'Görevi tamamlanmadı yap' : 'Görevi tamamlandı yap'}
        className={`w-6 h-6 flex-shrink-0 rounded-full border-2 flex items-center justify-center transition-colors ${todo.completed ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-purple-400'}`}
      >
        {todo.completed && (
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Text or Input */}
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            autoFocus
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleUpdate}
            onKeyDown={handleKeyDown}
            aria-label="Görev metnini düzenle"
            className="w-full px-2 py-1 text-gray-700 border-b-2 border-purple-500 focus:outline-none bg-transparent"
          />
        ) : (
          <p 
            onDoubleClick={() => setIsEditing(true)}
            className={`text-gray-800 truncate select-none ${todo.completed ? 'line-through text-gray-400' : ''}`}
            title="Düzenlemek için çift tıklayın"
          >
            {todo.text}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2 flex-shrink-0 md:opacity-70 md:group-hover:opacity-100 transition-opacity">
        <button
          type="button"
          onClick={() => setIsEditing(!isEditing)}
          className="p-2 text-gray-400 hover:text-blue-500 rounded-lg hover:bg-blue-50 transition-colors"
          title="Düzenle"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => deleteTodo(todo.id)}
          className="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
          title="Sil"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>

    </div>
  );
};

export default TodoItem;
