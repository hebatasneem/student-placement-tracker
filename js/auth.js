function registerUser(){

    let fname = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;
    let email = document.getElementById("email").value;

    let password = document.getElementById("password").value;

    let confirmPassword = document.getElementById("confirmPassword").value;


    // Validation

    if(fname==""|| lname=="" || email=="" || password=="" || confirmPassword==""){

        alert("Please fill all fields");

        return;

    }


    if(password!=confirmPassword){

        alert("Passwords do not match");

        return;

    }


    // Get existing users

    let users=JSON.parse(localStorage.getItem("users")) || [];


    // Check duplicate email

    let existing=users.find(user=>user.email===email);

    if(existing){

        alert("Email already exists");

        return;

    }
    let fullName = fname + " " + lname;


    // Create user object

    let newUser={

        id:Date.now(),

        name:fullName,

        email:email,

        password:password

    };


    // Store user

    users.push(newUser);

    localStorage.setItem("users",JSON.stringify(users));

    alert("Registration Successful");

    window.location.href="index.html";

}





function loginUser(){

    let email=document.getElementById("loginEmail").value;

    let password=document.getElementById("loginPassword").value;


    let users=JSON.parse(localStorage.getItem("users")) || [];


    let user=users.find(

        u=>u.email===email && u.password===password

    );


    if(user){

        localStorage.setItem("currentUser",JSON.stringify(user));

        alert("Login Successful");

        window.location.href="dash.html";

    }

    else{

        alert("Invalid Email or Password");

    }

}