const invitation = require ("../models/invitation.model")
const userModel = require ("../models/user.model")
const projectModel = require("../controllers/project.controller")



async function createInvitation (res,req){
try {
    const user = await userModel.findOne({email})
    const {email} = req.body,
    if (email ==! user) {
        res.status(400).json({
             message : "user not found"
        })
    } else {
        const project = await getProject(projectId)
        if (!project) {
            res.status(400).json({
             message : "project not found"
        })
        } else {
             
        }

    }
    
} catch (error) {
    
}
}