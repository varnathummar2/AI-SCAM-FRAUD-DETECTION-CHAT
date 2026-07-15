import mongoose from "mongoose";

const caseSchema = new mongoose.Schema(
  {

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    caseId: {
      type: String,
      required: true,
      unique: true,
    },

    message: {
      type: String,
      required: true,
    },

    score: {
      type: Number,
      required: true,
    },

    level: {
      type: String,
      required: true,
    },

    scamType: {
      type: String,
      required: true,
    },

    threats: {
      type: [String],
      default: [],
    },

    explanation: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Case = mongoose.model("Case", caseSchema);

export default Case;