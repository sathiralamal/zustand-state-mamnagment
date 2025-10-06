import Todo from "@/app/types/todo";
import TodoStore from "@/app/types/todostore";
import { create } from "zustand";

export const useTodoStore = create<TodoStore>((set) => ({
  todos: [],
  addTodo: (text: string) => {
    set((state) => ({
      todos: [
        ...state.todos,
        {
          id: generateUUID(),
          text: text,
          createdAt: new Date().toDateString(),
          isCompleted: false,
        },
      ],
    }));
  },

  updateTodo: (id: string, updates: Partial<Todo>) =>
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, ...updates } : todo
      ),
    })),

  deleteTodo: (id: string) =>
    set((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id),
    })),

  // keep the old API for convenience
  updateState: (id: string) =>
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: true } : todo
      ),
    })),
}));

function generateUUID() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
