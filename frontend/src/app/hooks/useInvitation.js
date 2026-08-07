"use client";

import {
    createInvitation,
    getInvitations,
    getSentInvitations,
    acceptInvitation,
    declineInvitation,
    cancelInvitation,
    getProjectMembers,
    removeMember,
    leaveProject
} from "../components/services/auth.api";

import { useState, useEffect } from "react";

export const useInvitation = (user) => {

    const [invitations, setInvitations] = useState([]);
    const [sentInvitations, setSentInvitations] = useState([]);
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchInvitations = async () => {
        setLoading(true);

        try {
            const data = await getInvitations();
            console.log("FRONTEND INVITES:", data);
            setInvitations(data.invitations);
        } catch (err) {
            console.log(err);
            return [];
        } finally {
            setLoading(false);
        }
    };

    const fetchSentInvitations = async () => {
        try {
            const data = await getSentInvitations();
            setSentInvitations(data.invitations);
        } catch (err) {
            console.log(err);
        }
    };

    const handleCreateInvitation = async (projectId, email) => {
        try {
            const data = await createInvitation(projectId, email);

            setSentInvitations(prev => [
                ...prev,
                data
            ]);

            return data;
        } catch (err) {
            console.log(err);
        }
    };

    const handleAcceptInvitation = async (invitationId) => {
        try {
            await acceptInvitation(invitationId);

            setInvitations(prev =>
                prev.filter(invitation => invitation._id !== invitationId)
            );
        } catch (err) {
            console.log(err);
        }
    };

    const handleDeclineInvitation = async (invitationId) => {
        try {
            await declineInvitation(invitationId);

            setInvitations(prev =>
                prev.filter(invitation => invitation._id !== invitationId)
            );
        } catch (err) {
            console.log(err);
        }
    };

    const handleCancelInvitation = async (invitationId) => {
        try {
            await cancelInvitation(invitationId);

            setSentInvitations(prev =>
                prev.filter(invitation => invitation._id !== invitationId)
            );
        } catch (err) {
            console.log(err);
        }
    };

    const fetchProjectMembers = async (projectId) => {
        try {
            const data = await getProjectMembers(projectId);
            setMembers(data.members);
        } catch (err) {
            console.log(err);
        }
    };

    const handleRemoveMember = async (projectId, userId) => {
        try {
            await removeMember(projectId, userId);

            setMembers(prev =>
                prev.filter(member => member._id !== userId)
            );
        } catch (err) {
            console.log(err);
        }
    };

    const handleLeaveProject = async (projectId) => {
        try {
            await leaveProject(projectId);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        if (user) {
            fetchInvitations();
            fetchSentInvitations();
        } else {
            setInvitations([]);
            setSentInvitations([]);
            setMembers([]);
        }
    }, [user]);

    return {
        loading,
        invitations,
        sentInvitations,
        members,
        fetchInvitations,
        fetchSentInvitations,
        fetchProjectMembers,
        handleCreateInvitation,
        handleAcceptInvitation,
        handleDeclineInvitation,
        handleCancelInvitation,
        handleRemoveMember,
        handleLeaveProject,
        setInvitations,
        setMembers
    };
};