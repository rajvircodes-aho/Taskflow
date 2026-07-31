
"use client";
console.log("Invitations page loaded");
export default function Invitations() {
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

        
          <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-800/50 p-5">

            <div>
              <h2 className="text-lg font-semibold text-white">
                Website Project
              </h2>

              <p className="text-sm text-zinc-400">
                Invited by rajvir@example.com
              </p>

              <p className="mt-1 text-xs text-zinc-500">
                2 hours ago
              </p>
            </div>


            <div className="flex gap-3">

              <button
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Accept
              </button>

              <button
                className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-semibold text-zinc-300 transition hover:bg-zinc-700"
              >
                Decline
              </button>

            </div>

          </div>


          {/* Another Invitation */}
          <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-800/50 p-5">

            <div>
              <h2 className="text-lg font-semibold text-white">
                TaskFlow Development
              </h2>

              <p className="text-sm text-zinc-400">
                Invited by john@example.com
              </p>

              <p className="mt-1 text-xs text-zinc-500">
                Yesterday
              </p>
            </div>


            <div className="flex gap-3">

              <button
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Accept
              </button>

              <button
                className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-semibold text-zinc-300 transition hover:bg-zinc-700"
              >
                Decline
              </button>

            </div>

          </div>


         
      
          <div className="py-10 text-center">
            <p className="text-zinc-500">
              No invitations found.
            </p>
          </div>
          

        </div>

      </div>
    </main>
  );
}

