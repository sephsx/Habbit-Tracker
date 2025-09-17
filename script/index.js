const form = document.querySelector("form");
const habitInput = document.getElementById("habitInput");
const habitList = document.getElementById("habitList");
const clearBtn = document.getElementById("clearBtn");

let habit = JSON.parse(localStorage.getItem("habit")) || [];
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const newHabit = habitInput.value.trim();
    if (newHabit) {
        habit.push(newHabit);
        saveHabit();
        renderhabit();
        habitInput.value = "";
    }
});

const saveHabit = () => {
    localStorage.setItem("habit", JSON.stringify(habit));
};

const renderhabit = () => {
    habitList.innerHTML = "";
    habit.forEach((habitItem, index) => {
          const li = document.createElement("li");
        li.className = "flex justify-between items-center bg-white p-2 my-2 rounded shadow";
        li.innerHTML = `
            <span>${habitItem}</span>
            <button data-index="${index}" class="text-red-500 hover:text-red-700">Delete</button>
        `;
        habitList.appendChild(li);
        li.querySelector("button").addEventListener("click", (e) => {
            const index = e.target.getAttribute("data-index");
            habit.splice(index, 1);
            saveHabit();
            renderhabit();
        });
    });
};

const clearAllHabits = () => {
    if (habit.length === 0) return; 
    const confirmClear = confirm("Are you sure you want to clear all habits?");
    if (!confirmClear) return;

    habit = [];
    saveHabit();
    renderhabit();
};
clearBtn.addEventListener("click", clearAllHabits);