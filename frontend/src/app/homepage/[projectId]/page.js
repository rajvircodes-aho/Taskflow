
"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useRouter, useParams } from "next/navigation";
import { useTask } from "../../hooks/useTask";
import { DndContext } from "@dnd-kit/core";
import Column from "@/app/components/column";
import { arrayMove } from "@dnd-kit/sortable";
import { reorderTasks } from "@/app/components/services/auth.api";
import { useInvitation } from "@/app/hooks/useInvitation";
import socket from "@/app/socket/socket";

import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import TaskCard from "@/app/components/TaskCard";

const Page = () => {
  const { handleLogout } = useAuth();
  const router = useRouter();
  const { handleLeaveProject } = useInvitation();
  const { projectId } = useParams();

  const [menuOpen, setMenuOpen] = useState(false);

  const openInvite = () => {
    router.push(`/homepage/${projectId}/sendInvite`);
  };

  const leaveProject = async () => {
    await handleLeaveProject(projectId);
    router.push("/projects");
  };



  useEffect(() => {
    if (projectId) {
      socket.emit("joinProject", projectId);
    }

    return () => {
      socket.emit("leaveProject", projectId);
    };
  }, [projectId]);



  useEffect(() => {
    socket.on("taskCreated", (newTask) => {
      console.log("Realtime task received:", newTask);

      setTasks((prevTasks) => [
        ...prevTasks,
        newTask,
      ]);
    });

    socket.on("taskUpdated", (updatedTask) => {
      console.log(
        "Realtime task updated:",
        updatedTask
      );

      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === updatedTask._id
            ? updatedTask
            : task
        )
      );
    });

    socket.on("taskDeleted", (taskId) => {
      console.log(
        "Realtime task deleted:",
        taskId
      );

      setTasks((prevTasks) =>
        prevTasks.filter(
          (task) => task._id !== taskId
        )
      );
    });

    return () => {
      socket.off("taskCreated");
      socket.off("taskUpdated");
      socket.off("taskDeleted");
    };
  }, []);



  const {
    tasks,
    loading,
    handleDeleteTask,
    fetchTasks,
    setTasks,
    handleTaskChange,
    handleUpdateTask,
  } = useTask(projectId);


  function handleDragEnd(event) {
    const { active, over } = event;

    if (!over) return;

    const taskId = active.id;

    const overTask = tasks.find(
      (task) => task._id === over.id
    );

    const currentTask = tasks.find(
      (task) => task._id === taskId
    );

    if (!currentTask) return;

    const newStatus = overTask
      ? overTask.status
      : over.id;


    if (currentTask.status === newStatus) {
      const oldIndex = tasks.findIndex(
        (task) => task._id === taskId
      );

      const newIndex = tasks.findIndex(
        (task) => task._id === over.id
      );

      if (oldIndex !== newIndex) {
        const updatedTasks = arrayMove(
          tasks,
          oldIndex,
          newIndex
        );

        const tasksWithPosition =
          updatedTasks.map((task, index) => ({
            ...task,
            position: index,
          }));

        setTasks(tasksWithPosition);

        console.log(
          tasksWithPosition.map((task) => ({
            id: task._id,
            position: task.position,
          }))
        );

        reorderTasks(
          tasksWithPosition.map((task) => ({
            id: task._id,
            position: task.position,
          }))
        );
      }

      return;
    }


    setTasks((prev) =>
      prev.map((task) =>
        task._id === taskId
          ? {
              ...task,
              status: newStatus,
            }
          : task
      )
    );

    handleTaskChange(taskId, newStatus);
  }


  useEffect(() => {
    if (projectId) {
      fetchTasks();
    }
  }, [projectId]);



  const showInvitation = () => {
    router.push(
      `/homepage/${projectId}/sentInvitations`
    );
  };

  const addTask = () => {
    router.push(
      `/homepage/${projectId}/addtask`
    );
  };

  const backToProjects = () => {
    router.push("/projects");
  };


  const todoTasks = tasks.filter(
    (task) => task.status === "todo"
  );

  const pendingTasks = tasks.filter(
    (task) => task.status === "pending"
  );

  const doneTasks = tasks.filter(
    (task) => task.status === "done"
  );



  const gradientBtn =
    "px-4 md:px-6 py-2 rounded-xl bg-gradient-to-r from-green-400 to-purple-500 hover:from-green-500 hover:to-purple-600 text-white font-semibold transition-all shadow-md transform hover:-translate-y-0.5 text-sm md:text-base";

  const outlineBtn =
    "px-4 md:px-6 py-2 rounded-xl border-2 border-purple-400 text-purple-600 hover:bg-purple-50 transition-all font-semibold shadow-sm text-sm md:text-base";

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">

  

      <nav className="relative flex items-center justify-between border-b border-gray-200 bg-white px-6 py-5 shadow-sm lg:px-8">

   

        <h1 className="text-3xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-purple-600 lg:text-4xl">
          Taskflow
        </h1>




        <div className="hidden items-center gap-3 lg:flex">

          <button
            onClick={showInvitation}
            className={gradientBtn}
          >
            💌
          </button>

          <button
            onClick={addTask}
            className={gradientBtn}
          >
            Add Task
          </button>

          <button
            onClick={backToProjects}
            className={outlineBtn}
          >
            Projects
          </button>

          <button
            onClick={openInvite}
            className={gradientBtn}
          >
            Invite
          </button>

          <button
            onClick={leaveProject}
            className={gradientBtn}
          >
            Leave
          </button>

          <button
            onClick={() =>
              router.push(
                `/homepage/${projectId}/members`
              )
            }
            className={gradientBtn}
          >
            Members
          </button>

          <button
            onClick={handleLogout}
            className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-600 shadow-sm transition-all hover:border-red-500 hover:text-red-500 md:px-6 md:text-base"
          >
            Logout
          </button>

        </div>


       

        <button
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 shadow-sm transition hover:border-purple-300 hover:text-purple-600 lg:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <span className="text-2xl leading-none">
              ✕
            </span>
          ) : (
            <span className="text-2xl leading-none">
              ☰
            </span>
          )}
        </button>




        {menuOpen && (
          <div className="absolute left-4 right-4 top-full z-50 mt-2 rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl lg:hidden">

            <div className="flex flex-col gap-3">

              <button
                onClick={() => {
                  showInvitation();
                  setMenuOpen(false);
                }}
                className={`${gradientBtn} w-full`}
              >
                💌 Invitations
              </button>

              <button
                onClick={() => {
                  addTask();
                  setMenuOpen(false);
                }}
                className={`${gradientBtn} w-full`}
              >
                + Add Task
              </button>

              <button
                onClick={() => {
                  backToProjects();
                  setMenuOpen(false);
                }}
                className={`${outlineBtn} w-full`}
              >
                Projects
              </button>

              <button
                onClick={() => {
                  openInvite();
                  setMenuOpen(false);
                }}
                className={`${gradientBtn} w-full`}
              >
                Invite
              </button>

              <button
                onClick={() => {
                  leaveProject();
                  setMenuOpen(false);
                }}
                className={`${gradientBtn} w-full`}
              >
                Leave
              </button>

              <button
                onClick={() => {
                  router.push(
                    `/homepage/${projectId}/members`
                  );
                  setMenuOpen(false);
                }}
                className={`${gradientBtn} w-full`}
              >
                Members
              </button>

              <button
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-600 shadow-sm transition hover:border-red-500 hover:text-red-500"
              >
                Logout
              </button>

            </div>
          </div>
        )}

      </nav>



      <div className="px-6 pb-4 pt-8 text-center lg:px-8 lg:text-left">

        <h2 className="mb-2 text-3xl font-bold text-gray-800">
          Project Board
        </h2>

        <p className="font-medium text-gray-500">
          Organize your tasks efficiently.
        </p>

      </div>



      {loading && (
        <div className="mt-10 flex justify-center">

          <div className="flex items-center gap-3 rounded-xl bg-white px-5 py-3 shadow-sm">

            <div className="h-5 w-5 animate-spin rounded-full border-2 border-gray-200 border-t-purple-500" />

            <p className="font-medium text-purple-500">
              Loading tasks...
            </p>

          </div>

        </div>
      )}



      <DndContext onDragEnd={handleDragEnd}>

        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2 lg:grid-cols-3 lg:p-8">



          <div className="flex h-full min-w-0 flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className="mb-5 flex items-center justify-between border-b border-gray-100 pb-2">

              <h2 className="text-xl font-bold text-gray-700">
                Todo
              </h2>

              <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-bold text-gray-600 shadow-sm">
                {todoTasks.length}
              </span>

            </div>

            <Column
              id="todo"
              title="Todo"
            >
              <SortableContext
                items={todoTasks.map(
                  (task) => task._id
                )}
                strategy={
                  verticalListSortingStrategy
                }
              >

                {todoTasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    handleDeleteTask={
                      handleDeleteTask
                    }
                    handleUpdateTask={
                      handleUpdateTask
                    }
                  />
                ))}

              </SortableContext>
            </Column>

          </div>


   

          <div className="flex h-full min-w-0 flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className="mb-5 flex items-center justify-between border-b border-gray-100 pb-2">

              <h2 className="text-xl font-bold text-purple-600">
                Pending
              </h2>

              <span className="rounded-full bg-purple-100 px-3 py-1 text-sm font-bold text-purple-700 shadow-sm">
                {pendingTasks.length}
              </span>

            </div>

            <Column
              id="pending"
              title="Pending"
            >

              <SortableContext
                items={pendingTasks.map(
                  (task) => task._id
                )}
                strategy={
                  verticalListSortingStrategy
                }
              >

                {pendingTasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    handleDeleteTask={
                      handleDeleteTask
                    }
                    handleUpdateTask={
                      handleUpdateTask
                    }
                  />
                ))}

              </SortableContext>

            </Column>

          </div>


          <div className="flex h-full min-w-0 flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className="mb-5 flex items-center justify-between border-b border-gray-100 pb-2">

              <h2 className="text-xl font-bold text-green-500">
                Done
              </h2>

              <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-700 shadow-sm">
                {doneTasks.length}
              </span>

            </div>

            <Column
              id="done"
              title="Done"
            >

              <SortableContext
                items={doneTasks.map(
                  (task) => task._id
                )}
                strategy={
                  verticalListSortingStrategy
                }
              >

                {doneTasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    handleDeleteTask={
                      handleDeleteTask
                    }
                    handleUpdateTask={
                      handleUpdateTask
                    }
                  />
                ))}

              </SortableContext>

            </Column>

          </div>

        </div>

      </DndContext>

    </div>
  );
};

export default Page;

