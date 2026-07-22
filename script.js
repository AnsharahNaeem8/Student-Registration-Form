let form = document.getElementsByTagName("form")[0];
let output = document.getElementById("output");

function registerStudent(event) {
    event.preventDefault();

    let name = document.getElementById('name').value.trim();
    let fatherName = document.getElementById('father-name').value.trim();
    let stdAge = Number(document.getElementById('age').value);
    let email = document.getElementById("email").value.trim();
    let num = document.getElementById("phone").value.trim();
    let cour = document.getElementById("courses").value;

    if (name === '') {
        alert('Student Name should not be Empty');
        return;
    }

    //father name

    if (fatherName === '') {
        alert('Father Name should not be Empty');
        return;
    }

    //age

    if (stdAge > 35 || stdAge < 15) {
        alert("Age should be between 15-35");
        return;
    }

    //email

    if (email === "") {
        alert("Email should not be empty");
        return;
    } else if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email");
        return;
    }

    //number

    if (num.length !== 11) {
        alert("Enter correct Phone number must be 11 digits");
        return;
    }

    //course

    if (cour === "") {
        alert("Course selection is required.");
        return;
    }

    let today = new Date();

    // Output

    output.style.display = "block";

    output.innerHTML = `
        <h2>Student Information</h2>
        <p><b>Student Name:</b> ${name}</p>
        <p><b>Father Name:</b> ${fatherName}</p>
        <p><b>Age:</b> ${stdAge}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${num}</p>
        <p><b>Course:</b> ${cour}</p>
        <p><b>Current Date:</b> ${today}</p>
    `;

    //output background color

    output.style.backgroundColor = "#e8f5e9";

    //Reset form

    form.reset();
}

form.addEventListener("submit", registerStudent);

