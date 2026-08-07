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
    setInvitations
  } = useInvitation();



  useEffect(() => {

    fetchInvitations();

  }, []);
useEffect(() => {

    socket.on(
        "newInvitation",
        (invitation)=>{

            setInvitations(prev=>[
                ...prev,
                invitation
            ]);

        }
    );


},[]);


  const handleAccept = async (id) => {

    try {

      await handleAcceptInvitation(id);

      fetchInvitations();

    } catch(error) {

      console.log("Accept error:", error);

    }

  };



  const handleDecline = async (id) => {

    try {

      await handleDeclineInvitation(id);

      fetchInvitations();

    } catch(error) {

      console.log("Decline error:", error);

    }

  };



  if(loading){

    return (

      <main className="min-h-screen flex items-center justify-center bg-black">

        <p className="text-zinc-400">
          Loading invitations...
        </p>

      </main>

    );

  }



  return (

    <main className="min-h-screen flex items-center justify-center bg-black px-4">

      <div className="w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl">


        <div className="mb-8 text-center">

          <h1 className="text-3xl font-bold text-white">
            Invitations
          </h1>

          <p className="mt-2 text-zinc-400">
            Manage your project invitations.
          </p>

        </div>



        <div className="space-y-4">


          {
            invitations.length > 0 ? (

              invitations.map((invite)=>(


                <div
                  key={invite._id}
                  className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-800/50 p-5"
                >


                  <div>


                    <h2 className="text-lg font-semibold text-white">

                      {invite.project?.title || "Unknown Project"}

                    </h2>



                    <p className="text-sm text-zinc-400">

                      Invited by {invite.sender?.email || "Unknown User"}

                    </p>



                    <p className="mt-1 text-xs text-zinc-500">

                      {
                        new Date(invite.createdAt)
                        .toLocaleDateString()
                      }

                    </p>


                  </div>




                  <div className="flex gap-3">


                    <button

                      onClick={()=>handleAccept(invite._id)}

                      className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700"

                    >

                      Accept

                    </button>




                    <button

                      onClick={()=>handleDecline(invite._id)}

                      className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-semibold text-zinc-300 transition hover:bg-zinc-700"

                    >

                      Decline

                    </button>


                  </div>


                </div>


              ))


            ) : (


              <div className="py-10 text-center">

                <p className="text-zinc-500">
                  No invitations found.
                </p>

              </div>


            )


          }


        </div>


      </div>


    </main>

  );

}
