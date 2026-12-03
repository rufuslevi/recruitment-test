import express from "express";
import DB from "./DB.mjs";
import cors from "cors";

const app = express();
const port = 8000;

app.use(cors());
app.use(express.json());

app.get("/students", async (_, res) => {
    const students = await DB.getStudents();

    var sum = 0;
    students.forEach((student) => {
        sum += student.grade;
    });
    let average = sum / students.length;

    // Needs adjusting if the grade can be higher than 99
    res.json({ students: students, average: average.toPrecision(4) });
});

// TODO save new student grade
app.put("/grade", async (req, res) => {
    console.log(req);
    DB.setStudent(req.id, req.student);
    res.send(200);
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
