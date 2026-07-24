"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useRouter } from "next/navigation";






export default function TaskCard({ task, handleDeleteTask , handleUpdateTask }) {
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
      className="bg-zinc-900 rounded-lg p-4 border border-zinc-800"
    >
      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <button className="bg-red-700 m-2"
        onPointerDown={(e) => e.stopPropagation()}
  onClick={() => handleDeleteTask(task._id)}
      >
        Delete
      </button>
      <button
      className="bg-red-700 m-2"
        onPointerDown={(e) => e.stopPropagation()}
   onClick={() =>
    router.push(`/homepage/${task.project}/edittask/${task._id}`)
  }>Update</button>
    </div>
  );
}