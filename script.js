// Course data based on semester
const courseData = {
    1: ["C Programming", "Mathematics - I", "English", "Physics", "Web Basics"],
    2: ["Data Structures", "Mathematics - II", "Digital Logic", "Python Programming", "Environmental Science"],
    3: ["DBMS", "Computer Networks", "OS", "OOPS in Java", "Web Development"],
    4: ["Machine Learning", "Advanced Java", "Cloud Computing", "Cyber Security", "Mobile App Development"]
};

// Load courses when semester changes
function loadCourses() {
    let sem = document.getElementById("semester").value;
    let list = document.getElementById("courseList");

    list.innerHTML = ""; // clear old content

    courseData[sem].forEach(course => {
        list.innerHTML += `
            <div>
                <input type="checkbox" value="${course}"> ${course}
            </div>
        `;
    });
}

// Handle selected courses display
function submitCourses() {
    let checked = document.querySelectorAll("#courseList input[type=checkbox]:checked");
    let selectedDiv = document.getElementById("selectedCourses");

    if (checked.length === 0) {
        selectedDiv.innerHTML = "No courses selected.";
        selectedDiv.classList.add("empty");
        return;
    }

    selectedDiv.classList.remove("empty");

    let selectedList = "";
    checked.forEach(item => {
        selectedList += `<div>✔ ${item.value}</div>`;
    });

    selectedDiv.innerHTML = selectedList;
}
