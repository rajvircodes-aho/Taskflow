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


const authMiddleware = require("../middleware/auth.middleware");

router.post(
    "/send",
    authMiddleware,
    createInvitation
);
router.get(
    "/",
    authMiddleware,
    getInvitations
);

router.put(
    "/:invitationId/accept",
    authMiddleware,
    acceptInvitation
);

router.put(
    "/:invitationId/decline",
    authMiddleware,
    declineInvitation
);


router.get(
    "/sent",
    authMiddleware,
    getSentInvitations
);

router.delete(
    "/:invitationId/cancel",
    authMiddleware,
    cancelInvitation
);


router.get(
    "/project/:projectId/members",
    authMiddleware,
    getProjectMembers
);

router.delete(
    "/project/:projectId/member/:userId",
    authMiddleware,
    removeMember
);
router.delete(
    "/project/:projectId/leave",
    authMiddleware,
    leaveProject
);



module.exports = router;