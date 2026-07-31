
"use client";

import Link from "next/link";
import { useState } from "react";
import { useInvitation } from "@/app/hooks/useInvitation";
import { useRouter , useParams} from "next/navigation";

export default function SendInvite() {

 const [email, setEmail] = useState("")
 const {handleCreateInvitation} = useInvitation()
 const router = useRouter()
  const { projectId } = useParams();

 const handleSubmit = async  (e) =>{
e.preventDefault();
  await handleCreateInvitation({email,projectId})
    router.push(`/homepage/${projectId}`);
    
 }

  return (
    <main className="min-h-screen flex items-center justify-center bg-black px-4">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl">
        <h1 className="mb-2 text-center text-3xl font-bold text-white">
          Send Invite
        </h1>

        <p className="mb-8 text-center text-zinc-400">
          Invite a teammate to collaborate on your project.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-zinc-300"
            >
              Email
            </label>

            <input onChange={(e) => {setEmail(e.target.value) }}
              id="email"
              type="email"
              placeholder="john@example.com"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-white outline-none transition focus:border-red-500"
            />
          </div>

          <div className="text-sm text-zinc-400">
            Enter the email address of the person you want to invite.
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-red-600 py-3 font-semibold text-white transition hover:bg-red-700"
          >
            Send Invite
          </button>

          <div className="text-center">
            <Link
              href="/homepage"
              className="text-sm text-red-500 hover:text-red-400 transition"
            >
              ← Back to Project
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}

