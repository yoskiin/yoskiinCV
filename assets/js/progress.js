let skills = [
    { name: "Machine Learning", status: "Planned", xp: 80 },
    { name: "Computer Vision", status: "Planned", xp: 60 },
    { name: "Data Structures", status: "In Progress", xp: 60 },
    { name: "MATLAB", status: "In Progress", xp: 50 },
    { name: "Python", status: "Completed", xp: 70 },
    { name: "HTML & CSS", status: "Completed", xp: 60 }
];

function renderSkills() {

    document.getElementById("planned").innerHTML = "<h4>Planned</h4>";
    document.getElementById("in-progress").innerHTML = "<h4>In Progress</h4>";
    document.getElementById("completed").innerHTML = "<h4>Completed</h4>";

    skills.forEach((skill, index) => {

        const card = document.createElement("div");

        card.className = "skill-card";

        card.innerHTML = `
            <h5>${skill.name}</h5>
            <p>Status: ${skill.status}</p>
            <span class="xp">${skill.xp} XP</span>

            <select onchange="changeStatus(${index}, this.value)">
                <option value="Planned">Planned</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
            </select>
        `;

        card.querySelector("select").value = skill.status;

        if (skill.status === "Planned") {
            document.getElementById("planned").appendChild(card);
        }
        else if (skill.status === "In Progress") {
            document.getElementById("in-progress").appendChild(card);
        }
        else {
            document.getElementById("completed").appendChild(card);
        }

    });

}

    skills.forEach(skill => {

        const card = document.createElement("div");

        card.className = "skill-card";

        card.innerHTML = `
            <h5>${skill.name}</h5>
            <p>Status: ${skill.status}</p>
            <span class="xp">${skill.xp} XP</span>
        `;

        if (skill.status === "Planned") {
            document.getElementById("planned").appendChild(card);
        }
        else if (skill.status === "In Progress") {
            document.getElementById("in-progress").appendChild(card);
        }
        else {
            document.getElementById("completed").appendChild(card);
        }

    });

    function changeStatus(index, newStatus) {

    skills[index].status = newStatus;

    renderSkills();
    updateProgress();
    updateStatistics();
    saveSkills();

    }


    function updateProgress() {

    let totalXP = 0;

    skills.forEach(skill => {
        if (skill.status === "Completed") {
            totalXP += skill.xp;
        }
    });

    let level;
    let rank;

    if (totalXP >= 300) {
        level = 4;
        rank = "Professional";
    }
    else if (totalXP >= 150) {
        level = 3;
        rank = "Specialist";
    }
    else if (totalXP >= 50) {
        level = 2;
        rank = "Trainee";
    }
    else {
        level = 1;
        rank = "Beginner";
    }

    document.getElementById("total-xp").textContent = totalXP + " XP";
    document.getElementById("level").textContent = "Level " + level;
    document.getElementById("rank").textContent = rank;

    updateProgressBar(totalXP, level);

}

function updateProgressBar(totalXP, level) {

    let minXP;
    let maxXP;
    let nextRank;

    if (level === 1) {
        minXP = 0;
        maxXP = 50;
        nextRank = "Trainee";
    }
    else if (level === 2) {
        minXP = 50;
        maxXP = 150;
        nextRank = "Specialist";
    }
    else if (level === 3) {
        minXP = 150;
        maxXP = 300;
        nextRank = "Professional";
    }
    else {
        document.getElementById("progress-title").textContent = "Maximum Level";
        document.getElementById("xp-info").textContent = totalXP + " XP";
        document.getElementById("xp-percentage").textContent = "100%";
        document.getElementById("xp-fill").style.width = "100%";
        document.getElementById("xp-remaining").textContent = "Maximum rank achieved!";
        return;
    }

    const percentage = (totalXP - minXP) / (maxXP - minXP) * 100;

    document.getElementById("progress-title").textContent = "Progress to Level " + (level + 1);
    document.getElementById("xp-info").textContent = totalXP + " / " + maxXP + " XP";
    document.getElementById("xp-percentage").textContent = percentage.toFixed(2) + "%";
    document.getElementById("xp-fill").style.width = percentage + "%";
    document.getElementById("xp-remaining").textContent =
        (maxXP - totalXP) + " XP remaining to reach " + nextRank + " rank.";

}

function updateStatistics() {

    const total = skills.length;

    let completed = 0;

    skills.forEach(skill => {
        if (skill.status === "Completed") {
            completed++;
        }
    });

    const percentage = completed / total * 100;

    document.getElementById("total-skills").textContent = total;
    document.getElementById("completed-skills").textContent = completed;
    document.getElementById("completion-rate").textContent =
        percentage.toFixed(2) + "%";

}

function saveSkills() {

    localStorage.setItem("skills", JSON.stringify(skills));

}

function loadSkills() {

    const savedSkills = localStorage.getItem("skills");

    if (savedSkills !== null) {
        skills = JSON.parse(savedSkills);
    }

}


loadSkills();
renderSkills();
updateProgress();
updateStatistics();