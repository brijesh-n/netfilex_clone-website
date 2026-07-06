const email = document.getElementById("email");
const emailError = document.getElementById("emailError");
const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", function(){

    const emailValue = email.value.trim();

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(emailValue === ""){

        emailError.textContent =
        "Email is required";

    }

    else if(!emailPattern.test(emailValue)){

        emailError.textContent =
        "Please enter a valid email";

    }

    else{

        emailError.textContent = "";

        alert("Email verified successfully!");

    }

});