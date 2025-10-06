"use client";

import AddTodoForm from "@/components/add-todo-form";
import TodoItem from "@/components/todo-item";
import TodoStats from "@/components/todo-stats";
import { useTodoStore } from "@/lib/todo-store";
import Image from "next/image";
import { useStore } from "zustand";
import TodoStore from "./types/todostore";

export default function Home() {
  const todos = useTodoStore((state: TodoStore) => state.todos);

  return (
    <div className="max-w-md mx-auto mt-10 p-4  rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-4 justify-center">My Todo List</h1>
      <AddTodoForm />
      <TodoStats />
      <ul className="mt-4">
        {todos.length === 0 && (
          <li className="bg-gray-100 p-2 rounded-md">No todos yet</li>
        )}
        {todos.map((todo: any, index: any) => (
          <>
            <li
              key={index}
              className="bg-gray-100 p-4 justify-between rounded-md"
            >
              <TodoItem todo={todo} />
            </li>
            <br />
          </>
        ))}
      </ul>
    </div>
  );
}
