const mongoose = require("mongoose")

const invitationSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },

    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },

    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },

    role: {
      type: String,
      enum: ["member", "admin"],
      default: "member",
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },

    respondedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);


module.exports = mongoose.model("Invitation", invitationSchema);