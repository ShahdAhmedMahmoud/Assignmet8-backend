import { Router } from "express";
import * as NS from "./note.service.js";

const noteRouter = Router();
noteRouter.post("/", NS.createNote);

noteRouter.put("/replace/:noteId", NS.replaceNote);
noteRouter.patch("/all", NS.updateAllNotesTitle);
noteRouter.patch("/:noteId", NS.updateNote);
noteRouter.delete("/", NS.deleteAllNotes);

noteRouter.delete("/:noteId", NS.deleteNote);

noteRouter.get("/paginate-sort", NS.getPaginatedNotes);
noteRouter.get("/note-by-content", NS.getNoteByContent);
noteRouter.get("/note-with-user", NS.getNotesWithUser);
noteRouter.get("/aggregate", NS.aggregateNotes);

noteRouter.get("/:id", NS.getNoteById);

export default noteRouter;
