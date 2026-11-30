let name;
name = prompt("enter your name");
alert("my name is " + name);

let age;
age = prompt("Enter your age");
alert("my age is " + age);

let enrolled;
enrolled = confirm("Click okay if your are enrolled");
alert("The student is enrolled?: " + enrolled);

document.write("<p> Name: " + name + " </p>");
document.write("<p> Age: " + age + " </p>");
document.write("<p> Enrolled?: " + enrolled + " </p>");


// Extension Task
document.write("<h1> Extra: </h1>");
let courseName;
let favouriteSubject;
let yearOfStudy;

courseName = prompt("Enter your course name");
favouriteSubject = prompt("Enter your favourite subject");
yearOfStudy = prompt("Enter your year of study");

document.write("<p>Course Name: " + courseName + "</p>");
document.write("<p>Favourite Subject: " + favouriteSubject + "</p>");
document.write("<p>Year of Study: " + yearOfStudy + "</p>");


//EXTRA:
// - Add styling for background colour (you pick)
// - Add styling for all paragraphs (new font, colour) 
// - Push changes to GitHub remote repo