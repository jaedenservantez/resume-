// A1: Connect JavaScript. This message confirms that the external file loaded.
console.log("JavaScript is connected!");

// A2: Variables. Store my name, a number, and skills I am practicing.
const studentName = "Jaeden Servantez";
let projectsCompleted = 4;
const mySkills = ["HTML5", "CSS", "Communication", "Problem solving"];
console.log(studentName);
console.log(projectsCompleted);
console.log(mySkills);

// A3: Functions. Return a message about a skill I am learning.
function skillMessage(skill) {
    return `I'm learning more about ${skill}!`;
}
console.log(skillMessage("JavaScript"));
console.log(skillMessage("responsive web design"));

// A4: Finding elements. These selectors should find elements on the portfolio page.
const headerElement = document.querySelector(".site-header");
const projectsElement = document.querySelector("#projects");
const contactElement = document.querySelector("#contact");
console.log("Header element:", headerElement);
console.log("Projects element:", projectsElement);
console.log("Contact element:", contactElement);

// A5: First event. Clicking the header logs a message for practice.
if (headerElement) {
    headerElement.addEventListener("click", function () {
        console.log("You clicked the portfolio header!");
    });
}

// B1: Time-based greeting. Use the current hour to create a greeting for the header.
function makeGreeting(hour) {
    if (hour < 5) {
        return `Burning the midnight oil, ${studentName}? Keep going!`;
    } else if (hour < 12) {
        return `Good morning, ${studentName}! Thanks for visiting my portfolio.`;
    } else if (hour < 17) {
        return `Good afternoon, ${studentName}! Welcome to my portfolio.`;
    } else if (hour < 21) {
        return `Good evening, ${studentName}! Take a look around.`;
    } else {
        return `Working late, ${studentName}? Welcome and thanks for stopping by.`;
    }
}
const greetingElement = document.querySelector("#time-greeting");
if (greetingElement) {
    greetingElement.textContent = makeGreeting(new Date().getHours());
}

// B2: Dark mode toggle. CSS controls the dark colors; JavaScript only changes the class.
const themeButton = document.querySelector("#theme-toggle");

// C5: Remember dark mode. Load the visitor's saved theme when the page opens.
if (localStorage.getItem("portfolio-theme") === "dark") {
    document.body.classList.add("dark");
}
if (themeButton) {
    themeButton.setAttribute("aria-pressed", document.body.classList.contains("dark").toString());
    themeButton.textContent = document.body.classList.contains("dark") ? "Turn on light mode" : "Turn on dark mode";
    themeButton.addEventListener("click", function () {
        const darkModeIsOn = document.body.classList.toggle("dark");
        themeButton.textContent = darkModeIsOn ? "Turn on light mode" : "Turn on dark mode";
        themeButton.setAttribute("aria-pressed", darkModeIsOn.toString());
        localStorage.setItem("portfolio-theme", darkModeIsOn ? "dark" : "light");
    });
}

// B3: Clickable project cards. Reveal each card's own details and highlight the selected card.
const projectCards = document.querySelectorAll(".interactive-card");
projectCards.forEach(function (card) {
    function toggleCardDetails() {
        // C4: One card at a time. Close every other card before opening this one.
        const shouldOpen = !card.classList.contains("active");
        projectCards.forEach(function (otherCard) {
            otherCard.classList.remove("active");
            otherCard.setAttribute("aria-expanded", "false");
            const otherDetails = otherCard.querySelector(".card-details");
            if (otherDetails) otherDetails.hidden = true;
        });
        if (shouldOpen) {
            card.classList.add("active");
            card.setAttribute("aria-expanded", "true");
            const details = card.querySelector(".card-details");
            if (details) {
                details.textContent = card.dataset.details;
                details.hidden = false;
            }
        }
    }
    card.addEventListener("click", toggleCardDetails);
    card.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleCardDetails();
        }
    });
});

// B4: Development goals list. Add a goal with the button or Enter, and remove it with its own button.
const goalInput = document.querySelector("#goal-input");
const addGoalButton = document.querySelector("#add-goal");
const goalList = document.querySelector("#goal-list");
const goalFeedback = document.querySelector("#goal-feedback");
function addGoal() {
    if (!goalInput || !goalList || !goalFeedback) return;
    const goalText = goalInput.value.trim();
    // Reject empty input and stop before creating a list item.
    if (goalText === "") {
        goalFeedback.textContent = "Please type a goal before adding it.";
        goalInput.focus();
        return;
    }
    // C3: No duplicates. Compare saved goal text without case sensitivity.
    const existingGoals = goalList.querySelectorAll("li");
    for (const item of existingGoals) {
        if (item.dataset.goal.toLowerCase() === goalText.toLowerCase()) {
            goalFeedback.textContent = "That goal is already on your list.";
            goalInput.focus();
            return;
        }
    }
    const listItem = document.createElement("li");
    listItem.dataset.goal = goalText;
    const goalLabel = document.createElement("span");
    goalLabel.textContent = goalText;
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-goal";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove goal: ${goalText}`);
    removeButton.addEventListener("click", function () {
        listItem.remove();
        goalFeedback.textContent = `Removed: ${goalText}`;
    });
    listItem.appendChild(goalLabel);
    listItem.appendChild(removeButton);
    goalList.appendChild(listItem);
    goalInput.value = "";
    goalFeedback.textContent = "Goal added!";
    goalInput.focus();
}
if (addGoalButton) addGoalButton.addEventListener("click", addGoal);
if (goalInput) {
    goalInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            addGoal();
        }
    });
}

// B5: Live character counter. The limit matches maxlength="1000" on the message textarea.
const messageField = document.querySelector("#message");
const characterCount = document.querySelector("#character-count");
const messageLimit = 1000;
function updateCharacterCount() {
    if (!messageField || !characterCount) return;
    const currentLength = messageField.value.length;
    characterCount.textContent = `${currentLength} / ${messageLimit} characters`;
    if (currentLength >= 900) {
        characterCount.classList.add("near-limit");
    } else {
        characterCount.classList.remove("near-limit");
    }
}
if (messageField) {
    messageField.addEventListener("input", updateCharacterCount);
    updateCharacterCount();
}

// B6: Contact form thank-you message. Keep browser validation, prevent reload, personalize, and reset.
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const visitorName = document.querySelector("#full-name").value.trim();
        const selectedReason = document.querySelector("#reason").selectedOptions[0].textContent;
        if (formStatus) {
            formStatus.textContent = `Thank you, ${visitorName}! Your message about "${selectedReason}" passed the browser checks. This class demonstration form does not send or store messages.`;
        }
        contactForm.reset();
        // Reset the B5 counter after the form is cleared.
        updateCharacterCount();
    });
}

// C2: Like counter. Each click increases the visible total by one.
let likes = 0;
const likeButton = document.querySelector("#like-button");
const likeCount = document.querySelector("#like-count");
if (likeButton && likeCount) {
    likeButton.addEventListener("click", function () {
        likes += 1;
        likeCount.textContent = likes;
    });
}

// C1: Back-to-top button. Show it after scrolling and smoothly return to the top.
const backToTopButton = document.querySelector("#back-to-top");
if (backToTopButton) {
    window.addEventListener("scroll", function () {
        backToTopButton.classList.toggle("visible", window.scrollY > 350);
    });
    backToTopButton.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
