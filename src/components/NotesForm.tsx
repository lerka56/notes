// src/components/NotesForm.tsx
import React, { useState } from 'react';
import './NotesForm.css';

interface NotesFormProps {
  onAddNote: (content: string) => Promise<void>;
  isLoading: boolean;
}

const NotesForm: React.FC<NotesFormProps> = ({ onAddNote, isLoading }) => {
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!content.trim()) {
      setError('Текст заметки не может быть пустым');
      return;
    }
    
    setError('');
    try {
      await onAddNote(content);
      setContent('');
    } catch (err) {
      setError('Ошибка при добавлении заметки');
    }
  };

  return (
    <form className="notes-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Введите текст заметки..."
          disabled={isLoading}
          className="form-input"
        />
        <button 
          type="submit" 
          disabled={isLoading || !content.trim()}
          className="submit-btn"
        >
          {isLoading ? 'Добавление...' : 'Добавить'}
        </button>
      </div>
      {error && <div className="error-message">{error}</div>}
    </form>
  );
};

export default NotesForm;