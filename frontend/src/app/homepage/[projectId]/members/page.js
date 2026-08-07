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
        handleRemoveMember
    } = useInvitation();

    useEffect(() => {

        if (projectId) {
            fetchProjectMembers(projectId);
        }

    }, [projectId]);

    useEffect(() => {

    socket.on(
        "memberLeft",
        ({ userId }) => {

            console.log(
                "Member left:",
                userId
            );


            setMembers((prevMembers) =>
                prevMembers.filter(
                    member => member._id !== userId
                )
            );

        }
    );


    socket.on(
        "memberRemoved",
        ({ userId }) => {

            console.log(
                "Member removed:",
                userId
            );


            setMembers((prevMembers) =>
                prevMembers.filter(
                    member => member._id !== userId
                )
            );

        }
    );


    socket.on(
        "memberAdded",
        () => {

            console.log(
                "Member added"
            );


            fetchProjectMembers(projectId);

        }
    );


    return () => {

        socket.off("memberLeft");
        socket.off("memberRemoved");
        socket.off("memberAdded");

    };


}, [projectId]);

    return (

        <main className="min-h-screen bg-black text-white">

       

            <nav className="flex items-center justify-between px-8 py-5 border-b border-zinc-800">

                <h1 className="text-3xl font-bold tracking-wide text-red-600">
                    Taskflow
                </h1>

                <button
                    onClick={() => router.back()}
                    className="px-5 py-2 rounded-lg border border-red-600 text-red-500 hover:bg-red-600 hover:text-white transition font-medium"
                >
                    Back
                </button>

            </nav>

        

            <section className="px-8 pt-8">

                <h2 className="text-4xl font-bold">
                    Project Members
                </h2>

                <p className="text-zinc-400 mt-2">
                    Manage all members of this project.
                </p>

            </section>

        

            <section className="px-8 py-8">

                {
                    members?.length === 0 ? (

                        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center">

                            <h3 className="text-xl font-semibold">
                                No Members Found
                            </h3>

                            <p className="text-zinc-500 mt-2">
                                This project doesn't have any members yet.
                            </p>

                        </div>

                    ) : (

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                            {
                                members?.map(member => (

                                    <div
                                        key={member._id}
                                        className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-red-600 transition"
                                    >

                                        <div className="flex items-center justify-between">

                                            <div>

                                                <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center text-xl font-bold">

                                                    {
                                                        member.name
                                                            ? member.name.charAt(0).toUpperCase()
                                                            : "U"
                                                    }

                                                </div>

                                            </div>

                                        </div>

                                        <div className="mt-5">

                                            <h3 className="text-xl font-semibold">

                                                {member.name}

                                            </h3>

                                            <p className="text-zinc-400 mt-1 break-all">

                                                {member.email}

                                            </p>

                                        </div>

                                        <button
                                            onClick={() =>
                                                handleRemoveMember(
                                                    projectId,
                                                    member._id
                                                )
                                            }
                                            className="w-full mt-6 bg-red-600 hover:bg-red-700 transition rounded-xl py-3 font-semibold"
                                        >
                                            Remove Member
                                        </button>

                                    </div>

                                ))
                            }

                        </div>

                    )
                }

            </section>

        </main>

    );

}