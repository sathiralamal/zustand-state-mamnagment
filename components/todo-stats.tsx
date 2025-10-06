import React from "react";

const states = {
  total: 5,
  completed: 2,
  pending: 3,
};
export default function TodoStats() {
  return (
    <div className="flex flex-col items-center p-4 bg-gray-100 rounded-md shadow">
      <div className="flex flex-row items-center gap-2 w-full">
        <span className="text-gray-700 font-medium">
          Total: <span className="text-blue-600 font-bold">{states.total}</span>
        </span>
        <span className="text-gray-700 font-medium">
          Completed:{" "}
          <span className="text-green-600 font-bold">{states.completed}</span>
        </span>
        <span className="text-gray-700 font-medium">
          Pending:{" "}
          <span className="text-yellow-600 font-bold">{states.pending}</span>
        </span>
      </div>
    </div>
  );
}
