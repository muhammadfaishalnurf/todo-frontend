import { Todo } from "@/types/todo";

export const todos: Todo[] = [
    {
        id: 1,
        title: "Belajar TypeScript",
        description: "Pelajari dasar-dasar TypeScript dan cara menggunakannya dalam proyek web.",
        completed: true,
        createdAt: '2026-08-20',
    },
    {
        id: 2,
        title: "Membuat Aplikasi Todo",
        description: "Buat aplikasi todo sederhana menggunakan React dan TypeScript.",
        completed: true,
        createdAt: '2026-08-21',
    },
    {
        id: 3,
        title: "Mempelajari React Hooks",
        description: "Pelajari cara menggunakan React Hooks untuk mengelola state dan efek samping dalam komponen.",
        completed: false,
        createdAt: '2026-08-22',
    },
    {
        id: 4,
        title: "Mempelajari Next.js",
        description: "Pelajari cara menggunakan Next.js untuk membuat aplikasi web yang lebih baik.",
        completed: false,
        createdAt: '2026-08-23',
    },
];

// Fungsi untuk mengambil semua data todos (Halaman Home)
export async function getTodos(): Promise<Todo[]> {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulasi delay
    return todos;
}

// Fungsi untuk mengambil detail 1 todo berdasarkan ID (Halaman Detail)
export async function getTodoDetail(id: string | number): Promise<Todo | null> {
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulasi delay
    const todo = todos.find((item) => item.id === Number(id));
    return todo || null;
} 