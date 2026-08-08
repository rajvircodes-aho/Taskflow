
"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useRouter } from "next/navigation";

export default function TaskCard({
  task,
  handleDeleteTask,
  handleUpdateTask,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id: task._id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const router = useRouter();

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="group rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-200 hover:shadow-md sm:p-5"
    >

      <div className="flex items-start justify-between gap-3">

        <h3 className="min-w-0 break-words text-base font-bold text-gray-900 sm:text-lg">
          {task.title}
        </h3>

    
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide sm:text-xs ${
            task.status === "done"
              ? "bg-green-50 text-green-600"
              : task.status === "pending"
              ? "bg-amber-50 text-amber-600"
              : "bg-purple-50 text-purple-600"
          }`}
        >
          {task.status}
        </span>

      </div>

  
      <p className="mt-3 break-words text-sm leading-5 text-gray-500">
        {task.description}
      </p>

   
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">

        <button
          className="w-full rounded-lg bg-gradient-to-r from-green-500 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:from-green-600 hover:to-purple-700 hover:shadow-md sm:w-auto"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() =>
            router.push(
              `/homepage/${task.project}/edittask/${task._id}`
            )
          }
        >
          Update
        </button>

        <button
          className="w-full rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-100 hover:text-red-600 sm:w-auto"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => handleDeleteTask(task._id)}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

