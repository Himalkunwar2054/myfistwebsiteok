// 1. Store Himal's profile information
const studentName = "Himal";
const studentCourse = "Web Programming";
const studentYear = 2026;
const studentCampus = "Kamogawa";

// 2. Function to display profile information
function showProfile() {
    console.log("===== HIMAL'S PROFILE =====");
    console.log("Name: " + studentName);
    console.log("Course: " + studentCourse);
    console.log("Year: " + studentYear);
    console.log("Campus: " + studentCampus);
}

// 3. Function with a parameter, switch and return
function getCourseName(courseValue) {

    switch (courseValue) {

        case "web-programming":
            return "Web Programming";

        case "data-science":
            return "Data Science";

        case "artificial-intelligence":
            return "Artificial Intelligence";

        default:
            return "Unknown Course";
    }
}

// 4. Function with parameters, if, else if, else and return
function getRegistrationMessage(name, course) {

    if (name === "") {
        return "Please enter your name.";

    } else if (course === "") {
        return "Please select your course.";

    } else {
        return "Welcome, " + name +
               "! Your selected course is " +
               getCourseName(course) + ".";
    }
}

// 5. Connect JavaScript to the existing HTML form
const studentForm = document.querySelector("#contact form");

if (studentForm) {

    // Create an area to display the registration message
    const message = document.createElement("p");
    message.className = "w3-panel w3-pale-green w3-padding";
    studentForm.after(message);

    // Run this function when the form is submitted
    studentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("student-name").value.trim();
        const course = document.getElementById("course").value;

        message.textContent = getRegistrationMessage(name, course);

        console.log(getRegistrationMessage(name, course));
    });
}

// 6. Test the functions using console.log()
showProfile();

console.log(getCourseName("web-programming"));
console.log(getCourseName("data-science"));
console.log(getCourseName("artificial-intelligence"));
console.log(getCourseName("unknown"));

console.log(getRegistrationMessage("Himal", "web-programming"));
console.log(getRegistrationMessage("", "web-programming"));
console.log(getRegistrationMessage("Himal", ""));


// 7. Loop + Arrays

// For loop
for (let i = 1; i <= 3; i++) {
    console.log("loop:", i);
}

// While loop
let count = 1;

while (count <= 3) {
    console.log(count);
    count++;
}

// Array
let studentName = ["anna", "ken", "ivan", "mikasato"];

console.log(studentName);
console.log(studentName[0]);
console.log(studentName[1]);

// Change an item
studentName[2] = "mika sato";
console.log(studentName);

// Push: add item to the end
studentName.push("ivan");
console.log(studentName);

// Pop: remove last item
studentName.pop();
console.log(studentName);

// Unshift: add item to the beginning
studentName.unshift("yuki");
console.log(studentName);

// Shift: remove first item
studentName.shift();
console.log(studentName);

// Loop through the array
studentName = ["anna", "ken", "ivan", "mika sato"];

let index = 0;

while (index < studentName.length) {
    console.log(studentName[index]);
    index++;
}
