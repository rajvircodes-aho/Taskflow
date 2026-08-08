
"use client";

import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useInvitation } from "@/app/hooks/useInvitation";
import socket from "@/app/socket/socket";

export default function MembersPage() {
  const router = useRouter();
  const { projectId } = useParams();

  const {
    members,
    setMembers,
    fetchProjectMembers,
    handleRemoveMember,
  } = useInvitation();

  /* ================= FETCH MEMBERS ================= */

  useEffect(() => {
    if (projectId) {
      fetchProjectMembers(projectId);
    }
  }, [projectId]);

  /* ================= REALTIME MEMBERS ================= */

  useEffect(() => {
    socket.on("memberLeft", ({ userId }) => {
      console.log("Member left:", userId);

      setMembers((prevMembers) =>
        prevMembers.filter(
          (member) => member._id !== userId
        )
      );
    });

    socket.on("memberRemoved", ({ userId }) => {
      console.log(
        "Member removed:",
        userId
      );

      setMembers((prevMembers) =>
        prevMembers.filter(
          (member) => member._id !== userId
        )
      );
    });

    socket.on("memberAdded", () => {
      console.log("Member added");

      fetchProjectMembers(projectId);
    });

    return () => {
      socket.off("memberLeft");
      socket.off("memberRemoved");
      socket.off("memberAdded");
    };
  }, [projectId]);

  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-br from-gray-50 via-white to-purple-50 text-gray-900">

      {/* ================= NAVBAR ================= */}

      <nav className="flex items-center justify-between border-b border-gray-200 bg-white px-5 py-4 shadow-sm sm:px-8 sm:py-5">

        <h1 className="bg-gradient-to-r from-green-500 to-purple-600 bg-clip-text text-2xl font-extrabold tracking-wide text-transparent sm:text-3xl">
          Taskflow
        </h1>

        <button
          onClick={() => router.back()}
          className="rounded-xl border-2 border-purple-300 bg-white px-4 py-2 text-sm font-semibold text-purple-600 shadow-sm transition hover:bg-purple-50 sm:px-5"
        >
          ← Back
        </button>

      </nav>


      {/* ================= HEADER ================= */}

      <section className="px-5 pb-4 pt-7 sm:px-8 sm:pt-8">

        <div className="mx-auto max-w-7xl">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-green-400 to-purple-500 text-xl text-white shadow-md">
              👥
            </div>

            <div>

              <h2 className="text-2xl font-bold text-gray-800 sm:text-4xl">
                Project Members
              </h2>

              <p className="mt-1 text-sm font-medium text-gray-500 sm:text-base">
                Manage all members of this project.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= MEMBERS ================= */}

      <section className="px-5 py-5 sm:px-8 sm:py-8">

        <div className="mx-auto max-w-7xl">

          {members?.length === 0 ? (

            /* ================= EMPTY STATE ================= */

            <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm sm:p-10">

              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-2xl">
                👥
              </div>

              <h3 className="text-xl font-bold text-gray-800 sm:text-2xl">
                No Members Found
              </h3>

              <p className="mt-2 text-sm text-gray-500 sm:text-base">
                This project doesn't have any members yet.
              </p>

            </div>

          ) : (

            /* ================= MEMBER GRID ================= */

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

              {members?.map((member) => (

                <div
                  key={member._id}
                  className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-purple-300 hover:shadow-lg sm:p-6"
                >

                  {/* Member Header */}

                  <div className="flex items-center gap-4">

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-purple-500 text-xl font-bold text-white shadow-md">

                      {member.name
                        ? member.name
                            .charAt(0)
                            .toUpperCase()
                        : "U"}

                    </div>

                    <div className="min-w-0">

                      <h3 className="truncate text-lg font-bold text-gray-800">
                        {member.name}
                      </h3>

                      <p className="break-all text-sm text-gray-500">
                        {member.email}
                      </p>

                    </div>

                  </div>


                  {/* Member Info */}

                  <div className="mt-5 rounded-xl bg-gray-50 p-4">

                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                      Member
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-700">
                      Project Collaborator
                    </p>

                  </div>


                  {/* Remove */}

                  <button
                    onClick={() =>
                      handleRemoveMember(
                        projectId,
                        member._id
                      )
                    }
                    className="mt-5 w-full rounded-xl bg-gradient-to-r from-green-400 to-purple-500 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:from-green-500 hover:to-purple-600 hover:shadow-lg"
                  >
                    Remove Member
                  </button>

                </div>

              ))}

            </div>

          )}

        </div>

      </section>

    </main>
  );
}

