//ADD LOGIN BUTTON EVENT LISTENER
document.getElementById("loginBtn").addEventListener("click", function(event) {
    event.preventDefault(); // Prevent form submission

    //GET PHONE AND PIN VALUES
    const phone = document.getElementById("phone").value;
    const pin = document.getElementById("pin").value;
