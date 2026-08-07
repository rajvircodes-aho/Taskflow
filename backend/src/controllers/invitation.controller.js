const Invitation = require ("../models/invitation.model")
const User = require("../models/user.model");
const Project = require("../models/project.model");
const { getIO } = require("../socket/socket");


const createInvitation = async (req, res) => {
   
    try {

        const { email, projectId } = req.body;

        if (!email || !projectId) {
            return res.status(400).json({
                message: "Email and projectId are required"
            });
        }


        const project = await Project.findById(projectId);


        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        const isOwner = 
            project.owner.toString() === req.user._id.toString();


        if (!isOwner) {

            return res.status(403).json({
                message: "Only project owner can send invitations"
            });

        }


        const invitedUser = await User.findOne({
            email: email
        });


        if (!invitedUser) {

            return res.status(404).json({
                message: "User not found"
            });

        }


        if (
            invitedUser._id.toString() === req.user._id.toString()
        ) {

            return res.status(400).json({
                message: "You cannot invite yourself"
            });

        }



        const alreadyMember = project.members.some(
            member =>
                member.toString() === invitedUser._id.toString()
        );


        if (alreadyMember) {

            return res.status(400).json({
                message: "User is already a project member"
            });

        }


        const existingInvitation = await Invitation.findOne({

            project: projectId,

            receiver: invitedUser._id,

            status: "pending"

        });


        if (existingInvitation) {

            return res.status(400).json({
                message: "Invitation already sent"
            });

        }




        const invitation = await Invitation.create({

            project: project._id,

            sender: req.user._id,

            receiver: invitedUser._id,

            status: "pending"

        });


      const io = getIO();

io.to(invitedUser._id.toString()).emit(
    "newInvitation",
    invitation
);

        return res.status(201).json({

            message: "Invitation sent successfully",

            invitation

        });



    } catch (error) {


        

        return res.status(500).json({

            message: "Internal server error",

            error: error.message

        });

    }

};

const getInvitations = async (req, res) => {

    try {
  console.log("CURRENT USER:", req.user._id);
        const invitations = await Invitation.find({

            receiver: req.user._id,

            status:"pending"

        })
        
        .populate("project", "title description")
        .populate("sender", "name email");
  console.log("FOUND INVITES:", invitations);
        return res.status(200).json({

            message:"Invitations fetched successfully",

            invitations

        });

    } catch(error){

        return res.status(500).json({

            message:"Internal server error",

            error:error.message

        });


    }

};

const acceptInvitation = async (req, res) => {

    try {

        const { invitationId } = req.params;



    

        const invitation = await Invitation.findById(invitationId);



        if (!invitation) {

            return res.status(404).json({
                message:"Invitation not found"
            });

        }



    

        if (
            invitation.receiver.toString() !== req.user._id.toString()
        ) {

            return res.status(403).json({
                message:"You cannot accept this invitation"
            });

        }



   

        if (invitation.status !== "pending") {

            return res.status(400).json({
                message:"Invitation already responded"
            });

        }





        const project = await Project.findById(
            invitation.project
        );



        if (!project) {

            return res.status(404).json({
                message:"Project not found"
            });

        }



  

        const alreadyMember = project.members.some(
            member =>
            member.toString() === req.user._id.toString()
        );



        if (alreadyMember) {

            return res.status(400).json({
                message:"You are already a member"
            });

        }



  

        project.members.push(req.user._id);



        await project.save();



    

        invitation.status = "accepted";


        await invitation.save();

const io = getIO();

io.to(invitation.project.toString()).emit(
    "memberAdded",
    {
        userId: req.user._id,
        projectId: invitation.project
    }
);

      

        return res.status(200).json({

            message:"Invitation accepted successfully",

            project

        });



    } catch(error) {


        console.log("Accept Invitation Error:", error);


        return res.status(500).json({

            message:"Internal server error",

            error:error.message

        });

    }

};

const declineInvitation = async (req, res) => {

    try {

        const { invitationId } = req.params;





        const invitation = await Invitation.findById(invitationId);



        if (!invitation) {

            return res.status(404).json({
                message: "Invitation not found"
            });

        }


        if (
            invitation.receiver.toString() !== req.user._id.toString()
        ) {

            return res.status(403).json({
                message: "You cannot decline this invitation"
            });

        }



    

        if (invitation.status !== "pending") {

            return res.status(400).json({
                message: "Invitation already responded"
            });

        }



    

        invitation.status = "rejected";


        await invitation.save();


const io = getIO();

io.to(invitation.sender.toString()).emit(
    "invitationDeclined",
    invitation
);


        return res.status(200).json({

            message: "Invitation declined successfully",

            invitation

        });



    } catch(error) {


        console.log("Decline Invitation Error:", error);


        return res.status(500).json({

            message:"Internal server error",

            error:error.message

        });

    }

};

const getProjectMembers = async (req, res) => {

    try {

        const { projectId } = req.params;


        const project = await Project.findById(projectId)
            .populate("owner", "name email")
            .populate("members", "name email");



        if (!project) {

            return res.status(404).json({
                message:"Project not found"
            });

        }

        const isMember = project.members.some(
            member =>
            member._id.toString() === req.user._id.toString()
        );


        const isOwner =
        project.owner._id.toString() === req.user._id.toString();



        if (!isMember && !isOwner) {

            return res.status(403).json({
                message:"You don't have access to this project"
            });

        }



        return res.status(200).json({

            message:"Members fetched successfully",

            owner: project.owner,

            members: project.members

        });



    } catch(error){
 console.error(error);
        return res.status(500).json({
            message: error.message
        });

    }

};

const removeMember = async(req,res)=>{

    try{

        const {projectId,userId}=req.params;



        const project = await Project.findById(projectId);



        if(!project){

            return res.status(404).json({
                message:"Project not found"
            });

        }




        if(
            project.owner.toString() !== req.user._id.toString()
        ){

            return res.status(403).json({
                message:"Only owner can remove members"
            });

        }



        if(userId === project.owner.toString()){

            return res.status(400).json({
                message:"Owner cannot be removed"
            });

        }



        project.members =
        project.members.filter(
            member =>
            member.toString() !== userId
        );



        await project.save();

const io = getIO();

io.to(projectId).emit(
    "memberRemoved",
    {
        userId,
        projectId
    }
);

io.to(userId.toString()).emit(
    "projectRemoved",
    {
        projectId
    }
);

        return res.status(200).json({

            message:"Member removed successfully",

            project

        });



    }catch(error){

        return res.status(500).json({
            message:error.message
        });

    }

};

const leaveProject = async(req,res)=>{

    try{


        const {projectId}=req.params;



        const project = await Project.findById(projectId);



        if(!project){

            return res.status(404).json({
                message:"Project not found"
            });

        }



        if(
            project.owner.toString() === req.user._id.toString()
        ){

            return res.status(400).json({
                message:"Owner cannot leave project"
            });

        }



        project.members =
        project.members.filter(
            member =>
            member.toString() !== req.user._id.toString()
        );



        await project.save();


const io = getIO();

io.to(projectId).emit(
    "memberLeft",
    {
        userId: req.user._id,
        projectId
    }
);
        return res.status(200).json({

            message:"You left the project"

        });



    }catch(error){

        return res.status(500).json({
            message:error.message
        });

    }

};

const getSentInvitations = async(req,res)=>{

    try{


        const invitations = await Invitation.find({

            sender:req.user._id,
            status: "pending"
        })
        .populate("receiver","name email")
        .populate("project","title");



        return res.status(200).json({

            message:"Sent invitations fetched",

            invitations

        });



    }catch(error){

        return res.status(500).json({
            message:error.message
        });

    }

};


const cancelInvitation = async(req,res)=>{

    try{


        const {invitationId}=req.params;



        const invitation =
        await Invitation.findById(invitationId);



        if(!invitation){

            return res.status(404).json({
                message:"Invitation not found"
            });

        }




        if(
            invitation.sender.toString()
            !==
            req.user._id.toString()
        ){

            return res.status(403).json({

                message:"You cannot cancel this invitation"

            });

        }



        if(invitation.status !== "pending"){

            return res.status(400).json({

                message:"Only pending invitations can be cancelled"

            });

        }



        await Invitation.findByIdAndDelete(invitationId);



        return res.status(200).json({

            message:"Invitation cancelled"

        });



    }catch(error){

        return res.status(500).json({
            message:error.message
        });

    }

};





module.exports = {

    createInvitation,

    getInvitations,

    acceptInvitation,

    declineInvitation,

    getProjectMembers,

    removeMember,

    leaveProject,

    getSentInvitations,

    cancelInvitation

};

