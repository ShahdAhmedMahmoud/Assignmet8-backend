import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      lowercase: [  true, "Title must be in lowercase"],
    },
    content: {
      type: String,
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const noteModel = mongoose.model("note", noteSchema);
noteModel.syncIndexes();
export default noteModel;
