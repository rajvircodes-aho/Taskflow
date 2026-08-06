const { Server } = require("socket.io");

let io;

const initSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: "http://localhost:3000",
            credentials: true,
        },
    });

    io.on("connection", (socket) => {

        console.log("User connected:", socket.id);


      socket.on("registerUser", (userId) => {

    if(!userId){
        return;
    }

    socket.join(userId);

    console.log(
        `Socket ${socket.id} joined user room ${userId}`
    );

});


     
        socket.on("joinProject", (projectId) => {

            socket.join(projectId);

            console.log(
                `Socket ${socket.id} joined project ${projectId}`
            );

        });


        // Leave project room
        socket.on("leaveProject", (projectId) => {

            socket.leave(projectId);

            console.log(
                `Socket ${socket.id} left project ${projectId}`
            );

        });


        socket.on("disconnect", () => {

            console.log(
                "User disconnected:",
                socket.id
            );

        });

    });


    return io;
};


const getIO = () => {

    if (!io) {
        throw new Error("Socket.io is not initialized");
    }

    return io;

};


module.exports = {
    initSocket,
    getIO,
};