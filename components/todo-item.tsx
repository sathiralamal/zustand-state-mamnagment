"use client";

import Todo from "@/app/types/todo";
import React, { useState } from "react";
import { useTodoStore } from "@/lib/todo-store";

export default function TodoItem({ todo }: { todo: Todo }) {
  const updateTodo = useTodoStore((state) => state.updateTodo);
  const deleteTodo = useTodoStore((state) => state.deleteTodo);
  const [newText, setNewText] = useState<string | null>(null);

  const handleToggle = () => {
    updateTodo(todo.id, { isCompleted: !todo.isCompleted });
  };

  const handleDelete = () => {
    deleteTodo(todo.id);
  };

  const handleEdit = (todo: Todo) => {
    setNewText(todo.text);
    if (newText !== null && newText.trim() !== "") {
      updateTodo(todo.id, { text: newText });
    }
  };
  ``;
  return (
    <div
      onDoubleClick={() => handleEdit(todo)}
      className="flex flex-row grid grid-cols-[4rem_auto_4rem] justify-stretch bg-gray-100 rounded-md "
    >
      <span>
        <input
          type="checkbox"
          checked={todo.isCompleted}
          onChange={handleToggle}
        />
      </span>
      <span
        className={` ${todo.isCompleted ? " text-gray-400 line-through" : ""}`}
      >
        {newText !== null ? (
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
        ) : (
          todo.text
        )}
      </span>
      <svg
        height="20"
        width="30"
        className="stroke-cyan-10"
        xmlns="http://www.w3.org/2000/svg"
        onClick={handleDelete}
        color="red"
      >
        <path d="M5.755 20.283 4 8h16l-1.755 12.283A2 2 0 0 1 16.265 22h-8.53a2 2 0 0 1-1.98-1.717zM21 4h-5V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v1H3a1 1 0 0 0 0 2h18a1 1 0 0 0 0-2z" />
      </svg>
    </div>
  );
}
