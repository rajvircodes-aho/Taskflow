
"use client";

import { useEffect } from "react";
import { useInvitation } from "../hooks/useInvitation";
import socket from "../socket/socket";

export default function Invitations() {
  const {
    invitations,
    fetchInvitations,
    handleAcceptInvitation,
    handleDeclineInvitation,
    loading,
    setInvitations,
  } = useInvitation();



  useEffect(() => {
    fetchInvitations();
  }, []);

  useEffect(() => {
    const handleNewInvitation = (invitation) => {
      setInvitations((prev) => [
        ...prev,
        invitation,
      ]);
    };

    socket.on(
      "newInvitation",
      handleNewInvitation
    );

    return () => {
      socket.off(
        "newInvitation",
        handleNewInvitation
      );
    };
  }, [setInvitations]);



  const handleAccept = async (id) => {
    try {
      await handleAcceptInvitation(id);
      fetchInvitations();
    } catch (error) {
      console.log(
        "Accept error:",
        error
      );
    }
  };



  const handleDecline = async (id) => {
    try {
      await handleDeclineInvitation(id);
      fetchInvitations();
    } catch (error) {
      console.log(
        "Decline error:",
        error
      );
    }
  };


  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 via-white to-purple-50">

        <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-6 py-4 shadow-lg">

          <div className="h-5 w-5 animate-spin rounded-full border-2 border-gray-200 border-t-purple-500" />

          <p className="font-medium text-gray-500">
            Loading invitations...
          </p>

        </div>

      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-br from-gray-50 via-white to-purple-50 px-4 py-6 sm:px-6 sm:py-10">

      <div className="mx-auto w-full max-w-3xl">

   

        <div className="mb-6 text-center sm:mb-8">

          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-400 to-purple-500 text-xl text-white shadow-md">
            ✉
          </div>

          <h1 className="bg-gradient-to-r from-green-500 to-purple-600 bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl">
            Invitations
          </h1>

          <p className="mt-2 text-sm font-medium text-gray-500 sm:text-base">
            Manage your project invitations.
          </p>

        </div>



        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-lg sm:p-6">

          <div className="space-y-4">

            {invitations.length > 0 ? (

              invitations.map((invite) => (

                <div
                  key={invite._id}
                  className="rounded-2xl border border-gray-200 bg-gray-50 p-4 transition-all hover:border-purple-300 hover:bg-white hover:shadow-md sm:p-5"
                >


                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div className="min-w-0">

           

                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-green-400 to-purple-500 text-white shadow-sm">
                          📁
                        </div>

                        <h2 className="truncate text-lg font-bold text-gray-800 sm:text-xl">
                          {invite.project?.title ||
                            "Unknown Project"}
                        </h2>

                      </div>


            

                      <p className="mt-3 break-all text-sm text-gray-500">
                        Invited by{" "}
                        <span className="font-semibold text-gray-700">
                          {invite.sender?.email ||
                            "Unknown User"}
                        </span>
                      </p>


        

                      <p className="mt-1 text-xs text-gray-400">
                        {new Date(
                          invite.createdAt
                        ).toLocaleDateString()}
                      </p>

                    </div>


       

                    <div className="flex w-full gap-3 sm:w-auto">

                      <button
                        onClick={() =>
                          handleAccept(
                            invite._id
                          )
                        }
                        className="flex-1 rounded-xl bg-gradient-to-r from-green-400 to-green-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:from-green-500 hover:to-green-600 hover:shadow-md sm:flex-none"
                      >
                        Accept
                      </button>

                      <button
                        onClick={() =>
                          handleDecline(
                            invite._id
                          )
                        }
                        className="flex-1 rounded-xl border-2 border-purple-300 bg-white px-4 py-2.5 text-sm font-semibold text-purple-600 transition-all hover:bg-purple-50 sm:flex-none"
                      >
                        Decline
                      </button>

                    </div>

                  </div>

                </div>

              ))

            ) : (

       

              <div className="py-12 text-center">

                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-2xl">
                  ✉
                </div>

                <h2 className="text-xl font-bold text-gray-800">
                  No Invitations
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  You don't have any project invitations right now.
                </p>

              </div>

            )}

          </div>

        </div>

      </div>

    </main>
  );
}

