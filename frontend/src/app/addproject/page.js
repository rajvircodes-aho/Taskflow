
"use client";

import React, { useState } from "react";
import { useProject } from "../hooks/useProject";
import { useRouter } from "next/navigation";

const AddProject = () => {
  const { handleCreateProject } = useProject();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const router = useRouter();

  const addProjects = async (e) => {
    e.preventDefault();

    await handleCreateProject(
      title,
      description
    );

    router.push("/projects");
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-purple-50 px-4 py-4 sm:px-6">

      <div className="w-full max-w-xl">



        <button
          type="button"
          onClick={handleCancel}
          className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-purple-600"
        >
          <span className="text-lg">←</span>
          Back
        </button>

   

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xl sm:p-7">


          <div className="mb-5 text-center">

            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-400 to-purple-500 text-xl text-white shadow-md">
              📁
            </div>

            <h1 className="bg-gradient-to-r from-green-500 to-purple-600 bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl">
              Add Project
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Create a new project for your board.
            </p>

          </div>


     
          <form
            onSubmit={addProjects}
            className="space-y-4"
          >

      
            <div>

              <label
                htmlFor="project-title"
                className="mb-1.5 block text-sm font-semibold text-gray-700"
              >
                Project Title
              </label>

              <input
                id="project-title"
                type="text"
                placeholder="Enter project title"
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:bg-white focus:ring-2 focus:ring-purple-100"
              />

            </div>


         

            <div>

              <label
                htmlFor="project-description"
                className="mb-1.5 block text-sm font-semibold text-gray-700"
              >
                Description
              </label>

              <textarea
                id="project-description"
                rows={4}
                placeholder="Describe your project..."
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
                className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:bg-white focus:ring-2 focus:ring-purple-100"
              />

            </div>


      

            <div className="flex flex-col gap-3 pt-1 sm:flex-row">

              <button
                type="submit"
                className="flex-1 rounded-xl bg-gradient-to-r from-green-400 to-purple-500 py-3 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:from-green-500 hover:to-purple-600 hover:shadow-lg sm:text-base"
              >
                Create Project
              </button>

              <button
                type="button"
                onClick={handleCancel}
                className="flex-1 rounded-xl border-2 border-gray-200 bg-white py-3 text-sm font-semibold text-gray-600 transition-all hover:border-purple-300 hover:bg-purple-50 hover:text-purple-600 sm:text-base"
              >
                Cancel
              </button>

            </div>

          </form>

        </div>

      </div>

    </main>
  );
};

export default AddProject;

