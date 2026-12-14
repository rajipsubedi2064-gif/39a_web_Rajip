
import { students, generateID } from "../data/studentData.js";

// Get all students and filter by course
export function getStudents(req, res) {
    const { course } = req.query;

    if (course) {
        const filtered = students.filter(
            (s) => s.course.toLowerCase() === course.toLowerCase()
        );

        return res.json(filtered);
    }

    return res.json(students);
}

// Get student by ID
export function getStudentsById(req, res) {
    const id = Number(req.params.id);

    const student = students.find((s) => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
}

// Create a new student
export function createStudent(req, res) {
    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({
            message: "Name and course are required"
        });
    }

    const newStudent = {
        id: generateID(),
        name,
        course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
}

// Update student
export function updateStudent(req, res) {
    const id = Number(req.params.id);
    const { name, course } = req.body;

    const student = students.find((s) => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    if (!name || !course) {
        return res.status(400).json({
            message: "Name and course are required"
        });
    }

    student.name = name;
    student.course = course;

    res.json({
        message: "Student updated successfully",
        student
    });
}

// Delete student
export function deleteStudent(req, res) {
    const id = Number(req.params.id);

    const index = students.findIndex((s) => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const removed = students.splice(index, 1)[0];

    res.json({
        message: "Student deleted successfully",
        student: removed
    });
}
