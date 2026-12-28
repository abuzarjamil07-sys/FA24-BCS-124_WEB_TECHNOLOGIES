
let loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    fetch("http://localhost:5000/api/auth/login", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            email: email,
            password: password
        })

    })

    .then(function(response) {
        return response.json();
    })

    .then(function(data) {

        document.getElementById("message").textContent = data.message;

        if (data.token) {

            localStorage.setItem("token", data.token);

            window.location.href = "index.html";

        }

    })

    .catch(function(error) {
        console.log(error);
    });

});
