const Task = require("../models/task.model");
const { getIO } = require("../socket/socket");

async function createTask(req, res) {
    try {

        const { title, description, project } = req.body;
const count = await Task.countDocuments({ project });
        const task = await Task.create({
            title,
            description,
            project,
            createdBy: req.user.id,
            position:count
        });

          const io = getIO();

        io.to(project).emit(
            "taskCreated",
            task
        );
        console.log("Sending taskCreated:", project);

        res.status(201).json(task);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }
}



async function getTasks(req, res) {
    try {

      const tasks = await Task.find({
 project:req.params.projectId
})
.sort({
 position:1
});

        res.json(tasks);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}


async function getTask(req, res) {
    try {

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json(task);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}


async function updateTask(req, res) {
    try {
console.log("BODY:", req.body);
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }


        task.title = req.body.title || task.title;
        task.description = req.body.description || task.description;
        task.status = req.body.status || task.status;


        await task.save();
 const io = getIO();

        io.to(task.project.toString()).emit(
            "taskUpdated",
            task
        );

        res.json(task);


    } catch (error) {
 console.log(error);
        res.status(500).json({
            message: error.message
        });

    }
}




async function deleteTask(req, res) {
    try {

        const task = await Task.findById(req.params.id);


        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }


        const projectId = task.project.toString();
        const taskId = task._id.toString();


        await task.deleteOne();


        const io = getIO();

        io.to(projectId).emit(
            "taskDeleted",
            taskId
        );


        res.json({
            message: "Task deleted successfully"
        });


    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }
}
async function reorderTasks(req,res){

try{

const {tasks}=req.body;


for(let item of tasks){

await Task.findByIdAndUpdate(
item.id,
{
position:item.position
}
);

}


res.json({
message:"Order updated"
});


}catch(error){

res.status(500).json({
message:error.message
});

}

}

module.exports = {
    createTask,
    getTasks,
    getTask,
    updateTask,
    deleteTask,
    reorderTasks
};
