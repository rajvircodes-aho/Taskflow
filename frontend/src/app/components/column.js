
"use client";

import { useDroppable } from "@dnd-kit/core";

export default function Column({ id, title, children }) {
  const { setNodeRef, isOver } = useDroppable({
    id: id,
  });

  return (
    <div
      ref={setNodeRef}
      className={`min-h-[120px] rounded-xl p-2 transition-all duration-200 ${
        isOver
          ? "bg-purple-50 ring-2 ring-purple-200"
          : "bg-gray-50"
      }`}
    >
      <h2 className="mb-4 px-2 text-sm font-semibold text-gray-500 sm:text-base">
        {title}
      </h2>

      <div className="space-y-3">
        {children}
      </div>
    </div>
  );
}

