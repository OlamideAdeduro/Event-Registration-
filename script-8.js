
const form = document.getElementById("registrationForm");
const feedback = document.getElementById("feedback");
const eventPass = document.getElementById("eventPass");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const studentId = document.getElementById("studentId").value.trim();
    const selectedEvent = document.getElementById("event").value;

    feedback.textContent = "";
    eventPass.textContent = "";

    if (!fullName || !email || !studentId || !selectedEvent) {
        feedback.textContent = "Please complete all fields.";
        feedback.style.color = "red";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        feedback.textContent = "Please enter a valid email address.";
        feedback.style.color = "red";
        return;
    }

    feedback.textContent = "Registration successful! Generating your pass...";
    feedback.style.color = "green";

    setTimeout(function() {

        const randomNumber = Math.floor(Math.random() * 900000) + 100000;
        const passCode = "EVENT-" + randomNumber;

        eventPass.innerHTML = `
            <h2>Your Event Pass</h2>
            <p><strong>Name:</strong> ${fullName}</p>
            <p><strong>Event:</strong> ${selectedEvent}</p>
            <p><strong>Pass Code:</strong> ${passCode}</p>
        `;

        feedback.textContent = "Your pass is ready!";

    }, 2000);

});
