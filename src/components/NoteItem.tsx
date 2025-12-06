'use client'; 

import { useState } from 'react';
// PERBAIKAN DI SINI: Ganti '@' dengan '../app/'
import { deleteNote, updateNote } from '../app/actions'; 

type Note = {
  id: number;
  content: string;
};

export default function NoteItem({ note }: { note: Note }) {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(note.content);

  const handleSave = async () => {
    await updateNote(note.id, content);
    setIsEditing(false);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow border-l-4 border-blue-500 text-gray-800 flex justify-between items-center mt-2">
      {isEditing ? (
        <div className="flex gap-2 w-full">
          <input
            type="text"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="flex-1 border p-1 rounded text-black"
          />
          <button onClick={handleSave} className="text-green-600 font-bold text-sm">Save</button>
          <button onClick={() => setIsEditing(false)} className="text-gray-500 font-bold text-sm">Batal</button>
        </div>
      ) : (
        <>
          <span onClick={() => setIsEditing(true)} className="cursor-pointer flex-1">{note.content}</span>
          <div className="flex gap-4 ml-4">
            <button onClick={() => setIsEditing(true)} className="text-yellow-500 font-bold text-sm">Edit</button>
            <button onClick={() => deleteNote(note.id)} className="text-red-500 font-bold text-sm">Hapus</button>
          </div>
        </>
      )}
    </div>
  );
}