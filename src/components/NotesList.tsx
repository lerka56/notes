// src/components/NotesList.tsx
import React from 'react';
import { Note } from '../types';
import NoteCard from './NoteCard';
import './NotesList.css';

interface NotesListProps {
  notes: Note[];
  onDelete: (id: number) => Promise<void>;
  isLoading: boolean;
}

const NotesList: React.FC<NotesListProps> = ({ notes, onDelete, isLoading }) => {
  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <p>Нет заметок. Создайте первую заметку!</p>
      </div>
    );
  }

  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onDelete={onDelete}
          isLoading={isLoading}
        />
      ))}
    </div>
  );
};

export default NotesList;