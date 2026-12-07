
document.getElementById("bookingForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("message").textContent =
        "Thanks! Your booking request has been received.";

    this.reset();
});
