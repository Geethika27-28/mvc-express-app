const students = [
  { id: 1, name: "Surya", age: 19 },
  { id: 2, name: "Tulasi", age: 20 },
  { id: 3, name: "Rukmini", age: 21 },
];
const newStudent = { id: 4, name: "Geethika", age: 19 };
students.push(newStudent);
console.log("All students:", students);
const studentReadID = 2;
const student = students.find((stu) => stu.id == studentReadID);
if (student) {
  console.log(`Student with id ${studentReadID}:`, student);
} else {
  console.log("Student with id ${studentReadID} not found");
}

const updateId = 3;
const updateData = { id: 3, name: "Susmitha", age: 24 };
const updateIndex = students.findIndex((stu) => stu.id === updateId);
if (updateIndex != -1) {
  students[updateIndex] = { ...students[updateIndex], ...updateData };
  console.log("student update: ", updateData);
} else {
  console.log("Student with id ${updatedId} not found");
}

const deleteId = 1;
const deleteIndex = students.findIndex((stu) => stu.id === deleteId);
if (deleteIndex != -1) {
  const deleteStudent = students.splice(deleteIndex, 1);
  console.log("Student deleted:", deleteStudent[0]);
} else {
  console.log("Student with id ${deleteId} not found");
}
console.log("Student after CRUD:", students);