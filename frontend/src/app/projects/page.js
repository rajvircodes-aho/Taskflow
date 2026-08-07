"use client";

import React, { useEffect, useEffectEvent } from "react";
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
    handleDeleteProject
} = useProject();
  const {handleLogout} = useAuth()


  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {

    socket.on(
        "projectRemoved",
        ({projectId}) => {

            console.log(
                "Project removed:",
                projectId
            );


            setProjects((prevProjects)=>
                prevProjects.filter(
                    project =>
                    project._id !== projectId
                )
            );

        }
    );


    return () => {

        socket.off("projectRemoved");

    };


}, []);


  
  const goToProject = (id) => {
    router.push(`/homepage/${id}`)
};

  const openAdd = () =>{
router.push("/addproject")
  }
  
  const showInvites = () =>{
    console.log("clicked");
router.push("/showinvites")
  }
  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="flex items-center justify-between px-10 py-6 border-b border-zinc-800">
        <h1 className="text-3xl font-bold text-red-500">Taskflow</h1>
         <button onClick={showInvites}className="bg-red-600 hover:bg-red-700 transition px-6 py-2 rounded-xl font-semibold">
          📧
        </button>

        <button onClick={handleLogout}className="bg-red-600 hover:bg-red-700 transition px-6 py-2 rounded-xl font-semibold">
          Logout
        </button>
      </nav>

      <main className="px-10 py-12">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-4xl font-bold">Your Projects</h2>

            <p className="text-zinc-400 mt-2">
              Manage and organize all your projects
            </p>
          </div>

          <button onClick={openAdd} className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold transition">
            + Create Project
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project._id}
              
            
              className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-red-500 transition cursor-pointer"
            >
              <div className="flex justify-between items-start">
                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <span className="bg-red-500/10 text-red-500 text-sm px-3 py-1 rounded-full">
                  Active
                </span>
              </div>

              <p className="text-zinc-400 mt-4">
                {project.description}
              </p>

              

              <div className="mt-8 flex justify-between items-center">
                <p className="text-xs text-zinc-500">
                  Created 2 days ago
                </p>

                <button onClick={() => goToProject(project._id)} className="text-red-500 hover:text-red-400">
                  Open →
                </button>
                <button onClick={() => handleDeleteProject(project._id)}className="text-red-500 hover:text-red-400">
                  delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default ProjectsPage;