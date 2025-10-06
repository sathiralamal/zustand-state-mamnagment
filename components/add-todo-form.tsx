"use client";
import { useTodoStore } from "@/lib/todo-store";
import React from "react";

export default function AddTodoForm() {
  const [todo, setTodo] = React.useState("");
  const [disable, setDisable] = React.useState(false);
  const [errorText, setErrorText] = React.useState("");
  const addTodo = useTodoStore((state: any) => state.addTodo);

  const handleSubmit = () => {
    if (todo) {
      addTodo(todo);
      setTodo("");
    } else {
      showError("Please type task and submit.");
    }
  };

  const showError = (error: string) => {
    setDisable(true);
    setErrorText(error);
    setTimeout(() => {
      setErrorText("");
      setDisable(false);
    }, 1600);
  };
  return (
    <div>
      <div className="mb-6 flex gap-2">
        <input
          disabled={disable}
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSubmit();
            }
          }}
          type="text"
          className="border p-2 flex-1 rounded-md"
        />
        <button
          disabled={disable}
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          Add Todo
        </button>
      </div>
      {errorText && (
        <div className="w-full max-w-md mx-auto p-4 mb-4 mt-2s rounded-xl bg-red-50 border border-red-200 text-red-700 shadow-sm">
          <p className="text-sm md:text-base font-medium text-center">
            {errorText}
          </p>
        </div>
      )}
    </div>
  );
}
