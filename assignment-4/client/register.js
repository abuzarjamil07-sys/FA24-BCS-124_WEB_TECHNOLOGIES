
let registerForm = document.getElementById("register-form");

registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    fetch("http://localhost:5000/api/auth/register", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name: name,
            email: email,
            password: password
        })

    })

    .then(function(response) {
        return response.json();
    })

    .then(function(data) {

        document.getElementById("message").textContent = data.message;

        if (data.message === "User registered successfully") {
            registerForm.reset();
        }

    })

    .catch(function(error) {
        console.log(error);
    });

});
