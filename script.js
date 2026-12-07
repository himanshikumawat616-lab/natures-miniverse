function exploreSite() {
    window.location.href = "butterflies.html";
}

function toggleFacts() {
    const extraFacts = document.querySelectorAll(".extra-fact");
    const btn = document.getElementById("show-more-btn");

    extraFacts.forEach(fact => {
        fact.classList.toggle("hidden");
    });

    if (btn.innerText === "Show More Facts") {
        btn.innerText = "Show Less";
    } else {
        btn.innerText = "Show More Facts";
    }
}

const feedbackForm = document.getElementById("feedback-form");

if (feedbackForm) {
    feedbackForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("visitor-name").value.trim();
        const email = document.getElementById("visitor-email").value.trim();
        const feedback = document.getElementById("visitor-feedback").value.trim();
        const message = document.getElementById("form-message");

        if (name === "" || email === "" || feedback.length < 10) {
            message.innerText = "Please fill all fields correctly. Feedback must be at least 10 characters.";
            return;
        }

        message.innerText = "Thank you, " + name + "! Your feedback has been submitted successfully.";
        feedbackForm.reset();
    });
}
const insectSearch = document.getElementById("insect-search");

if (insectSearch) {
    insectSearch.addEventListener("input", function() {
        const searchValue = insectSearch.value.toLowerCase();
        const insectCards = document.querySelectorAll("#insects .card");

        insectCards.forEach(card => {
            const insectName = card.querySelector("h3").innerText.toLowerCase();
            card.style.display = insectName.includes(searchValue) ? "" : "none";
        });
    });
}
