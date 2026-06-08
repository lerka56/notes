// src/App.tsx
import React, { useState, useEffect } from 'react';
import NotesForm from './components/NotesForm';
import NotesList from './components/NotesList';
import { Note } from './types';
import './App.css';

const API_URL = 'http://localhost:7070/notes';

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Загрузка заметок
  const loadNotes = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch(API_URL);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setNotes(data);
    } catch (err) {
      setError('Не удалось загрузить заметки');
      console.error('Error loading notes:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Добавление заметки
  const addNote = async (content: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to add note');
      }
      
      // После успешного добавления обновляем список
      await loadNotes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при добавлении заметки');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Удаление заметки
  const deleteNote = async (id: number) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      // После успешного удаления обновляем список
      await loadNotes();
    } catch (err) {
      setError('Ошибка при удалении заметки');
      console.error('Error deleting note:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Загружаем заметки при монтировании компонента
  useEffect(() => {
    loadNotes();
  }, []);

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>Заметки</h1>
          <button 
            onClick={loadNotes} 
            disabled={isLoading}
            className="refresh-btn"
            title="Обновить список"
          >
            🔄
          </button>
        </header>
        
        {error && (
          <div className="global-error">
            {error}
            <button onClick={loadNotes}>Повторить</button>
          </div>
        )}
        
        <NotesForm onAddNote={addNote} isLoading={isLoading} />
        
        {isLoading && notes.length === 0 ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Загрузка заметок...</p>
          </div>
        ) : (
          <NotesList 
            notes={notes} 
            onDelete={deleteNote} 
            isLoading={isLoading}
          />
        )}
      </div>
    </div>
  );
};

export default App;