// ===============================
// GET LOGGED IN USER
// ===============================

let user =
    JSON.parse(localStorage.getItem("currentUser"));


// ===============================
// CHECK LOGIN
// ===============================

if (!user) {

    window.location.href = "index.html";

}


// ===============================
// DISPLAY USER INFORMATION
// ===============================

if (user) {

    let firstLetter =
        user.name.charAt(0).toUpperCase();


    document.getElementById("studentName").innerHTML =
        user.name;


    document.getElementById("studentEmail").innerHTML =
        user.email;


    document.getElementById("profileAvatar").innerHTML =
        firstLetter;


    document.getElementById("largeAvatar").innerHTML =
        firstLetter;

}


// ===============================
// LOAD SAVED PROFILE
// ===============================

let profile =
    JSON.parse(localStorage.getItem("studentProfile")) || {};


// Fill saved information

if (profile.branch) {

    document.getElementById("branch").value =
        profile.branch;

}


if (profile.year) {

    document.getElementById("year").value =
        profile.year;

}


if (profile.cgpa) {

    document.getElementById("cgpa").value =
        profile.cgpa;

}


if (profile.careerGoal) {

    document.getElementById("careerGoal").value =
        profile.careerGoal;

}


if (profile.targetCompany) {

    document.getElementById("targetCompany").value =
        profile.targetCompany;

}


if (profile.placementGoal) {

    document.getElementById("placementGoal").value =
        profile.placementGoal;

}



// ===============================
// SAVE PROFILE
// ===============================

function saveProfile() {


    let branch =
        document.getElementById("branch").value.trim();


    let year =
        document.getElementById("year").value;


    let cgpa =
        document.getElementById("cgpa").value.trim();


    let careerGoal =
        document.getElementById("careerGoal").value.trim();


    let targetCompany =
        document.getElementById("targetCompany").value.trim();


    let placementGoal =
        document.getElementById("placementGoal").value.trim();



    // Validation

    if (
        branch === "" ||
        year === "" ||
        cgpa === "" ||
        careerGoal === "" ||
        targetCompany === ""
    ) {

        alert(
            "Please fill all required profile fields."
        );

        return;

    }



    // Validate CGPA

    if (
        Number(cgpa) < 0 ||
        Number(cgpa) > 10
    ) {

        alert(
            "CGPA must be between 0 and 10."
        );

        return;

    }



    // Create profile object

    let studentProfile = {

        branch: branch,

        year: year,

        cgpa: cgpa,

        careerGoal: careerGoal,

        targetCompany: targetCompany,

        placementGoal: placementGoal

    };



    // Save

    localStorage.setItem(
        "studentProfile",
        JSON.stringify(studentProfile)
    );



    // Success message

    document.getElementById("message").innerHTML =
        "✓ Profile saved successfully!";


    alert(
        "Profile Saved Successfully!"
    );

}



// ===============================
// LOGOUT
// ===============================

function logout() {

    localStorage.removeItem("currentUser");

    alert(
        "Logged Out Successfully"
    );

    window.location.href =
        "index.html";

}