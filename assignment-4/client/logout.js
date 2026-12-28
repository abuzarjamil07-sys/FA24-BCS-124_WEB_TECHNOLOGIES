
function logout() {

    // Remove saved login token
    localStorage.removeItem("token");

    // Return to login page
    window.location.href = "login.html";
}
