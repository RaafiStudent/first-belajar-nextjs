import { PrismaClient } from '@prisma/client';
import { addNote } from './actions'; 
// PERBAIKAN DI SINI: Pakai titik dua (..) dan nama file 'NoteItem' (I besar)
import NoteItem from '../components/NoteItem'; 

const prisma = new PrismaClient();

export default async function Home() {
  const notes = await prisma.note.findMany({ orderBy: { id: 'desc' } });

  return (
    <main className="min-h-screen bg-gray-100 p-10 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-blue-600 mb-8">Catatan Boss</h1>

      <form action={addNote} className="w-full max-w-md flex gap-2 mb-8">
        <input name="content" type="text" placeholder="Tulis catatan..." className="flex-1 p-3 border rounded text-black" required />
        <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded font-bold">Simpan</button>
      </form>

      <div className="w-full max-w-md">
        {notes.map((note) => (
          <NoteItem key={note.id} note={note} />
        ))}
      </div>
    </main>
  );
}