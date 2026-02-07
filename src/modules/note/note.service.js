import noteModel from "../../DB/models/note.model.js";
import jwt from "jsonwebtoken";

//1. Create a Single Note (Get the id for the logged-in user (userId) from the token not the body) (send the token in the
// headers) (0.5 Grade)
// • URL: POST /notes

export const createNote = () => async (req, res, next) => {
  try {
    const token = req.headers.token;
    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.userId;
    const note = new noteModel({ ...req.body, userId });
    await note.save();
    res.status(201).json({ message: "Note created successfully", note });
  } catch (error) {
    res.status(500).json({ message: error.message, stack: error.stack });
  }
};

//2. Update a single Note by its id and return the updated note. (Only the owner of the note can make this operation)
// (Get the id for the logged-in user (userId) from the token not the body) (0.5 Grade)
// • URL: PATCH /notes/:noteId => /notes/64d91c42d8979e1f30a12346

export const updateNote = () => async (req, res, next) => {
  try {
    const token = req.headers.token;
    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.userId;
    const { noteId } = req.params;
    const note = await noteModel.findOneAndUpdate(
      { _id: noteId, userId },
      req.body,
      { new: true },
    );
    if (!note) {
      return res
        .status(404)
        .json({ message: "Note not found or you are not the owner" });
    }
    res.status(200).json({ message: "Note updated successfully", note });
  } catch (error) {
    res.status(500).json({ message: error.message, stack: error.stack });
  }
};

//3. Replace the entire note document with the new data provided in the request body. (Only the owner of the note can
// make this operation) (Get the id for the logged-in user (userId) from the token not the body) (0.5 Grade) • URL:
// PUT /notes/replace/:noteId=> /notes/replace/64d91c42d8979e1f30a12348

export const replaceNote = () => async (req, res, next) => {
  try {
    const token = req.headers.token;
    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.userId;
    const { noteId } = req.params;
    const note = await noteModel.findOneAndReplace(
      { _id: noteId, userId },
      req.body,
      { new: true },
    );
    if (!note) {
      return res
        .status(404)
        .json({ message: "Note not found or you are not the owner" });
    }
    res.status(200).json({ message: "Note replaced successfully", note });
  } catch (error) {
    res.status(500).json({ message: error.message, stack: error.stack });
  }
};

//4. Updates the title of all notes created by a logged-in user.) (Get the new Title from the body) (Get the id for the
// logged-in user (userId) from the token not the body) (0.5 Grade) • URL: PATCH /notes/all

export const updateAllNotesTitle = () => async (req, res, next) => {
  try {
    const token = req.headers.token;
    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.userId;
    const { title } = req.body;
    const result = await noteModel.updateMany({ userId }, { title });
    res
      .status(200)
      .json({ message: "All notes' titles updated successfully", result });
  } catch (error) {
    res.status(500).json({ message: error.message, stack: error.stack });
  }
};

// 5. Delete a single Note by its id and return the deleted note. (Only the owner of the note can make this operation)
// (Get the id for the logged-in user from the token not the body) (0.5 Grade)
// • URL: DELET /notes/:noteId => /notes/64d91c42d8979e1f30a12346

export const deleteNote = async (req, res, next) => {
  try {
    const token = req.headers.token;
    if (!token) {
      return res.status(401).json({ message: "Token required" });
    }

    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.userId;

    const { noteId } = req.params;

    const deletedNote = await noteModel.findOneAndDelete({
      _id: noteId,
      userId: userId,
    });

    if (!deletedNote) {
      return res
        .status(404)
        .json({ message: "Note not found or not authorized" });
    }

    res.status(200).json({
      message: "Note deleted successfully",
      deletedNote,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 6. Retrieve a paginated list of notes for the logged-in user, sorted by “createdAt”in descending order. (Get page and
// limit from query parameters) (Get the id for the logged-in user (userId) from the token not the body) (send the
// token in the headers) (0.5 Grade)
// • URL: GET /notes/paginate-sort => for example /notes/paginate-sort?page=2&limit=3

export const getPaginatedNotes = async (req, res) => {
  try {
    const token = req.headers.token;
    if (!token) {
      return res.status(401).json({ message: "Token required" });
    }

    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.userId;

    let { page = 1, limit = 5 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    const skip = (page - 1) * limit;

    const notes = await noteModel
      .find({ userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalNotes = await noteModel.countDocuments({ userId });

    res.status(200).json({
      page,
      limit,
      totalNotes,
      totalPages: Math.ceil(totalNotes / limit),
      notes,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//7. Get a note by its id. (Only the owner of the note can make this operation) (Get the id for the logged-in user (userId)
// from the token not the body) (0.5 Grade)
// • URL: GET /notes/:id => /posts/64a3baf1e567890124

export const getNoteById = async (req, res,next) => {
  try {

    const token = req.headers.token;
    if (!token) {
      return res.status(401).json({ message: "Token required" });
    }

    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.userId;

    const { id } = req.params;

    const note = await noteModel.findOne({
      _id: id,
      userId: userId
    });

    if (!note) {
      return res.status(404).json({ message: "Note not found or not authorized" });
    }

    res.status(200).json({ note });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 8. Get a note for logged-in user by its content. (Get the id for the logged-in user (userId) from the token not the body)
// (0.5 Grade)
// • URL: GET /notes/note-by-content => / notes/note-by-content?content=Workout Plan

export const getNoteByContent = async (req, res) => {
  try {
   
    const token = req.headers.token;
    if (!token) {
      return res.status(401).json({ message: "Token required" });
    }

    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.userId;

  
    const { content } = req.query;
    if (!content) {
      return res.status(400).json({ message: "Content query is required" });
    }


    const notes = await noteModel.find({
      userId: userId,
      content: { $regex: content, $options: "i" }
    });

    if (notes.length === 0) {
      return res.status(404).json({ message: "No notes found with this content" });
    }

    res.status(200).json({ notes });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//9. Retrieves all notes for the logged-in user with user information, selecting only the “title, userId and createdAt”
// from the note and the “email” from the user. (Get the id for the logged-in user (userId) from the token not the
// body) (0.5 Grade)
// • URL: GET /notes/note-with-user


export const getNotesWithUser = async (req, res) => {
  try {
    
    const token = req.headers.token;
    if (!token) {
      return res.status(401).json({ message: "Token required" });
    }

    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.userId;

   
    const notes = await noteModel
      .find({ userId })               
      .select("title userId createdAt") 
      .populate("userId", "email");     

    res.status(200).json({ notes });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 10. Using aggregation, retrieves all notes for the logged-in user with user information (name and email) and allow
// searching notes by the title. (1 Grade)
// • URL: GET /notes/aggregate => /notes/aggregate?title=Code Review Notes

export const aggregateNotes = async (req, res) => {
  try {
   
    const token = req.headers.token;
    if (!token) {
      return res.status(401).json({ message: "Token required" });
    }

    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.userId;


    const { title } = req.query;

    
    const pipeline = [
      { $match: { userId: userId } },
      {
        $lookup: {
          from: "users",          
          localField: "userId",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },         
      {
        $project: {
          title: 1,
          content: 1,
          createdAt: 1,
          "user.name": 1,
          "user.email": 1
        }
      }
    ];

   
    if (title) {
      pipeline.unshift({
        $match: {
          userId: userId,
          title: { $regex: title, $options: "i" } 
        }
      });
    }

    const notes = await noteModel.aggregate(pipeline);

    res.status(200).json({ notes });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//11. Delete all notes for the logged-in user. (Get the id for the logged-in user (userId) from the token not the body) (0.5
// Grade)
// • URL: DELETE /notes

export const deleteAllNotes = async (req, res) => {
  try {
    
    const token = req.headers.token;
    if (!token) {
      return res.status(401).json({ message: "Token required" });
    }

    const decoded = jwt.verify(token, "secretKey");
    const userId = decoded.userId;

    
    const result = await noteModel.deleteMany({ userId });

    res.status(200).json({
      message: `Deleted ${result.deletedCount} notes successfully`
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};