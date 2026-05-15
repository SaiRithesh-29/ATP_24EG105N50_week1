// employee data with array splice operations

const employees = [
  {
    eno: 101,
    name: "Ravi",
    marks: [78, 82, 91],
  },
  {
    eno: 102,
    name: "Bhanu",
    marks: [65, 70, 68],
  },
  {
    eno: 103,
    name: "Sneha",
    marks: [88, 92, 95],
  },
  {
    eno: 104,
    name: "Kiran",
    marks: [55, 60, 58],
  },
  {
    eno: 105,
    name: "Anitha",
    marks: [90, 85, 87],
  },
];

// insert new employee at index 1
employees.splice(1,0,{eno:110,name:"rithesh",marks:[78,89,90]})
console.log(employees)

// delete employee at index 4
employees.splice(4,1)
console.log(employees)

// replace employee at index 3 with new data
employees.splice(3,1,{eno:103,name:"Sneha",marks:[88,92,75]})
console.log(employees)