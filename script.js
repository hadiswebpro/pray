
// Elements

const counter = document.getElementById("p");

const addBtn = document.getElementById("addbtn");
const decBtn = document.getElementById("decbtn");
const restartBtn = document.getElementById("restart");

const goalInput = document.getElementById("goalInput");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const completedText = document.getElementById("completedText");
const remainingText = document.getElementById("remainingText");

const prayerText = document.getElementById("prayerText");
const charCount = document.getElementById("charCount");

const modalOverlay = document.getElementById("modalOverlay");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const modalIcon = document.getElementById("modalIcon");
const modalClose = document.getElementById("modalClose");


// Variables

let count = 0;
let goalNotified = false;


// Modal Function

function showModal(title, message, icon) {

    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modalIcon.textContent = icon;

    modalOverlay.classList.add("active");
}

function closeModal() {
    modalOverlay.classList.remove("active");
}


// Get Goal

function getGoal() {

    const goal = Number(goalInput.value);

    if (!Number.isSafeInteger(goal) || goal < 1) {
        return null;
    }

    return goal;
}


// Update Counter and Progress

function updateDisplay() {

    const goal = getGoal();

    counter.textContent = count;

    if (goal === null) {
        progressBar.style.width = "0%";
        progressText.textContent = "—";
        completedText.textContent = `${count} مرتبه انجام شده`;
        remainingText.textContent = "هدف معتبر نیست";
        return;
    }

    const percentage = Math.min((count / goal) * 100, 100);

    const remaining = Math.max(goal - count, 0);

    progressBar.style.width = `${percentage}%`;

    progressText.textContent = `${percentage.toFixed(1)}%`;

    completedText.textContent = `${count} مرتبه انجام شده`;

    remainingText.textContent = remaining === 0
        ? "هدف تکمیل شد!"
        : `${remaining} مرتبه باقی مانده`;
}


// Check Goal

function checkGoal() {

    const goal = getGoal();

    if (goal === null) {
        return;
    }

    if (count >= goal && !goalNotified) {

        goalNotified = true;

        showModal(
            "آفرین! به هدفت رسیدی ✨",
            `تو با موفقیت ${goal} مرتبه دعا را خواندی. امیدوارم حاجت دلت برآورده شود.`,
            "♥"
        );
    }
}


// Calculate

function calculate(choice) {

    if (choice === "add") {

        count++;

        updateDisplay();

        checkGoal();

    }

    else if (choice === "dec") {

        if (count > 0) {

            count--;

            // If count goes below goal,
            // allow the goal message to appear again.

            if (count < getGoal()) {
                goalNotified = false;
            }

            updateDisplay();

        } else {

            showModal(
                "توجه!",
                "شمارنده نمی‌تواند منفی شود.",
                "!"
            );

        }

    }

    else if (choice === "restart") {

        count = 0;

        goalNotified = false;

        updateDisplay();

        showModal(
            "شروع دوباره",
            "شمارنده با موفقیت صفر شد. می‌توانی دوباره شروع کنی.",
            "↻"
        );
    }
}


// Buttons

addBtn.addEventListener("click", () => {
    calculate("add");
});

decBtn.addEventListener("click", () => {
    calculate("dec");
});

restartBtn.addEventListener("click", () => {
    calculate("restart");
});


// Goal Input

goalInput.addEventListener("input", () => {
    updateDisplay();
});

goalInput.addEventListener("change", () => {

    const goal = getGoal();

    if (goal === null) {

        goalInput.value = 1000;

        showModal(
            "هدف نامعتبر",
            "لطفاً یک عدد صحیح بزرگ‌تر از صفر وارد کن.",
            "!"
        );

    } else {

        goalNotified = false;

        checkGoal();

    }

    updateDisplay();
});


// Prayer Character Counter

function updateCharCount() {

    charCount.textContent =
        `${prayerText.value.length} کاراکتر`;
}

prayerText.addEventListener("input", updateCharCount);


// Modal Close

modalClose.addEventListener("click", closeModal);

modalOverlay.addEventListener("click", (event) => {

    if (event.target === modalOverlay) {
        closeModal();
    }

});


// Keyboard Shortcuts

document.addEventListener("keydown", (event) => {

    // Don't interfere with typing or native button keyboard behavior.

    if (
        event.target.tagName === "TEXTAREA" ||
        event.target.tagName === "INPUT" ||
        event.target.tagName === "BUTTON" ||
        event.target.isContentEditable
    ) {
        return;
    }

    if (modalOverlay.classList.contains("active")) {

        if (event.key === "Escape") {
            closeModal();
        }

        return;
    }

    if (event.key === "Enter" || event.key === "+") {

        event.preventDefault();
        calculate("add");

    }

    else if (event.key === "-") {

        event.preventDefault();
        calculate("dec");

    }

    else if (event.key === "Escape") {

        closeModal();

    }

});


// Initial Display

updateDisplay();
updateCharCount();
