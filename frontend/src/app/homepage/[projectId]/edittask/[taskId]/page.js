"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { useTask } from "@/app/hooks/useTask";
import { getTask } from "@/app/components/services/auth.api";


const EditTask= () => {
  const router = useRouter();
   const { projectId,taskId } = useParams();
   const {handleUpdateTask} = useTask(projectId) 

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

useEffect(() => {
  async function loadTask() {
    try {
      const task = await getTask(taskId);

      setTitle(task.title);
      setDescription(task.description);
    } catch (err) {
      console.log(err);
    }
  }

  if (taskId) {
    loadTask();
  }
}, [taskId]);
  

  const goBack = () => {
    router.back();
  };



  

  const handleSubmit = async (e) => {
      console.log("SUBMIT CLICKED");
    console.log("TASK ID:", taskId);
    e.preventDefault();
    await handleUpdateTask(taskId,title,description)
     router.push(`/homepage/${projectId}`);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="w-full max-w-xl bg-zinc-950 border border-zinc-800 rounded-2xl p-8 shadow-2xl">

        <h1 className="text-4xl font-bold text-red-600 text-center mb-2">
          Edit Task
        </h1>

        <p className="text-zinc-400 text-center mb-8">
          edit this task.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="block mb-2 text-zinc-300 font-medium">
              Task Title
            </label>

            <input
              type="text"
              placeholder="Enter task title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white outline-none focus:border-red-600 transition"
            />
          </div>

          <div>
            <label className="block mb-2 text-zinc-300 font-medium">
              Description
            </label>

            <textarea
              rows={5}
              placeholder="Describe the task..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white outline-none resize-none focus:border-red-600 transition"
            />
          </div>
          <div className="flex justify-end gap-4 pt-2">

            <button
              type="button"
              onClick={goBack}
              className="px-6 py-3 rounded-lg border border-zinc-700 text-zinc-300 hover:border-red-600 hover:text-red-500 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-red-600 hover:bg-red-700 transition font-semibold"
            >
             update Task
            </button>

          </div>

        </form>

      </div>
    </div>
  );
};

export default EditTask;