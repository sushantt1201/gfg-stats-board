document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById("search-button");
    const usernameInput = document.getElementById("userinput");
    const statscontainer = document.querySelector(".statcontainer");

    const easyCircle = document.getElementById("easy-circle");
    const mediumCircle = document.getElementById("medium-circle");
    const hardCircle = document.getElementById("hard-circle");

    const easyLabel = document.getElementById("easy-label");
    const mediumLabel = document.getElementById("medium-label");
    const hardLabel = document.getElementById("hard-label");

    const easyPercent = document.getElementById("easy-percent");
    const mediumPercent = document.getElementById("medium-percent");
    const hardPercent = document.getElementById("hard-percent");

    const combinedPercentEl = document.getElementById("combined-percent");
    const combinedProgressBar = document.getElementById("combined-progress");

    const TOTAL_EASY = 1427;
    const TOTAL_MEDIUM = 1229;
    const TOTAL_HARD = 600;

    function validateUsername(username) {
        if (!username || username.trim() === "") {
            alert("Username should not be empty");
            return false;
        }
        return true;
    }

    async function fetchUserDetails(username) {
        try {
            searchButton.disabled = true;
            searchButton.textContent = "Searching...";

            const apiUrl = `https://geeks-for-geeks-stats-api.vercel.app/?userName=${username}&raw=y`;
            const response = await fetch(apiUrl);

            if (!response.ok) throw new Error("User not found or API error");

            const data = await response.json();
            console.log("Fetched data:", data);

            if (!data || !("Easy" in data)) {
                throw new Error("Invalid data for user");
            }

            displayUserData(data);

        } catch (err) {
            statscontainer.innerHTML = `<p>No data found for this user</p>`;
            statscontainer.style.display = "flex";
            console.error(err);
        } finally {
            searchButton.disabled = false;
            searchButton.textContent = "Search";
        }
    }

    function updateProgress(solved, total, label, circle, color, percentLabel, levelName) {
        const percent = total > 0 ? (solved / total) * 100 : 0;
        const degree = (percent * 360) / 100;
        circle.style.background = `conic-gradient(${color} ${degree}deg, #283a2e ${degree}deg)`;
        label.textContent = `${solved}/${total}`;
        percentLabel.textContent = `${levelName}: ${percent.toFixed(1)}%`;
    }

    function displayUserData(user) {
        statscontainer.style.display = "flex";

        const easySolved = user.Easy || 0;
        const mediumSolved = user.Medium || 0;
        const hardSolved = user.Hard || 0;

        updateProgress(easySolved, TOTAL_EASY, easyLabel, easyCircle, "green", easyPercent, "Easy");
        updateProgress(mediumSolved, TOTAL_MEDIUM, mediumLabel, mediumCircle, "orange", mediumPercent, "Medium");
        updateProgress(hardSolved, TOTAL_HARD, hardLabel, hardCircle, "red", hardPercent, "Hard");

        // combined progress
        const combinedSolved = easySolved + mediumSolved + hardSolved;
        const combinedTotal = TOTAL_EASY + TOTAL_MEDIUM + TOTAL_HARD;
        const combinedPercent = combinedTotal > 0 ? (combinedSolved / combinedTotal) * 100 : 0;
        combinedProgressBar.style.width = `${combinedPercent}%`;
        combinedPercentEl.textContent = `Total Progress: ${combinedPercent.toFixed(1)}%`;


        // College rank and name
        const collegeEl = document.getElementById("college-rank");
        if (user.CollegeRank && user.CollegeName) {
            collegeEl.textContent = `${user.username} → ${user.CollegeRank}th @ ${user.CollegeName}`;
        } else {
            collegeEl.textContent = "College Rank: N/A";
        }
    }

    searchButton.addEventListener("click", function () {
        const username = usernameInput.value.trim();
        if (validateUsername(username)) {
            fetchUserDetails(username);
        }
    });
});
