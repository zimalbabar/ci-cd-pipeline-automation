// Predefined credentials keep this frontend-only demo simple and deterministic.
const AUTH_CREDENTIALS = {
  username: "admin",
  password: "password123",
};

const departments = [
  "Computer Science",
  "Business",
  "Engineering",
  "Psychology",
  "Biology",
  "Mathematics",
];

let students = [
  { id: 1001, name: "Aisha Khan", department: "Computer Science", gpa: 3.82, email: "aisha.khan@northbridge.edu" },
  { id: 1002, name: "Daniel Brooks", department: "Business", gpa: 3.41, email: "daniel.brooks@northbridge.edu" },
  { id: 1003, name: "Maya Chen", department: "Engineering", gpa: 3.74, email: "maya.chen@northbridge.edu" },
  { id: 1004, name: "Omar Siddiqui", department: "Psychology", gpa: 3.29, email: "omar.siddiqui@northbridge.edu" },
  { id: 1005, name: "Sofia Alvarez", department: "Biology", gpa: 3.91, email: "sofia.alvarez@northbridge.edu" },
  { id: 1006, name: "Noah Patel", department: "Mathematics", gpa: 3.55, email: "noah.patel@northbridge.edu" },
  { id: 1007, name: "Zara Ahmed", department: "Computer Science", gpa: 3.67, email: "zara.ahmed@northbridge.edu" },
  { id: 1008, name: "Liam Johnson", department: "Engineering", gpa: 3.12, email: "liam.johnson@northbridge.edu" },
  { id: 1009, name: "Fatima Noor", department: "Business", gpa: 3.88, email: "fatima.noor@northbridge.edu" },
  { id: 1010, name: "Ethan Miller", department: "Biology", gpa: 2.94, email: "ethan.miller@northbridge.edu" },
  { id: 1011, name: "Hina Qureshi", department: "Psychology", gpa: 3.47, email: "hina.qureshi@northbridge.edu" },
  { id: 1012, name: "Grace Wilson", department: "Mathematics", gpa: 3.79, email: "grace.wilson@northbridge.edu" },
  { id: 1013, name: "Ibrahim Malik", department: "Computer Science", gpa: 3.35, email: "ibrahim.malik@northbridge.edu" },
  { id: 1014, name: "Emma Carter", department: "Engineering", gpa: 3.96, email: "emma.carter@northbridge.edu" },
  { id: 1015, name: "Yusuf Ali", department: "Business", gpa: 2.81, email: "yusuf.ali@northbridge.edu" },
  { id: 1016, name: "Nora Evans", department: "Biology", gpa: 3.63, email: "nora.evans@northbridge.edu" },
  { id: 1017, name: "Leila Hassan", department: "Psychology", gpa: 3.7, email: "leila.hassan@northbridge.edu" },
  { id: 1018, name: "Marcus Reed", department: "Mathematics", gpa: 3.22, email: "marcus.reed@northbridge.edu" },
  { id: 1019, name: "Priya Raman", department: "Computer Science", gpa: 3.99, email: "priya.raman@northbridge.edu" },
  { id: 1020, name: "Jack Thompson", department: "Engineering", gpa: 3.05, email: "jack.thompson@northbridge.edu" },
  { id: 1021, name: "Sara Mahmood", department: "Business", gpa: 3.58, email: "sara.mahmood@northbridge.edu" },
  { id: 1022, name: "Caleb Wright", department: "Biology", gpa: 3.18, email: "caleb.wright@northbridge.edu" },
];

let activities = [
  "Priya Raman received Dean's List recognition",
  "Engineering records audited for spring term",
  "New advising notes added for Business cohort",
  "Biology lab placements updated",
];

let currentPage = "dashboard";
let currentSort = { key: "name", direction: "asc" };
let charts = {};

const elements = {
  loginView: document.querySelector("#loginView"),
  appView: document.querySelector("#appView"),
  loginForm: document.querySelector("#loginForm"),
  loginError: document.querySelector("#loginError"),
  pageTitle: document.querySelector("#pageTitle"),
  sidebar: document.querySelector("#sidebar"),
  menuButton: document.querySelector("#menuButton"),
  logoutButton: document.querySelector("#logoutButton"),
  navLinks: document.querySelectorAll(".nav-link"),
  pages: document.querySelectorAll(".page"),
  totalStudents: document.querySelector("#totalStudents"),
  averageGpa: document.querySelector("#averageGpa"),
  departmentCount: document.querySelector("#departmentCount"),
  activityList: document.querySelector("#activityList"),
  departmentSnapshot: document.querySelector("#departmentSnapshot"),
  studentSearch: document.querySelector("#studentSearch"),
  departmentFilter: document.querySelector("#departmentFilter"),
  studentTableBody: document.querySelector("#studentTableBody"),
  addStudentForm: document.querySelector("#addStudentForm"),
  editStudentForm: document.querySelector("#editStudentForm"),
  cancelEditButton: document.querySelector("#cancelEditButton"),
  addDepartment: document.querySelector("#addDepartment"),
  editDepartment: document.querySelector("#editDepartment"),
  toast: document.querySelector("#toast"),
};

function init() {
  populateDepartmentControls();
  bindEvents();
  renderAll();
}

function bindEvents() {
  elements.loginForm.addEventListener("submit", handleLogin);
  elements.logoutButton.addEventListener("click", handleLogout);
  elements.menuButton.addEventListener("click", () => elements.sidebar.classList.toggle("open"));

  elements.navLinks.forEach((link) => {
    link.addEventListener("click", () => showPage(link.dataset.page));
  });

  elements.studentSearch.addEventListener("input", renderStudentTable);
  elements.departmentFilter.addEventListener("change", renderStudentTable);
  elements.addStudentForm.addEventListener("submit", handleAddStudent);
  elements.editStudentForm.addEventListener("submit", handleEditStudent);
  elements.cancelEditButton.addEventListener("click", () => showPage("students"));

  document.querySelectorAll(".sort-button").forEach((button) => {
    button.addEventListener("click", () => updateSort(button.dataset.sort));
  });

  elements.studentTableBody.addEventListener("click", handleTableAction);
}

function handleLogin(event) {
  event.preventDefault();
  const username = elements.loginForm.elements.username.value.trim();
  const password = elements.loginForm.elements.password.value;

  if (username === AUTH_CREDENTIALS.username && password === AUTH_CREDENTIALS.password) {
    elements.loginError.textContent = "";
    elements.loginView.classList.add("hidden");
    elements.appView.classList.remove("hidden");
    showToast("Welcome back to the registrar portal.");
    renderAll();
    return;
  }

  elements.loginError.textContent = "Invalid username or password. Try admin / password123.";
}

function handleLogout() {
  elements.appView.classList.add("hidden");
  elements.loginView.classList.remove("hidden");
  elements.loginForm.reset();
  showPage("dashboard");
}

function showPage(pageName) {
  currentPage = pageName;
  elements.pages.forEach((page) => page.classList.remove("active-page"));
  document.querySelector(`#${pageName}Page`).classList.add("active-page");
  elements.navLinks.forEach((link) => link.classList.toggle("active", link.dataset.page === pageName));
  elements.pageTitle.textContent = getPageTitle(pageName);
  elements.sidebar.classList.remove("open");

  if (pageName === "statistics") {
    renderCharts();
  }
}

function getPageTitle(pageName) {
  const titles = {
    dashboard: "Dashboard",
    students: "Student List",
    add: "Add Student",
    edit: "Edit Student",
    statistics: "Statistics",
  };
  return titles[pageName];
}

function populateDepartmentControls() {
  const options = departments.map((department) => `<option value="${department}">${department}</option>`).join("");
  elements.addDepartment.innerHTML = `<option value="">Select department</option>${options}`;
  elements.editDepartment.innerHTML = options;
  elements.departmentFilter.innerHTML = `<option value="all">All departments</option>${options}`;
}

function renderAll() {
  renderDashboard();
  renderStudentTable();
  if (currentPage === "statistics") {
    renderCharts();
  }
}

function renderDashboard() {
  const average = students.reduce((sum, student) => sum + student.gpa, 0) / students.length;
  const departmentTotals = countByDepartment();

  elements.totalStudents.textContent = students.length;
  elements.averageGpa.textContent = average.toFixed(2);
  elements.departmentCount.textContent = Object.keys(departmentTotals).length;

  elements.activityList.innerHTML = activities
    .slice(0, 6)
    .map((activity, index) => `<li><strong>${activity}</strong><span>${index + 1} hr ago</span></li>`)
    .join("");

  elements.departmentSnapshot.innerHTML = Object.entries(departmentTotals)
    .map(([department, count]) => `<div class="snapshot-item"><strong>${department}</strong><span>${count} students</span></div>`)
    .join("");
}

function renderStudentTable() {
  const query = elements.studentSearch.value.trim().toLowerCase();
  const department = elements.departmentFilter.value;

  const filteredStudents = students
    .filter((student) => {
      const matchesSearch = [student.name, student.email, student.department, String(student.id)]
        .join(" ")
        .toLowerCase()
        .includes(query);
      const matchesDepartment = department === "all" || student.department === department;
      return matchesSearch && matchesDepartment;
    })
    .sort(compareStudents);

  elements.studentTableBody.innerHTML = filteredStudents.length
    ? filteredStudents.map(studentRowTemplate).join("")
    : `<tr><td colspan="6">No students match the current search.</td></tr>`;
}

function compareStudents(first, second) {
  const modifier = currentSort.direction === "asc" ? 1 : -1;
  const firstValue = first[currentSort.key];
  const secondValue = second[currentSort.key];

  if (typeof firstValue === "number") {
    return (firstValue - secondValue) * modifier;
  }

  return String(firstValue).localeCompare(String(secondValue)) * modifier;
}

function studentRowTemplate(student) {
  return `
    <tr>
      <td>${student.id}</td>
      <td><strong>${student.name}</strong></td>
      <td>${student.department}</td>
      <td>${student.gpa.toFixed(2)}</td>
      <td>${student.email}</td>
      <td>
        <div class="row-actions">
          <button class="action-button" data-action="edit" data-id="${student.id}">Edit</button>
          <button class="action-button danger" data-action="delete" data-id="${student.id}">Delete</button>
        </div>
      </td>
    </tr>
  `;
}

function updateSort(key) {
  if (currentSort.key === key) {
    currentSort.direction = currentSort.direction === "asc" ? "desc" : "asc";
  } else {
    currentSort = { key, direction: "asc" };
  }

  renderStudentTable();
}

function handleTableAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  if (button.dataset.action === "edit") {
    loadStudentForEditing(id);
  }

  if (button.dataset.action === "delete") {
    deleteStudent(id);
  }
}

function handleAddStudent(event) {
  event.preventDefault();
  const formData = readStudentForm(elements.addStudentForm);

  if (!validateStudentForm(elements.addStudentForm, formData)) return;

  const newStudent = {
    id: getNextStudentId(),
    ...formData,
    gpa: Number(formData.gpa),
  };

  students.push(newStudent);
  activities.unshift(`${newStudent.name} was added to ${newStudent.department}`);
  elements.addStudentForm.reset();
  renderAll();
  showToast("Student record added.");
  showPage("students");
}

function loadStudentForEditing(id) {
  const student = students.find((item) => item.id === id);
  if (!student) return;

  elements.editStudentForm.id.value = student.id;
  elements.editStudentForm.elements.id.value = student.id;
  elements.editStudentForm.elements.name.value = student.name;
  elements.editStudentForm.elements.email.value = student.email;
  elements.editStudentForm.elements.department.value = student.department;
  elements.editStudentForm.elements.gpa.value = student.gpa;
  clearFormErrors(elements.editStudentForm);
  showPage("edit");
}

function handleEditStudent(event) {
  event.preventDefault();
  const formData = readStudentForm(elements.editStudentForm);

  if (!validateStudentForm(elements.editStudentForm, formData)) return;

  const id = Number(elements.editStudentForm.elements.id.value);
  students = students.map((student) =>
    student.id === id ? { id, ...formData, gpa: Number(formData.gpa) } : student
  );
  activities.unshift(`${formData.name}'s record was updated`);
  renderAll();
  showToast("Student record updated.");
  showPage("students");
}

function deleteStudent(id) {
  const student = students.find((item) => item.id === id);
  if (!student) return;

  students = students.filter((item) => item.id !== id);
  activities.unshift(`${student.name}'s record was deleted`);
  renderAll();
  showToast("Student record deleted.");
}

function readStudentForm(form) {
  return {
    name: form.elements.name.value.trim(),
    email: form.elements.email.value.trim(),
    department: form.elements.department.value,
    gpa: form.elements.gpa.value,
  };
}

function validateStudentForm(form, data) {
  clearFormErrors(form);
  let isValid = true;

  if (!data.name) {
    setFieldError(form.elements.name, "Name is required.");
    isValid = false;
  }

  if (!data.email) {
    setFieldError(form.elements.email, "Email is required.");
    isValid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    setFieldError(form.elements.email, "Enter a valid email address.");
    isValid = false;
  }

  if (!data.department) {
    setFieldError(form.elements.department, "Department is required.");
    isValid = false;
  }

  const gpa = Number(data.gpa);
  if (data.gpa === "") {
    setFieldError(form.elements.gpa, "GPA is required.");
    isValid = false;
  } else if (Number.isNaN(gpa) || gpa < 0 || gpa > 4) {
    setFieldError(form.elements.gpa, "GPA must be between 0.00 and 4.00.");
    isValid = false;
  }

  return isValid;
}

function setFieldError(input, message) {
  input.closest(".field-group").querySelector(".field-error").textContent = message;
}

function clearFormErrors(form) {
  form.querySelectorAll(".field-error").forEach((error) => {
    error.textContent = "";
  });
}

function getNextStudentId() {
  return Math.max(...students.map((student) => student.id)) + 1;
}

function countByDepartment() {
  return students.reduce((totals, student) => {
    totals[student.department] = (totals[student.department] || 0) + 1;
    return totals;
  }, {});
}

function getGpaBands() {
  return students.reduce(
    (bands, student) => {
      if (student.gpa >= 3.7) bands["3.70 - 4.00"] += 1;
      else if (student.gpa >= 3.0) bands["3.00 - 3.69"] += 1;
      else if (student.gpa >= 2.0) bands["2.00 - 2.99"] += 1;
      else bands["Below 2.00"] += 1;
      return bands;
    },
    { "3.70 - 4.00": 0, "3.00 - 3.69": 0, "2.00 - 2.99": 0, "Below 2.00": 0 }
  );
}

function renderCharts() {
  const departmentTotals = countByDepartment();
  const gpaBands = getGpaBands();

  destroyCharts();
  if (!window.Chart) {
    renderFallbackCharts(departmentTotals, gpaBands);
    return;
  }

  charts.department = new Chart(document.querySelector("#departmentChart"), {
    type: "doughnut",
    data: {
      labels: Object.keys(departmentTotals),
      datasets: [
        {
          data: Object.values(departmentTotals),
          backgroundColor: ["#0f5e7a", "#b68b2f", "#17855b", "#7c3aed", "#c2410c", "#475569"],
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: "bottom" } },
    },
  });

  charts.gpa = new Chart(document.querySelector("#gpaChart"), {
    type: "bar",
    data: {
      labels: Object.keys(gpaBands),
      datasets: [
        {
          label: "Students",
          data: Object.values(gpaBands),
          backgroundColor: "#0f5e7a",
          borderRadius: 8,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
      plugins: { legend: { display: false } },
    },
  });
}

function destroyCharts() {
  Object.values(charts).forEach((chart) => chart.destroy());
  charts = {};
}

function renderFallbackCharts(departmentTotals, gpaBands) {
  drawFallbackBarChart(document.querySelector("#departmentChart"), departmentTotals, "Students");
  drawFallbackBarChart(document.querySelector("#gpaChart"), gpaBands, "Count");
}

function drawFallbackBarChart(canvas, data, label) {
  const context = canvas.getContext("2d");
  const width = canvas.clientWidth || 520;
  const height = canvas.clientHeight || 320;
  const ratio = window.devicePixelRatio || 1;
  const entries = Object.entries(data);
  const maxValue = Math.max(...entries.map(([, value]) => value), 1);
  const padding = 42;
  const barGap = 14;
  const barWidth = Math.max(24, (width - padding * 2 - barGap * (entries.length - 1)) / entries.length);

  canvas.width = width * ratio;
  canvas.height = height * ratio;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#172033";
  context.font = "700 13px Inter, Arial, sans-serif";
  context.fillText(label, padding, 24);

  entries.forEach(([name, value], index) => {
    const x = padding + index * (barWidth + barGap);
    const barHeight = (value / maxValue) * (height - 120);
    const y = height - 58 - barHeight;

    context.fillStyle = ["#0f5e7a", "#b68b2f", "#17855b", "#7c3aed", "#c2410c", "#475569"][index % 6];
    context.fillRect(x, y, barWidth, barHeight);
    context.fillStyle = "#172033";
    context.font = "700 12px Inter, Arial, sans-serif";
    context.fillText(String(value), x + barWidth / 2 - 4, y - 8);
    context.save();
    context.translate(x + 4, height - 38);
    context.rotate(-0.55);
    context.font = "600 11px Inter, Arial, sans-serif";
    context.fillStyle = "#687386";
    context.fillText(name, 0, 0);
    context.restore();
  });
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  window.setTimeout(() => elements.toast.classList.remove("show"), 2200);
}

init();
