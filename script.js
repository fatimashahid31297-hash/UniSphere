
// UNISPHERE REGISTRATION SYSTEM

const registrationForm = document.getElementById("registrationForm");

const formMessage = document.getElementById("formMessage");

registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get student information

    const studentName = document.getElementById("studentName").value.trim();
const studentRollNo = document.getElementById("studentRollNo").value;
    const studentEmail = document.getElementById("studentEmail").value.trim();

    const studentDepartment = document.getElementById("studentDepartment").value;

    const selectedEvent = document.getElementById("selectedEvent").value;

    // Check required information

    if (!studentName || !studentRollNo || !studentEmail || !studentDepartment || !selectedEvent) {

        formMessage.style.color = "#B00020";
        formMessage.textContent = "Please complete all fields.";

        return;
    }

    // Create registration object

    const registration = {
        name: studentName,
        rollNo: studentRollNo,
        email: studentEmail,
        department: studentDepartment,
        event: selectedEvent,
        date: new Date().toLocaleString()
    };

    // Get existing registrations

    let registrations = JSON.parse(
        localStorage.getItem("unisphereRegistrations")
    ) || [];

    // Save new registration

    registrations.push(registration);

    localStorage.setItem(
        "unisphereRegistrations",
        JSON.stringify(registrations)
    );

    // Show success message

    formMessage.style.color = "#247A45";

    formMessage.textContent =
        "Registration successful! Welcome to UniSphere.";

    // Clear form

    registrationForm.reset();

});
// EVENT SEARCH AND CATEGORY FILTER

const searchInput = document.getElementById("eventSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const eventCards = document.querySelectorAll(".event-card");

function filterEvents() {
    const searchText = searchInput.value.toLowerCase();
    const activeButton = document.querySelector(".filter-btn.active");
    const selectedCategory = activeButton.dataset.category;

    eventCards.forEach(function(card) {
        const eventText = card.innerText.toLowerCase();
        const cardCategory = card.dataset.category;

        const matchesSearch = eventText.includes(searchText);
        const matchesCategory =
            selectedCategory === "all" ||
            cardCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.classList.remove("hidden");
        } else {
            card.classList.add("hidden");
        }
    });
}

searchInput.addEventListener("input", filterEvents);

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        filterEvents();
    });
});