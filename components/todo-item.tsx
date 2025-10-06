"use client";

import Todo from "@/app/types/todo";
import React, { useState } from "react";

export default function TodoItem({ todo }: { todo: Todo }) {
  const [check, setCheck] = useState(false);
  return (
    <div className="flex items-center justify-between p-2 border-b border-gray-200">
      <span>
        <input
          type="checkbox"
          checked={check}
          onChange={() => setCheck(!check)}
        />
      </span>
      <span className="text-gray-800 ">{todo.text}</span>
      <span className="text-gray-800 mr-4">
        {check ? "Completed" : "Pending"}
      </span>

      <button className="text-red-600">Delete</button>
    </div>
  );
}
