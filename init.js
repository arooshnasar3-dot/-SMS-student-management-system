 const mongoose = require("mongoose");
 const Student = require("./models/student.js"); // <-- make sure your student model file path is correct

// Sample students

// const mongoose = require("mongoose");
// const Student = require("./models/student.js");

let allStudents = [
  {
    name: "Ali Raza",
    roll_no: 101,
    class: "10th",
    field: "Science",
    subjects: ["Math", "Physics", "Chemistry"],
    marks: { Math: 85, Physics: 90, Chemistry: 88 },
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    name: "Sara Ahmed",
    roll_no: 102,
    class: "10th",
    field: "Arts",
    subjects: ["English", "History", "Geography"],
    marks: { English: 78, History: 82, Geography: 80 },
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    name: "Usman Khan",
    roll_no: 103,
    class: "9th",
    field: "Computer Science",
    subjects: ["Math", "Computer", "Physics"],
    marks: { Math: 92, Computer: 95, Physics: 89 },
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    name: "Ayesha Noor",
    roll_no: 104,
    class: "11th",
    field: "Pre-Medical",
    subjects: ["Biology", "Chemistry", "Physics"],
    marks: { Biology: 91, Chemistry: 87, Physics: 84 },
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    name: "Noor",
    roll_no: 154,
    class: "11th",
    field: "Pre-Medical",
    subjects: ["Biology", "Chemistry", "Physics"],
    marks: { Biology: 93, Chemistry: 87, Physics: 84 },
    created_at: new Date(),
    updated_at: new Date()
  },
 
];

async function main() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/SMS");
    console.log("MongoDB connected");

    // 🔥 IMPORTANT: reset DB to avoid duplicates
    await mongoose.connection.dropDatabase();

    await Student.insertMany(allStudents);

    console.log("Sample students inserted successfully!");
    process.exit();
  } catch (err) {
    console.log("Error:", err);
  }
}

main();