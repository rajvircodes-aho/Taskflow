"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useInvitation } from "@/app/hooks/useInvitation";

export default function SentInvitationsPage() {

    const router = useRouter();

    const {
        sentInvitations,
        fetchSentInvitations,
        handleCancelInvitation
    } = useInvitation();

    useEffect(() => {
        fetchSentInvitations();
    }, []);

    return (

        <main className="min-h-screen bg-black text-white">

          

            <nav className="flex items-center justify-between px-8 py-5 border-b border-zinc-800">

                <h1 className="text-3xl font-bold tracking-wide text-red-600">
                    Taskflow
                </h1>

                <button
                    onClick={() => router.back()}
                    className="px-5 py-2 rounded-lg border border-red-600 text-red-500 hover:bg-red-600 hover:text-white transition"
                >
                    Back
                </button>

            </nav>

          

            <section className="px-8 pt-8">

                <h2 className="text-4xl font-bold">
                    Sent Invitations
                </h2>

                <p className="text-zinc-400 mt-2">
                    Manage all invitations you've sent.
                </p>

            </section>

           

            <section className="px-8 py-8">

                {sentInvitations?.length === 0 ? (

                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-10 text-center">

                        <h3 className="text-2xl font-semibold">
                            No Sent Invitations
                        </h3>

                        <p className="text-zinc-500 mt-3">
                            You haven't sent any invitations yet.
                        </p>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                        {sentInvitations.map(invitation => (

                            <div
                                key={invitation._id}
                                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-red-600 transition"
                            >

                                <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center text-xl font-bold">
                                    {invitation.email?.charAt(0).toUpperCase()}
                                </div>

                                <div className="mt-5">

                                    <h3 className="text-xl font-semibold">
                                        {invitation.email}
                                    </h3>

                                    <p className="text-zinc-400 mt-2">
                                        Project:
                                    </p>

                                    <p className="font-medium">
                                        {invitation.project?.title || "Unknown Project"}
                                    </p>

                                    <p className="text-zinc-500 mt-4 text-sm">
                                        Status: {invitation.status}
                                    </p>

                                </div>

                                <button
                                    onClick={() =>
                                        handleCancelInvitation(invitation._id)
                                    }
                                    className="w-full mt-6 bg-red-600 hover:bg-red-700 rounded-xl py-3 font-semibold transition"
                                >
                                    Cancel Invitation
                                </button>

                            </div>

                        ))}

                    </div>

                )}

            </section>

        </main>

    );

}