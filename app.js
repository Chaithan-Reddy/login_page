function signup() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    // 
    if (name === "" || email === "" || password === "") {
        alert("all fields are required");
        return;
    }

    if (!email.includes("@")) {
        alert("Invalid email");
        return;
    }
    if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
}


    let user = {
        name:name,
        email:email,
        password:password
    }

    localStorage.setItem("userData",JSON.stringify(user));

    alert("signup successful");
    window.location.href = "login.html";
}

// Login page 

function login() {
    let email = document.getElementById("logemail").value.trim();
    let password = document.getElementById("logpassword").value.trim();

if (email === "" || password === "") {
    alert("all fields are mandatory");
    return
}

let storeduser = localStorage.getItem("userData");

if (!storeduser) {
    alert("No user found.signup first");
    return
}

let user = JSON.parse(storeduser);

if (email === user.email && password === user.password) {
    localStorage.setItem("isLoggedIn","true");
    alert("login succesful");
    window.location.href = "index.html";
} else {
    alert("Invalid credentials!")
}

}