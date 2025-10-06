import React from "react";
import { useTodoStore } from "@/lib/todo-store";

export default function TodoStats() {
  const todos = useTodoStore((s) => s.todos);
  const total = todos.length;
  const completed = todos.filter((t) => t.isCompleted).length;
  const pending = total - completed;

  return (
    <div className="flex flex-col items-center p-4 bg-gray-100 rounded-md shadow">
      <div className="flex flex-row items-center gap-2 w-full">
        <span className="text-gray-700 font-medium">
          Total: <span className="text-blue-600 font-bold">{total}</span>
        </span>
        <span className="text-gray-700 font-medium">
          Completed:{" "}
          <span className="text-green-600 font-bold">{completed}</span>
        </span>
        <span className="text-gray-700 font-medium">
          Pending: <span className="text-yellow-600 font-bold">{pending}</span>
        </span>
      </div>
    </div>
  );
}
