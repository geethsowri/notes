import express from "express";
import notesRountes from "./routes/notesRountes.js"
const app = express();

app.use("/api/notes", notesRountes)

app.listen(5001, () => {
    console.log("Server started on PORT: 5001");
})