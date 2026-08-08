


"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useProject } from "../hooks/useProject";
import { useAuth } from "../hooks/useAuth";
import socket from "../socket/socket";

const ProjectsPage = () => {
  const router = useRouter();

  const {
    fetchProjects,
    projects,
    setProjects,
    handleDeleteProject,
  } = useProject();

  const { handleLogout } = useAuth();



  useEffect(() => {
    fetchProjects();
  }, []);



  useEffect(() => {
    const handleProjectRemoved = ({ projectId }) => {
      console.log(
        "Project removed:",
        projectId
      );

      setProjects((prevProjects) =>
        prevProjects.filter(
          (project) =>
            project._id !== projectId
        )
      );
    };

    const handleProjectCreated = (
      newProject
    ) => {
      console.log(
        "Project created:",
        newProject
      );

      setProjects((prevProjects) => {
        const alreadyExists =
          prevProjects.some(
            (project) =>
              project._id ===
              newProject._id
          );

        if (alreadyExists) {
          return prevProjects;
        }

        return [
          ...prevProjects,
          newProject,
        ];
      });
    };

    const handleProjectUpdated = (
      updatedProject
    ) => {
      console.log(
        "Project updated:",
        updatedProject
      );

      setProjects((prevProjects) =>
        prevProjects.map((project) =>
          project._id ===
          updatedProject._id
            ? updatedProject
            : project
        )
      );
    };

    socket.on(
      "projectRemoved",
      handleProjectRemoved
    );

    socket.on(
      "projectCreated",
      handleProjectCreated
    );

    socket.on(
      "projectUpdated",
      handleProjectUpdated
    );

    return () => {
      socket.off(
        "projectRemoved",
        handleProjectRemoved
      );

      socket.off(
        "projectCreated",
        handleProjectCreated
      );

      socket.off(
        "projectUpdated",
        handleProjectUpdated
      );
    };
  }, [setProjects]);



  const goToProject = (id) => {
    router.push(`/homepage/${id}`);
  };

  const openAdd = () => {
    router.push("/addproject");
  };

  const showInvites = () => {
    router.push("/showinvites");
  };



  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50">



      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">

          <div className="flex items-center">

            <div className="rounded-xl bg-gradient-to-r from-green-500 to-purple-600 px-4 py-2 shadow-md shadow-purple-500/10">

              <h1 className="text-xl font-extrabold tracking-tight text-white">
                Taskflow
              </h1>

            </div>

          </div>


          <div className="flex w-full gap-3 sm:w-auto">

            <button
              onClick={showInvites}
              className="flex flex-1 items-center justify-center rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-purple-300 hover:text-purple-600 hover:shadow-md sm:flex-none"
            >
              📧

              <span className="ml-2 hidden sm:inline">
                Invitations
              </span>
            </button>


            <button
              onClick={handleLogout}
              className="flex-1 rounded-xl bg-gradient-to-r from-green-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-purple-500/20 transition-all hover:-translate-y-0.5 hover:from-green-600 hover:to-purple-700 hover:shadow-lg sm:flex-none"
            >
              Logout
            </button>

          </div>

        </div>
      </nav>



      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">

    

        <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Your Projects
            </h2>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Manage and organize all your projects
            </p>

          </div>


          <button
            onClick={openAdd}
            className="w-full rounded-xl bg-gradient-to-r from-green-500 via-emerald-500 to-purple-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-purple-500/20 transition-all hover:-translate-y-0.5 hover:from-green-600 hover:to-purple-700 hover:shadow-xl hover:shadow-purple-500/25 sm:w-auto"
          >
            + Create Project
          </button>

        </div>


   

        {projects.length === 0 ? (


          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center shadow-sm">

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-green-100 to-purple-100">
              <span className="text-2xl">
                📁
              </span>
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              No projects yet
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Create your first project and start managing your work.
            </p>

            <button
              onClick={openAdd}
              className="mt-5 rounded-xl bg-gradient-to-r from-green-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:from-green-600 hover:to-purple-700"
            >
              Create your first project
            </button>

          </div>

        ) : (
  

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {projects.map((project) => (

              <div
                key={project._id}
                className="group flex min-h-[230px] flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-500/10 sm:p-6"
              >

    

                <div className="flex items-start justify-between gap-3">

                  <h3 className="line-clamp-2 text-xl font-bold text-gray-900 sm:text-2xl">
                    {project.title}
                  </h3>

                  <span className="shrink-0 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-600">
                    Active
                  </span>

                </div>



                <p className="mt-4 line-clamp-3 text-sm leading-6 text-gray-500">
                  {project.description}
                </p>


      

                <div className="mt-auto pt-6">

                  <p className="mb-4 text-xs text-gray-400">
                    {project.createdAt}
                  </p>

                  <div className="flex items-center justify-between gap-3">

                    <button
                      onClick={() =>
                        goToProject(
                          project._id
                        )
                      }
                      className="rounded-lg bg-gradient-to-r from-green-500 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:from-green-600 hover:to-purple-700"
                    >
                      Open →
                    </button>


                    <button
                      onClick={() =>
                        handleDeleteProject(
                          project._id
                        )
                      }
                      className="rounded-lg px-3 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-50 hover:text-red-600"
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </main>

    </div>
  );
};

export default ProjectsPage;
