const express = require("express");
const app = express();
app.listen(3000, () =>{
    console.log("server running on port 3000");
});
app.use(express.json());
const students = [
    { 

        id: 1,
        name: "Levi",
        grade: 10

      },
      {
        id: 2,
        name: "debo",
        grade: 10
      },
      {
        id: 3,
        name: "Titi",
        grade: 10
      }


];
let users = [
    {id: 1, name:"john", email:"john@gmail.com", password:"123456"}
]


app.get("/users",(req, res)=> {
    res.json(users)
})


// app.get("/students", (req, res) => {
//     res.json(students);
// });

// app.post("/students",(req, res)=> {
//     const newStudent = req.body;
//     students.push(newStudent);
//     res.status(201).send("Student added");
// });

// if (!newStudent.name || typeof newStudent.name !== "string") {
//     return res.status(400).send("Error: Name is required and should be a string");

// }
// if (!newStudent.grade || typeof newStudent.grade !== "number") {
//     return res.status(400).send("Error: Grade is required and should be a Number");

// }

// newStudent.id = students.length + 1;
// students.push(newStudent);
// res.status(201).send({ message: "student added",student:newStudent});


app.post("/users", (req, res)=>{
    const NewUser = req.body;
    console.log(NewUser);
    console.log(NewUser.password);

       
    console.log(NewUser.email.includes("@"));

    if(!NewUser.email) {
        res.status(400).send("Error: Email is required");

    }
    res.send("User added");
})



























