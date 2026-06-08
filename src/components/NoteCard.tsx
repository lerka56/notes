// src/components/NoteCard.tsx
import  React  from 'react';
import { Note } from '../types';
import './NoteCard.css';

interface NoteCardProps {
  note: Note;
  onDelete: (id: number) => Promise<void>;
  isLoading: boolean;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete, isLoading }) => {
  return (
    <div className="note-card">
      <div className="note-content">{note.content}</div>
      <button
        onClick={() => onDelete(note.id)}
        disabled={isLoading}
        className="delete-btn"
        title="Удалить заметку"
      >
        ✕
      </button>
    </div>
  );
};

export default NoteCard;