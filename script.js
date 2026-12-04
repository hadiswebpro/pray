// Pray Counter — persistent local state

const STORAGE_KEY = "pray-app-state-v1";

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

function readSavedState() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (!saved || typeof saved !== "object") return null;
        return saved;
    } catch (error) {
        console.warn("Could not read saved app state:", error);
        return null;
    }
}

const savedState = readSavedState();
let count = Number.isSafeInteger(savedState?.count) && savedState.count >= 0
    ? savedState.count
    : 0;
let goalNotified = false;

if (Number.isSafeInteger(savedState?.goal) && savedState.goal > 0) {
    goalInput.value = savedState.goal;
}
if (typeof savedState?.prayerText === "string") {
    prayerText.value = savedState.prayerText;
}

function saveState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
            count,
            goal: getGoal() ?? 1000,
            prayerText: prayerText.value
        }));
    } catch (error) {
        console.warn("Could not save app state:", error);
    }
}

function showModal(title, message, icon) {
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modalIcon.textContent = icon;
    modalOverlay.classList.add("active");
}

function closeModal() {
    modalOverlay.classList.remove("active");
}

function getGoal() {
    const goal = Number(goalInput.value);
    return Number.isSafeInteger(goal) && goal > 0 ? goal : null;
}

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

function checkGoal() {
    const goal = getGoal();
    if (goal === null) return;

    if (count >= goal && !goalNotified) {
        goalNotified = true;
        showModal(
            "آفرین! به هدفت رسیدی ✨",
            `تو با موفقیت ${goal} مرتبه دعا را خواندی. امیدوارم حاجت دلت برآورده شود.`,
            "♥"
        );
    }
}

function calculate(action) {
    if (action === "add") {
        count++;
        updateDisplay();
        saveState();
        checkGoal();
        return;
    }

    if (action === "dec") {
        if (count > 0) {
            count--;
            if (count < (getGoal() ?? 0)) goalNotified = false;
            updateDisplay();
            saveState();
        } else {
            showModal("توجه!", "شمارنده نمی‌تواند منفی شود.", "!");
        }
        return;
    }

    if (action === "restart") {
        count = 0;
        goalNotified = false;
        updateDisplay();
        saveState();
        showModal("شروع دوباره", "شمارنده با موفقیت صفر شد. می‌توانی دوباره شروع کنی.", "↻");
    }
}

addBtn.addEventListener("click", () => calculate("add"));
decBtn.addEventListener("click", () => calculate("dec"));
restartBtn.addEventListener("click", () => calculate("restart"));

goalInput.addEventListener("input", () => {
    updateDisplay();
    if (getGoal() !== null) saveState();
});

goalInput.addEventListener("change", () => {
    if (getGoal() === null) {
        goalInput.value = 1000;
        showModal("هدف نامعتبر", "لطفاً یک عدد صحیح بزرگ‌تر از صفر وارد کن.", "!");
    }
    goalNotified = count >= (getGoal() ?? 1000);
    updateDisplay();
    saveState();
});

function updateCharCount() {
    charCount.textContent = `${prayerText.value.length} کاراکتر`;
}

prayerText.addEventListener("input", () => {
    updateCharCount();
    saveState();
});

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (event) => {
    if (event.target === modalOverlay) closeModal();
});

document.addEventListener("keydown", (event) => {
    if (
        event.target.tagName === "TEXTAREA" ||
        event.target.tagName === "INPUT" ||
        event.target.tagName === "BUTTON" ||
        event.target.isContentEditable
    ) return;

    if (modalOverlay.classList.contains("active")) {
        if (event.key === "Escape") closeModal();
        return;
    }

    if (event.key === "Enter" || event.key === "+") {
        event.preventDefault();
        calculate("add");
    } else if (event.key === "-") {
        event.preventDefault();
        calculate("dec");
    } else if (event.key === "Escape") {
        closeModal();
    }
});

// Initial state
goalNotified = count >= (getGoal() ?? Number.POSITIVE_INFINITY);
updateDisplay();
updateCharCount();
saveState();
