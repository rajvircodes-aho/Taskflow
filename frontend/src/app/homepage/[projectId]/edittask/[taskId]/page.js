
"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useTask } from "@/app/hooks/useTask";
import { getTask } from "@/app/components/services/auth.api";

const EditTask = () => {
  const router = useRouter();
  const { projectId, taskId } = useParams();

  const { handleUpdateTask } = useTask(projectId);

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
    e.preventDefault();

    console.log("SUBMIT CLICKED");
    console.log("TASK ID:", taskId);

    await handleUpdateTask(
      taskId,
      title,
      description
    );

    router.push(`/homepage/${projectId}`);
  };

  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-purple-50 px-4 py-4 sm:px-6">

      <div className="w-full max-w-xl">



        <button
          onClick={goBack}
          className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-purple-600"
        >
          <span className="text-lg">
            ←
          </span>

          Back
        </button>



        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-lg sm:p-7">



          <div className="mb-5 text-center">

            <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-green-400 to-purple-500 text-xl text-white shadow-md">
              ✎
            </div>

            <h1 className="bg-gradient-to-r from-green-500 to-purple-600 bg-clip-text text-3xl font-extrabold text-transparent">
              Edit Task
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Update the details of this task.
            </p>

          </div>


  

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >



            <div>

              <label
                htmlFor="task-title"
                className="mb-1.5 block text-sm font-semibold text-gray-700"
              >
                Task Title
              </label>

              <input
                id="task-title"
                type="text"
                placeholder="Enter task title..."
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:bg-white focus:ring-2 focus:ring-purple-100"
              />

            </div>




            <div>

              <label
                htmlFor="task-description"
                className="mb-1.5 block text-sm font-semibold text-gray-700"
              >
                Description
              </label>

              <textarea
                id="task-description"
                rows={4}
                placeholder="Describe the task..."
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
                required
                className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:bg-white focus:ring-2 focus:ring-purple-100"
              />

            </div>


   

            <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={goBack}
                className="w-full rounded-xl border-2 border-purple-300 bg-white px-6 py-2.5 text-sm font-semibold text-purple-600 transition hover:bg-purple-50 sm:w-auto"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-green-400 to-purple-500 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:from-green-500 hover:to-purple-600 hover:shadow-lg sm:w-auto"
              >
                Update Task
              </button>

            </div>

          </form>

        </div>

      </div>

    </main>
  );
};

export default EditTask;

