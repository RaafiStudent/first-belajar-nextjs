'use server';

import { PrismaClient } from '@prisma/client';
import { revalidatePath } from 'next/cache';

const prisma = new PrismaClient();

// 1. CREATE (Tambah)
export async function addNote(formData: FormData) {
  const content = formData.get('content') as string;
  if (content) {
    await prisma.note.create({ data: { content } });
    revalidatePath('/');
  }
}

// 2. DELETE (Hapus)
export async function deleteNote(id: number) {
  await prisma.note.delete({ where: { id } });
  revalidatePath('/');
}

// 3. UPDATE (Edit)
export async function updateNote(id: number, newContent: string) {
  await prisma.note.update({
    where: { id },
    data: { content: newContent },
  });
  revalidatePath('/');
}