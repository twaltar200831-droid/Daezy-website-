document.addEventListener("DOMContentLoaded", function() {
    const authForm = document.getElementById("authForm");
    if (authForm) {
        authForm.addEventListener("submit", function(event) {
            event.preventDefault();
            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;

            if (username === "" || password === "") {
                alert("Please fill in both username and password.");
            } else {
                // In a real application, you would send this data to a server
                alert("Login/Signup functionality is not implemented in this static demo. Username: " + username + ", Password: " + password);
                authForm.reset();
            }
        });
    }

    const faqItems = document.querySelectorAll(".faq-item h3");
    faqItems.forEach(item => {
        item.addEventListener("click", function() {
            const parent = this.parentElement;
            parent.classList.toggle("active");
            const answer = this.nextElementSibling;
            if (answer.style.display === "block") {
                answer.style.display = "none";
            } else {
                answer.style.display = "block";
            }
        });
    });
});
