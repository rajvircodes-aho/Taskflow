const Project = require("../models/project.model");
const { getIO } = require("../socket/socket");

async function createProject(req, res) {
  try {
    const { title, description } = req.body;

    const project = await Project.create({
      title,
      description,
      owner: req.user.id,
      members:[
        req.user._id
    ]
    });
const io = getIO();
    io.to(req.user.id.toString()).emit( "projectCreated", project );

    res.status(201).json(project);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
}
async function getProjects(req, res) {

    try {

        console.log("Logged in user:", req.user.id);
console.log("CURRENT USER:", req.user.email);
console.log("CURRENT ID:", req.user._id);

        const projects = await Project.find({
            $or:[
                {
                    owner:req.user.id
                },
                {
                    members:req.user.id
                }
            ]
        });


        res.json(projects);


    } catch(error){

        res.status(500).json({
            message:error.message
        });

    }
}
async function getProject(req,res){

    try{

        const project = await Project.findOne({

            _id:req.params.id,

            $or:[
                {
                    owner:req.user.id
                },
                {
                    members:req.user.id
                }
            ]

        });


        if(!project){

            return res.status(404).json({
                message:"Project not found"
            });

        }


        res.json(project);


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }
}
async function updateProject(req,res){

    const project = await Project.findOneAndUpdate(
        {
            _id:req.params.id,
            owner:req.user.id

        },
        req.body,
        {
            new:true
        }
    );

    if(!project){
        return res.status(404).json({
            message:"Project not found"
        });
    }

    res.json(project);
}
async function deleteProject(req, res) {
  try {
    const project = await Project.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.id,
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    const io = getIO();

    io.emit("projectRemoved", {
      projectId: project._id.toString(),
    });

    res.json({
      message: "Project deleted",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

module.exports = {
    createProject,
    getProjects,
    getProject,
    updateProject,
    deleteProject
}