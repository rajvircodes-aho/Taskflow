
"use client";

import { useState } from "react";
import { useInvitation } from "@/app/hooks/useInvitation";
import { useRouter, useParams } from "next/navigation";

export default function SendInvite() {
  const [email, setEmail] = useState("");

  const { handleCreateInvitation } = useInvitation();

  const router = useRouter();
  const { projectId } = useParams();

  const handleSubmit = async (e) => {
    e.preventDefault();

    await handleCreateInvitation({
      email,
      projectId,
    });

    router.push(`/homepage/${projectId}`);
  };

  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-purple-50 px-4 py-4 sm:px-6">

      <div className="w-full max-w-lg">

        {/* Back */}

        <button
          type="button"
          onClick={() => router.back()}
          className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-purple-600"
        >
          <span className="text-lg">←</span>
          Back
        </button>


        {/* Card */}

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-lg sm:p-7">

          {/* Header */}

          <div className="mb-6 text-center">

            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-400 to-purple-500 text-xl text-white shadow-md">
              ✉
            </div>

            <h1 className="bg-gradient-to-r from-green-500 to-purple-600 bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl">
              Send Invite
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Invite a teammate to collaborate on your project.
            </p>

          </div>


          {/* Form */}

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* Email */}

            <div>

              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-semibold text-gray-700"
              >
                Email
              </label>

              <input
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                value={email}
                id="email"
                type="email"
                placeholder="john@example.com"
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:bg-white focus:ring-2 focus:ring-purple-100 sm:text-base"
              />

            </div>


            {/* Information */}

            <div className="rounded-xl bg-purple-50 px-4 py-3 text-sm text-purple-700">
              Enter the email address of the person you want to invite.
            </div>


            {/* Send */}

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-green-400 to-purple-500 py-3 font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:from-green-500 hover:to-purple-600 hover:shadow-lg"
            >
              Send Invite
            </button>


            {/* Back */}

            <div className="text-center">

              <button
                type="button"
                onClick={() => router.back()}
                className="text-sm font-semibold text-purple-600 transition hover:text-purple-500"
              >
                ← Back to Project
              </button>

            </div>

          </form>

        </div>

      </div>

    </main>
  );
}



