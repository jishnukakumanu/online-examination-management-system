// STUDENT REGISTRATION

function registerUser(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let regno = document.getElementById("regno").value.trim();
    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let existingUser = users.find(user => user.email === email);

    if (existingUser) {
        alert("Email already registered!");
        return;
    }

    let existingRegno = users.find(user => user.regno === regno);

    if (existingRegno) {
        alert("Registration number already exists!");
        return;
    }

    let user = {
        name: name,
        regno: regno,
        email: email,
        password: password
    };

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");

    window.location.href = "login.html";
}


// STUDENT LOGIN

function loginUser(event) {

    event.preventDefault();

    let email = document.getElementById("loginEmail").value.trim().toLowerCase();
    let password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(
        user => user.email === email && user.password === password
    );

    if (user) {

        alert("Login Successful! Welcome " + user.name);

    } else {

        alert("Invalid Email or Password!");

    }

}