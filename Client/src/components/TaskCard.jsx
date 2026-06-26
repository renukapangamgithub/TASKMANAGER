import React from "react";

const STATUS_BADGE = {
  Pending: {
    bg: "bg-amber-50",
    text: "text-amber-700",
  },
  "In Progress": {
    bg: "bg-violet-50",
    text: "text-violet-600",
  },
  Completed: {
    bg: "bg-green-50",
    text: "text-green-600",
  },
};

const PRIORITY_DOT = {
  High: "bg-red-500",
  Medium: "bg-amber-500",
  Low: "bg-slate-400",
};

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const isOverdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date() &&
    task.status !== "Completed";

  return (
    <div
      className={`bg-white border border-gray-300 rounded-xl p-5 shadow-sm
      hover:border-gray-400 hover:shadow-lg transition-all duration-200
      ${task.status === "Completed" ? "opacity-65" : ""}`}
    >
      {/* Header */}
      <div className="flex justify-between gap-2 mb-3">
        <h3
          className={`text-sm font-semibold text-gray-900 leading-6 ${
            task.status === "Completed" ? "line-through" : ""
          }`}
        >
          {task.title}
        </h3>

        <div className="flex gap-1 shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="w-7 h-7 rounded-md flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>

          <button
            onClick={() => onDelete(task._id)}
            className="w-7 h-7 rounded-md flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14H6L5 6" />
              <path d="M10 11v6M14 11v6" />
              <path d="M9 6V4h6v2" />
            </svg>
          </button>
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-xs text-gray-400 leading-6 mb-4 line-clamp-2">
          {task.description}
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          className={`text-[11px] font-semibold rounded-full px-3 py-1 border-none outline-none cursor-pointer ${STATUS_BADGE[task.status].bg} ${STATUS_BADGE[task.status].text}`}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-[11px] text-gray-400 font-medium">
            <div
              className={`w-2 h-2 rounded-full ${
                PRIORITY_DOT[task.priority]
              }`}
            />
            {task.priority}
          </div>

          {task.dueDate && (
            <div
              className={`flex items-center gap-1 text-[11px] font-medium ${
                isOverdue ? "text-red-500" : "text-gray-400"
              }`}
            >
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>

              {new Date(task.dueDate).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
              })}

              {isOverdue && " · overdue"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;