const express = require("express");

const router = express.Router();


const {
    createInvitation,
    getInvitations,
    acceptInvitation,
    declineInvitation,
    getProjectMembers,
    removeMember,
    leaveProject,
    getSentInvitations,
    cancelInvitation
} = require("../controllers/invitation.controller");


const { authUser } = require("../middlewares/auth.middleware");

router.post(
    "/send",
   authUser,
    createInvitation
);
router.get(
    "/",
    authUser,
    getInvitations
);

router.put(
    "/:invitationId/accept",
    authUser,
    acceptInvitation
);

router.put(
    "/:invitationId/decline",
    authUser,
    declineInvitation
);


router.get(
    "/sent",
    authUser,
    getSentInvitations
);

router.delete(
    "/:invitationId/cancel",
    authUser,
    cancelInvitation
);


router.get(
    "/project/:projectId/members",
    authUser,
    getProjectMembers
);

router.delete(
    "/project/:projectId/member/:userId",
    authUser,
    removeMember
);
router.delete(
    "/project/:projectId/leave",
    authUser,
    leaveProject
);



module.exports = router;