

/* =====================================
   STUDY HUB - COMPLETE JAVASCRIPT
===================================== */


/* =====================================
   1. LOAD SAVED DATA
===================================== */

let subjects = JSON.parse(localStorage.getItem("subjects")) || [];
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let plans = JSON.parse(localStorage.getItem("plans")) || [];

let selectedPlanDay = "Saturday";


/* =====================================
   2. SUBJECTS
===================================== */

function addSubject() {
    const input = document.getElementById("subjectInput");
    const name = input.value.trim();

    if (name === "") {
        alert("Please enter a subject!");
        return;
    }

    subjects.push(name);
    localStorage.setItem("subjects", JSON.stringify(subjects));

    input.value = "";
    displaySubjects();
}

function displaySubjects() {
    const list = document.getElementById("subjectList");
    list.innerHTML = "";

    subjects.forEach(function(subject, index) {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = subject;

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.onclick = function() {
            const newName = prompt("Enter new subject name:", subject);

            if (newName !== null && newName.trim() !== "") {
                subjects[index] = newName.trim();
                localStorage.setItem("subjects", JSON.stringify(subjects));
                displaySubjects();
            }
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = function() {
            subjects.splice(index, 1);
            localStorage.setItem("subjects", JSON.stringify(subjects));
            displaySubjects();
        };

        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    });

    document.getElementById("subjectCount").textContent = subjects.length;
    updateCompletedCount();
}


/* =====================================
   3. TASKS
===================================== */

function addTask() {
    const input = document.getElementById("taskInput");
    const name = input.value.trim();

    if (name === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: name,
        completed: false
    });

    saveTasks();

    input.value = "";
    displayTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(function(task, index) {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.style.width = "auto";

        checkbox.onchange = function() {
            tasks[index].completed = checkbox.checked;
            saveTasks();
            displayTasks();
        };

        const span = document.createElement("span");
        span.textContent = " " + task.name;

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.onclick = function() {
            const newName = prompt("Enter new task name:", task.name);

            if (newName !== null && newName.trim() !== "") {
                tasks[index].name = newName.trim();
                saveTasks();
                displayTasks();
            }
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = function() {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        };

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    });

    updateCompletedCount();
}


/* =====================================
   4. PROGRESS
===================================== */

function updateCompletedCount() {
    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    document.getElementById("completedCount").textContent = completed;
    document.getElementById("totalTasks").textContent = tasks.length;
    document.getElementById("subjectCount").textContent = subjects.length;

    const percentage = tasks.length === 0
        ? 0
        : Math.round((completed / tasks.length) * 100);

    document.getElementById("progressPercentage").textContent =
        percentage + "%";

    document.getElementById("progressCircle").style.background =
        `conic-gradient(#38bdf8 0% ${percentage}%, rgba(255,255,255,0.1) ${percentage}% 100%)`;
}


/* =====================================
   5. WEEKLY STUDY PLANNER
===================================== */

const plannerDays = [
    { name: "Saturday", emoji: "🚀" },
    { name: "Sunday", emoji: "☀️" },
    { name: "Monday", emoji: "🌙" },
    { name: "Tuesday", emoji: "💻" },
    { name: "Wednesday", emoji: "📚" },
    { name: "Thursday", emoji: "📊" },
    { name: "Friday", emoji: "🏆" }
];

function savePlans() {
    localStorage.setItem("plans", JSON.stringify(plans));
}

function selectDay(day) {
    selectedPlanDay = day;
    displayPlans();
}

function addPlan() {
    const input = document.getElementById("planInput");
    const name = input.value.trim();

    if (name === "") {
        alert("Please enter a study task!");
        return;
    }

    plans.push({
        day: selectedPlanDay,
        name: name,
        completed: false
    });

    savePlans();

    input.value = "";
    displayPlans();
}

function displayPlans() {
    const grid = document.getElementById("daysGrid");

    if (!grid) return;

    grid.innerHTML = "";

    plannerDays.forEach(function(day) {

        const dayPlans = plans.filter(function(plan) {
            return plan.day === day.name;
        });

        const card = document.createElement("div");
        card.className = "day-card";

        if (selectedPlanDay === day.name) {
            card.classList.add("active");
        }

        const heading = document.createElement("span");
        heading.textContent = day.emoji + " " + day.name;

        const count = document.createElement("small");
        count.textContent =
            dayPlans.length + (dayPlans.length === 1 ? " Task" : " Tasks");

        card.appendChild(heading);
        card.appendChild(count);

        const taskContainer = document.createElement("div");
        taskContainer.className = "day-tasks";

        dayPlans.forEach(function(plan) {

            const task = document.createElement("div");
            task.className = "day-task";

            if (plan.completed) {
                task.classList.add("completed");
            }

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = !!plan.completed;

            checkbox.onclick = function(event) {
                event.stopPropagation();
            };

            checkbox.onchange = function() {
                plan.completed = checkbox.checked;
                savePlans();
                displayPlans();
            };

            const name = document.createElement("span");
            name.className = "task-name";
            name.textContent = plan.name;

            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";

            editBtn.onclick = function(event) {
                event.stopPropagation();

                const newName = prompt("Enter new task name:", plan.name);

                if (newName !== null && newName.trim() !== "") {
                    plan.name = newName.trim();
                    savePlans();
                    displayPlans();
                }
            };

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";

            deleteBtn.onclick = function(event) {
                event.stopPropagation();

                const index = plans.indexOf(plan);

                if (index !== -1) {
                    plans.splice(index, 1);
                    savePlans();
                    displayPlans();
                }
            };

            task.appendChild(checkbox);
            task.appendChild(name);
            task.appendChild(editBtn);
            task.appendChild(deleteBtn);

            taskContainer.appendChild(task);
        });

        card.appendChild(taskContainer);

        card.onclick = function() {
            selectDay(day.name);
        };

        grid.appendChild(card);
    });
}


/* =====================================
   6. FOCUS TIMER
===================================== */

let timeLeft = 25 * 60;
let timerInterval = null;

let totalStudySeconds =
    Number(localStorage.getItem("totalStudySeconds")) || 0;

let completedSessions =
    Number(localStorage.getItem("completedSessions")) || 0;

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    document.getElementById("timer").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function startTimer() {
    if (timerInterval !== null) return;

    timerInterval = setInterval(function() {

        if (timeLeft > 0) {
            timeLeft--;
            totalStudySeconds++;

            localStorage.setItem("totalStudySeconds", totalStudySeconds);

            updateTimerDisplay();
            displayTotalStudyTime();
            displayGoalProgress();

        } else {
            clearInterval(timerInterval);
            timerInterval = null;

            completedSessions++;

            localStorage.setItem("completedSessions", completedSessions);

            displayCompletedSessions();
            updateStudyStreak();

            alert("Time is up! Great job!");
        }

    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    pauseTimer();

    timeLeft = 25 * 60;

    updateTimerDisplay();
}


/* =====================================
   7. TOTAL STUDY TIME
===================================== */

function displayTotalStudyTime() {
    const totalMinutes = Math.floor(totalStudySeconds / 60);

    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    document.getElementById("totalStudyTime").textContent =
        hours + " Hours " + minutes + " Minutes";
}


/* =====================================
   8. COMPLETED SESSIONS
===================================== */

function displayCompletedSessions() {
    document.getElementById("completedSessions").textContent =
        completedSessions;
}


/* =====================================
   9. DAILY STUDY GOAL
===================================== */

let dailyGoal = Number(localStorage.getItem("dailyGoal")) || 120;

function saveGoal() {
    const input = document.getElementById("dailyGoal");

    dailyGoal = Number(input.value);

    if (dailyGoal <= 0) {
        alert("Enter a valid goal!");
        return;
    }

    localStorage.setItem("dailyGoal", dailyGoal);

    displayGoalProgress();
}

function displayGoalProgress() {
    const totalMinutes = Math.floor(totalStudySeconds / 60);

    document.getElementById("goalProgress").textContent =
        totalMinutes + " / " + dailyGoal + " Minutes";

    let percentage = (totalMinutes / dailyGoal) * 100;

    if (percentage > 100) {
        percentage = 100;
    }

    document.getElementById("goalBar").style.width =
        percentage + "%";
}


/* =====================================
   10. STUDY STREAK
===================================== */

let studyStreak =
    Number(localStorage.getItem("studyStreak")) || 0;

let lastStudyDate =
    localStorage.getItem("lastStudyDate") || "";

function displayStudyStreak() {
    document.getElementById("studyStreak").textContent =
        studyStreak + " Days";
}

function updateStudyStreak() {
    const today = new Date();

    const todayDate =
        today.getFullYear() + "-" +
        (today.getMonth() + 1) + "-" +
        today.getDate();

    if (lastStudyDate === todayDate) {
        return;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const yesterdayDate =
        yesterday.getFullYear() + "-" +
        (yesterday.getMonth() + 1) + "-" +
        yesterday.getDate();

    if (lastStudyDate === yesterdayDate) {
        studyStreak++;
    } else {
        studyStreak = 1;
    }

    lastStudyDate = todayDate;

    localStorage.setItem("studyStreak", studyStreak);
    localStorage.setItem("lastStudyDate", lastStudyDate);

    displayStudyStreak();
}


/* =====================================
   11. DARK MODE
===================================== */

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const button = document.getElementById("themeToggle");

    if (document.body.classList.contains("dark-mode")) {
        button.textContent = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        button.textContent = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    }
}

function loadTheme() {
    const savedTheme = localStorage.getItem("theme");
    const button = document.getElementById("themeToggle");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        button.textContent = "☀️ Light Mode";
    } else {
        document.body.classList.remove("dark-mode");
        button.textContent = "🌙 Dark Mode";
    }
}


/* =====================================
   12. SWITCH BETWEEN SECTIONS
===================================== */

function showSection(sectionId) {
    const sections = document.querySelectorAll(".page-section");

    sections.forEach(function(section) {
        section.classList.remove("active");
    });

    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        selectedSection.classList.add("active");
    }

    const links = document.querySelectorAll(".sidebar nav a");

    links.forEach(function(link) {
        link.classList.remove("active");
    });

    const activeLink = document.querySelector(
        '.sidebar nav a[onclick*="' + sectionId + '"]'
    );

    if (activeLink) {
        activeLink.classList.add("active");
    }
}


/* =====================================
   13. START WEBSITE
===================================== */

displaySubjects();
displayTasks();
displayPlans();

updateTimerDisplay();
displayTotalStudyTime();
displayCompletedSessions();

displayGoalProgress();
displayStudyStreak();

loadTheme();
