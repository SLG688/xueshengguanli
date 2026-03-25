const STORAGE_KEY_STUDENTS = "student-management-data-v1";
const STORAGE_KEY_USERS = "student-management-users-v1";
const STORAGE_KEY_SESSION = "student-management-session-v1";
const STORAGE_KEY_COURSES = "student-management-courses-v1";
const STORAGE_KEY_ENROLLMENTS = "student-management-enrollments-v1";
const STORAGE_KEY_NOTICES = "student-management-notices-v1";
const STORAGE_KEY_ATTENDANCE = "student-management-attendance-v1";

const ROLE_ADMIN = "admin";
const ROLE_TEACHER = "teacher";
const ROLE_STUDENT = "student";

const DEFAULT_USERS = [
  {
    username: "admin",
    password: "admin123",
    role: ROLE_ADMIN,
    name: "系统管理员",
  },
  {
    username: "t01",
    password: "123456",
    role: ROLE_TEACHER,
    name: "张老师",
    className: "软件工程 1 班",
  },
  {
    username: "s01",
    password: "123456",
    role: ROLE_STUDENT,
    name: "学生小明",
    studentId: "20260001",
  },
];

const DEFAULT_STUDENTS = [
  {
    studentId: "20260001",
    name: "学生小明",
    gender: "男",
    age: 19,
    className: "软件工程 1 班",
    major: "软件工程",
    college: "计算机学院",
    dorm: "一公寓 3-402",
    phone: "13800000001",
  },
  {
    studentId: "20260002",
    name: "学生小红",
    gender: "女",
    age: 20,
    className: "计算机科学 2 班",
    major: "计算机科学与技术",
    college: "计算机学院",
    dorm: "二公寓 5-308",
    phone: "13800000002",
  },
  {
    studentId: "20260003",
    name: "学生小刚",
    gender: "男",
    age: 18,
    className: "网络工程 1 班",
    major: "网络工程",
    college: "计算机学院",
    dorm: "三公寓 1-206",
    phone: "13800000003",
  },
  {
    studentId: "20260004",
    name: "学生小青",
    gender: "女",
    age: 19,
    className: "软件工程 2 班",
    major: "软件工程",
    college: "计算机学院",
    dorm: "一公寓 4-105",
    phone: "13800000004",
  },
  {
    studentId: "20260005",
    name: "学生小华",
    gender: "男",
    age: 21,
    className: "信息管理 1 班",
    major: "信息管理与信息系统",
    college: "管理学院",
    dorm: "四公寓 2-210",
    phone: "13800000005",
  },
  {
    studentId: "20260006",
    name: "学生小雨",
    gender: "女",
    age: 20,
    className: "会计学 1 班",
    major: "会计学",
    college: "经济管理学院",
    dorm: "五公寓 6-318",
    phone: "13800000006",
  },
];

const DEFAULT_COURSES = [
  {
    id: "CS101",
    name: "程序设计基础",
    credit: 3,
    teacher: "张老师",
    time: "周一第1-2节",
    location: "教一 201",
  },
  {
    id: "CS201",
    name: "数据结构",
    credit: 4,
    teacher: "王老师",
    time: "周三第3-4节",
    location: "教一 305",
  },
  {
    id: "MA101",
    name: "高等数学",
    credit: 4,
    teacher: "李老师",
    time: "周二第1-2节",
    location: "教二 102",
  },
  {
    id: "OS301",
    name: "操作系统",
    credit: 3,
    teacher: "赵老师",
    time: "周四第3-4节",
    location: "教一 402",
  },
  {
    id: "NET210",
    name: "计算机网络",
    credit: 3,
    teacher: "钱老师",
    time: "周五第1-2节",
    location: "教一 306",
  },
  {
    id: "ACC101",
    name: "基础会计学",
    credit: 3,
    teacher: "周老师",
    time: "周二第3-4节",
    location: "商学楼 203",
  },
];

const DEFAULT_ENROLLMENTS = [
  { studentId: "20260001", courseId: "CS101", grade: null },
  { studentId: "20260001", courseId: "MA101", grade: null },
  { studentId: "20260001", courseId: "NET210", grade: null },
  { studentId: "20260002", courseId: "CS101", grade: null },
  { studentId: "20260002", courseId: "CS201", grade: null },
  { studentId: "20260003", courseId: "CS201", grade: null },
  { studentId: "20260003", courseId: "NET210", grade: null },
  { studentId: "20260004", courseId: "CS101", grade: null },
  { studentId: "20260004", courseId: "OS301", grade: null },
  { studentId: "20260005", courseId: "MA101", grade: null },
  { studentId: "20260005", courseId: "NET210", grade: null },
  { studentId: "20260006", courseId: "ACC101", grade: null },
];

const DEFAULT_NOTICES = [
  {
    id: 1,
    title: "期末考试安排通知",
    target: "all",
    content:
      "本学期所有课程的期末考试将于下个月进行，具体时间和地点请关注后续详细安排。",
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 3,
    publisherName: "教务处",
  },
  {
    id: 2,
    title: "选课提醒",
    target: "student",
    content: "下周一 0 点起开放下学期课程选课，请同学们提前查看培养方案合理安排。",
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 1,
    publisherName: "系统管理员",
  },
  {
    id: 3,
    title: "教师会议通知",
    target: "teacher",
    content: "本周五下午三点在行政楼 301 召开全体教师教学研讨会，请准时参加。",
    createdAt: Date.now() - 1000 * 60 * 60 * 5,
    publisherName: "教务处",
  },
];

const DEFAULT_ATTENDANCE = [
  {
    id: 1,
    studentId: "20260001",
    courseId: "CS101",
    date: "2026-03-01",
    status: "正常",
  },
  {
    id: 2,
    studentId: "20260001",
    courseId: "MA101",
    date: "2026-03-02",
    status: "迟到",
  },
  {
    id: 3,
    studentId: "20260002",
    courseId: "CS101",
    date: "2026-03-01",
    status: "正常",
  },
  {
    id: 4,
    studentId: "20260002",
    courseId: "CS201",
    date: "2026-03-03",
    status: "旷课",
  },
  {
    id: 5,
    studentId: "20260003",
    courseId: "CS201",
    date: "2026-03-02",
    status: "早退",
  },
  {
    id: 6,
    studentId: "20260006",
    courseId: "ACC101",
    date: "2026-03-01",
    status: "正常",
  },
];

let students = [];
let filteredStudents = [];
let currentSort = { key: null, direction: "asc" };
let users = [];
let currentUser = null;
let courses = [];
let enrollments = [];
let notices = [];
let attendanceRecords = [];

const loginView = document.getElementById("login-view");
const appView = document.getElementById("app-view");

const loginForm = document.getElementById("login-form");
const loginUsernameInput = document.getElementById("login-username");
const loginPasswordInput = document.getElementById("login-password");
const loginRoleSelect = document.getElementById("login-role");

const currentUserNameEl = document.getElementById("current-user-name");
const currentUserRoleTagEl = document.getElementById("current-user-role-tag");
const logoutBtn = document.getElementById("logoutBtn");

const studentSectionTitle = document.getElementById("student-section-title");
const studentSectionDesc = document.getElementById("student-section-desc");

const form = document.getElementById("student-form");
const studentIdInput = document.getElementById("studentId");
const nameInput = document.getElementById("name");
const genderInput = document.getElementById("gender");
const ageInput = document.getElementById("age");
const classNameInput = document.getElementById("className");
const majorInput = document.getElementById("major");
const dormInput = document.getElementById("dorm");
const phoneInput = document.getElementById("phone");

const saveBtn = document.getElementById("saveBtn");
const resetBtn = document.getElementById("resetBtn");

const tbody = document.getElementById("student-tbody");
const emptyTip = document.getElementById("empty-tip");

const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const clearAllBtn = document.getElementById("clearAllBtn");

const navButtons = document.querySelectorAll(".nav-btn");

const courseForm = document.getElementById("course-form");
const courseIdInput = document.getElementById("courseId");
const courseNameInput = document.getElementById("courseName");
const courseCreditInput = document.getElementById("courseCredit");
const courseTeacherInput = document.getElementById("courseTeacher");
const courseTimeInput = document.getElementById("courseTime");
const courseLocationInput = document.getElementById("courseLocation");
const courseSaveBtn = document.getElementById("courseSaveBtn");
const courseResetBtn = document.getElementById("courseResetBtn");
const courseTbody = document.getElementById("course-tbody");
const courseEmptyTip = document.getElementById("course-empty-tip");

const creditStudentIdInput = document.getElementById("credit-student-id");
const creditQueryBtn = document.getElementById("creditQueryBtn");
const creditSummaryEl = document.getElementById("credit-summary");

const timetableContentEl = document.getElementById("timetable-content");

const noticeForm = document.getElementById("notice-form");
const noticeTitleInput = document.getElementById("notice-title");
const noticeTargetSelect = document.getElementById("notice-target");
const noticeContentInput = document.getElementById("notice-content");
const noticeSaveBtn = document.getElementById("noticeSaveBtn");
const noticeResetBtn = document.getElementById("noticeResetBtn");
const noticeListEl = document.getElementById("notice-list");

const statsMajorEl = document.getElementById("stats-major");
const statsDormEl = document.getElementById("stats-dorm");

const dormTbody = document.getElementById("dorm-tbody");

const attendStudentIdInput = document.getElementById("attend-student-id");
const attendCourseIdInput = document.getElementById("attend-course-id");
const attendQueryBtn = document.getElementById("attendQueryBtn");
const attendanceTbody = document.getElementById("attendance-tbody");

const filterCollegeInput = document.getElementById("filterCollege");
const filterMajorInput = document.getElementById("filterMajor");

function loadStudentsFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_STUDENTS);
    if (!raw) {
      students = [...DEFAULT_STUDENTS];
    } else {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        students = parsed;
      } else {
        students = [...DEFAULT_STUDENTS];
      }
    }
  } catch (e) {
    console.error("加载学生数据失败：", e);
    students = [...DEFAULT_STUDENTS];
  }
  if (!students.length) {
    students = [...DEFAULT_STUDENTS];
    saveStudentsToStorage();
  }
  filteredStudents = [...students];
}

function saveStudentsToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY_STUDENTS, JSON.stringify(students));
  } catch (e) {
    console.error("保存学生数据失败：", e);
    alert("保存学生数据到浏览器失败，请检查浏览器是否允许使用 localStorage。");
  }
}

function loadCoursesFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_COURSES);
    if (!raw) {
      courses = [...DEFAULT_COURSES];
    } else {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        courses = parsed;
      } else {
        courses = [...DEFAULT_COURSES];
      }
    }
  } catch (e) {
    console.error("加载课程数据失败：", e);
    courses = [...DEFAULT_COURSES];
  }
  if (!courses.length) {
    courses = [...DEFAULT_COURSES];
    saveCoursesToStorage();
  }
}

function saveCoursesToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY_COURSES, JSON.stringify(courses));
  } catch (e) {
    console.error("保存课程数据失败：", e);
  }
}

function loadEnrollmentsFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ENROLLMENTS);
    if (!raw) {
      enrollments = [...DEFAULT_ENROLLMENTS];
    } else {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        enrollments = parsed;
      } else {
        enrollments = [...DEFAULT_ENROLLMENTS];
      }
    }
  } catch (e) {
    console.error("加载选课数据失败：", e);
    enrollments = [...DEFAULT_ENROLLMENTS];
  }
  if (!enrollments.length) {
    enrollments = [...DEFAULT_ENROLLMENTS];
    saveEnrollmentsToStorage();
  }
}

function loadAttendanceFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ATTENDANCE);
    if (!raw) {
      attendanceRecords = [...DEFAULT_ATTENDANCE];
    } else {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        attendanceRecords = parsed;
      } else {
        attendanceRecords = [...DEFAULT_ATTENDANCE];
      }
    }
  } catch (e) {
    console.error("加载出勤数据失败：", e);
    attendanceRecords = [...DEFAULT_ATTENDANCE];
  }
  if (!attendanceRecords.length) {
    attendanceRecords = [...DEFAULT_ATTENDANCE];
    localStorage.setItem(STORAGE_KEY_ATTENDANCE, JSON.stringify(attendanceRecords));
  }
}

function saveEnrollmentsToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY_ENROLLMENTS, JSON.stringify(enrollments));
  } catch (e) {
    console.error("保存选课数据失败：", e);
  }
}

function loadNoticesFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_NOTICES);
    if (!raw) {
      notices = [...DEFAULT_NOTICES];
    } else {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        notices = parsed;
      } else {
        notices = [...DEFAULT_NOTICES];
      }
    }
  } catch (e) {
    console.error("加载公告数据失败：", e);
    notices = [...DEFAULT_NOTICES];
  }
  if (!notices.length) {
    notices = [...DEFAULT_NOTICES];
    saveNoticesToStorage();
  }
}

function saveNoticesToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY_NOTICES, JSON.stringify(notices));
  } catch (e) {
    console.error("保存公告数据失败：", e);
  }
}

function loadUsersFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_USERS);
    if (!raw) {
      users = [...DEFAULT_USERS];
      localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
    } else {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) {
        users = parsed;
      } else {
        users = [...DEFAULT_USERS];
      }
    }

    // 确保默认账号（尤其是 admin/admin123）始终存在并被重置为默认密码
    DEFAULT_USERS.forEach((defUser) => {
      const idx = users.findIndex((u) => u.username === defUser.username);
      if (idx === -1) {
        users.push({ ...defUser });
      } else {
        users[idx] = { ...users[idx], ...defUser };
      }
    });

    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
  } catch (e) {
    console.error("加载用户数据失败：", e);
    users = [...DEFAULT_USERS];
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
  }
}

function saveSession() {
  if (!currentUser) {
    localStorage.removeItem(STORAGE_KEY_SESSION);
    return;
  }
  localStorage.setItem(
    STORAGE_KEY_SESSION,
    JSON.stringify({
      username: currentUser.username,
      role: currentUser.role,
    })
  );
}

function restoreSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SESSION);
    if (!raw) return;
    const session = JSON.parse(raw);
    if (!session || !session.username) return;
    const user = users.find(
      (u) => u.username === session.username && u.role === session.role
    );
    if (user) {
      currentUser = user;
      enterApp();
    }
  } catch (e) {
    console.error("恢复登录状态失败：", e);
  }
}

function translateRole(role) {
  if (role === ROLE_ADMIN) return "管理员";
  if (role === ROLE_TEACHER) return "教师";
  if (role === ROLE_STUDENT) return "学生";
  return "-";
}

function updateUserBar() {
  if (!currentUser) {
    currentUserNameEl.textContent = "未登录";
    currentUserRoleTagEl.textContent = "-";
    return;
  }
  currentUserNameEl.textContent = `${currentUser.name || currentUser.username}`;
  currentUserRoleTagEl.textContent = translateRole(currentUser.role);
}

function updatePermissionsLayout() {
  if (!currentUser) return;
  const role = currentUser.role;

  if (role === ROLE_ADMIN) {
    studentSectionTitle.textContent = "学生管理（管理员）";
    studentSectionDesc.textContent =
      "管理员可以新增、编辑、删除学生信息，并可清空所有学生数据。";
    clearAllBtn.style.display = "inline-flex";
    saveBtn.disabled = false;
    resetBtn.disabled = false;
    studentIdInput.disabled = false;
    nameInput.disabled = false;
    genderInput.disabled = false;
    ageInput.disabled = false;
    classNameInput.disabled = false;
    majorInput.disabled = false;
    dormInput.disabled = false;
    phoneInput.disabled = false;

    courseSaveBtn.disabled = false;
    courseResetBtn.disabled = false;
  } else if (role === ROLE_TEACHER) {
    studentSectionTitle.textContent = "学生管理（教师）";
    studentSectionDesc.textContent =
      "教师可以查看所有学生并编辑学生信息，但不能删除或清空所有数据。";
    clearAllBtn.style.display = "none";
    saveBtn.disabled = false;
    resetBtn.disabled = false;
    studentIdInput.disabled = false;
    nameInput.disabled = false;
    genderInput.disabled = false;
    ageInput.disabled = false;
    classNameInput.disabled = false;
    majorInput.disabled = false;
    dormInput.disabled = false;
    phoneInput.disabled = false;

    courseSaveBtn.disabled = false;
    courseResetBtn.disabled = false;
  } else if (role === ROLE_STUDENT) {
    studentSectionTitle.textContent = "我的信息（学生）";
    studentSectionDesc.textContent =
      "学生只能查看自己的基本信息，并维护自己的联系信息。";
    clearAllBtn.style.display = "none";
    saveBtn.disabled = false;
    resetBtn.disabled = true;
    studentIdInput.disabled = true;
    nameInput.disabled = true;
    genderInput.disabled = true;
    ageInput.disabled = true;
    classNameInput.disabled = true;
    majorInput.disabled = true;
    dormInput.disabled = true;
    courseSaveBtn.disabled = true;
    courseResetBtn.disabled = true;
  }
}

function getFormData() {
  return {
    studentId: studentIdInput.value.trim(),
    name: nameInput.value.trim(),
    gender: genderInput.value || "",
    age: ageInput.value ? Number(ageInput.value) : "",
    className: classNameInput.value.trim(),
    major: majorInput.value.trim(),
    college: "", // 学院在当前表单中可选扩展，这里先留空或后续在管理界面中维护
    dorm: dormInput.value.trim(),
    phone: phoneInput.value.trim(),
  };
}

function validateForm(data) {
  if (!data.studentId) {
    alert("学号不能为空！");
    return false;
  }
  if (!data.name) {
    alert("姓名不能为空！");
    return false;
  }
  if (data.age !== "" && (isNaN(data.age) || data.age <= 0 || data.age > 150)) {
    alert("请输入有效的年龄（1-150）。");
    return false;
  }
  return true;
}

function upsertStudent(data) {
  if (!currentUser) {
    alert("请先登录后再进行操作。");
    return;
  }
  if (currentUser.role === ROLE_STUDENT) {
    if (data.studentId !== currentUser.studentId) {
      alert("学生只能维护自己的个人信息。");
      return;
    }
  }
  if (currentUser.role === ROLE_TEACHER) {
    const indexExist = students.findIndex(
      (s) => s.studentId === data.studentId
    );
    if (indexExist === -1) {
      alert("教师不能新增新的学生记录，只能编辑已有学生信息。");
      return;
    }
  }

  const index = students.findIndex((s) => s.studentId === data.studentId);
  if (index >= 0) {
    students[index] = { ...students[index], ...data };
  } else {
    students.push(data);
  }
}

function renderTable() {
  tbody.innerHTML = "";

  if (!filteredStudents.length) {
    emptyTip.style.display = "block";
    return;
  }

  emptyTip.style.display = "none";

  filteredStudents.forEach((s) => {
    const tr = document.createElement("tr");

    const tdId = document.createElement("td");
    tdId.textContent = s.studentId;
    tr.appendChild(tdId);

    const tdName = document.createElement("td");
    tdName.textContent = s.name;
    tr.appendChild(tdName);

    const tdGender = document.createElement("td");
    tdGender.textContent = s.gender || "-";
    tr.appendChild(tdGender);

    const tdAge = document.createElement("td");
    tdAge.textContent = s.age === "" ? "-" : s.age;
    tr.appendChild(tdAge);

    const tdClass = document.createElement("td");
    tdClass.textContent = s.className || "-";
    tr.appendChild(tdClass);

    const tdMajor = document.createElement("td");
    tdMajor.textContent = s.major || "-";
    tr.appendChild(tdMajor);

    const tdDorm = document.createElement("td");
    tdDorm.textContent = s.dorm || "-";
    tr.appendChild(tdDorm);

    const tdPhone = document.createElement("td");
    tdPhone.textContent = s.phone || "-";
    tr.appendChild(tdPhone);

    const tdActions = document.createElement("td");
    tdActions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.textContent = "编辑";
    editBtn.className = "btn";
    editBtn.addEventListener("click", () => fillFormForEdit(s.studentId));

    if (currentUser && currentUser.role === ROLE_ADMIN) {
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "删除";
      deleteBtn.className = "btn danger";
      deleteBtn.addEventListener("click", () => deleteStudent(s.studentId));
      tdActions.appendChild(editBtn);
      tdActions.appendChild(deleteBtn);
    } else {
      tdActions.appendChild(editBtn);
    }

    tr.appendChild(tdActions);

    tbody.appendChild(tr);
  });
}

function fillFormForEdit(studentId) {
  const s = students.find((item) => item.studentId === studentId);
  if (!s) return;

  studentIdInput.value = s.studentId;
  nameInput.value = s.name;
  genderInput.value = s.gender || "";
  ageInput.value = s.age === "" ? "" : s.age;
  classNameInput.value = s.className || "";
  majorInput.value = s.major || "";
  dormInput.value = s.dorm || "";
  phoneInput.value = s.phone || "";

  studentIdInput.focus();
}

function deleteStudent(studentId) {
  if (!currentUser) {
    alert("请先登录后再进行操作。");
    return;
  }
  if (currentUser.role !== ROLE_ADMIN) {
    alert("只有管理员可以删除学生信息。");
    return;
  }
  if (!confirm(`确定要删除学号为 ${studentId} 的学生吗？`)) {
    return;
  }
  students = students.filter((s) => s.studentId !== studentId);
  saveStudentsToStorage();
  applySearchAndSort();
}

function resetForm() {
  form.reset();
}

function applySearchAndSort() {
  const keyword = (searchInput.value || "").trim().toLowerCase();
  const filterCollege = (filterCollegeInput?.value || "").trim().toLowerCase();
  const filterMajor = (filterMajorInput?.value || "").trim().toLowerCase();

  let base = [...students];

  // 学生账号只查看自己的记录
  if (currentUser && currentUser.role === ROLE_STUDENT && currentUser.studentId) {
    base = base.filter((s) => s.studentId === currentUser.studentId);
  }

  filteredStudents = base.filter((s) => {
    const idMatch = (s.studentId || "").toLowerCase().includes(keyword);
    const nameMatch = (s.name || "").toLowerCase().includes(keyword);
    const keywordOk = !keyword || idMatch || nameMatch;

    const collegeOk =
      !filterCollege ||
      (s.college || "").toLowerCase().includes(filterCollege);
    const majorOk =
      !filterMajor || (s.major || "").toLowerCase().includes(filterMajor);

    return keywordOk && collegeOk && majorOk;
  });

  if (currentSort.key) {
    const { key, direction } = currentSort;
    filteredStudents.sort((a, b) => {
      const va = a[key] ?? "";
      const vb = b[key] ?? "";

      if (typeof va === "number" && typeof vb === "number") {
        return direction === "asc" ? va - vb : vb - va;
      }

      const sa = String(va).toLowerCase();
      const sb = String(vb).toLowerCase();

      if (sa < sb) return direction === "asc" ? -1 : 1;
      if (sa > sb) return direction === "asc" ? 1 : -1;
      return 0;
    });
  }

  renderTable();
}

function initSort() {
  const ths = document.querySelectorAll("th.sortable");
  ths.forEach((th) => {
    const key = th.dataset.key;
    th.addEventListener("click", () => {
      if (!key) return;
      if (currentSort.key === key) {
        currentSort.direction = currentSort.direction === "asc" ? "desc" : "asc";
      } else {
        currentSort.key = key;
        currentSort.direction = "asc";
      }
      applySearchAndSort();
    });
  });
}
function ensureStudentRecordForCurrentStudent() {
  if (!currentUser || currentUser.role !== ROLE_STUDENT) return;
  if (!currentUser.studentId) return;
  const exist = students.find((s) => s.studentId === currentUser.studentId);
  if (!exist) {
    students.push({
      studentId: currentUser.studentId,
      name: currentUser.name || currentUser.username,
      gender: "",
      age: "",
      className: "",
      major: "",
      college: "",
      dorm: "",
      phone: "",
    });
    saveStudentsToStorage();
  }
}

function getCourseFormData() {
  return {
    id: courseIdInput.value.trim(),
    name: courseNameInput.value.trim(),
    credit: courseCreditInput.value
      ? Number(courseCreditInput.value)
      : 0,
    teacher: courseTeacherInput.value.trim(),
    time: courseTimeInput.value.trim(),
    location: courseLocationInput.value.trim(),
  };
}

function validateCourseForm(data) {
  if (!data.id) {
    alert("课程编号不能为空！");
    return false;
  }
  if (!data.name) {
    alert("课程名称不能为空！");
    return false;
  }
  if (data.credit < 0) {
    alert("学分不能为负数。");
    return false;
  }
  return true;
}

function upsertCourse(data) {
  const index = courses.findIndex((c) => c.id === data.id);
  if (index >= 0) {
    courses[index] = { ...courses[index], ...data };
  } else {
    courses.push(data);
  }
}

function resetCourseForm() {
  courseForm.reset();
}

function isStudentEnrolled(studentId, courseId) {
  return enrollments.some(
    (e) => e.studentId === studentId && e.courseId === courseId
  );
}

function toggleEnrollmentForCurrentStudent(courseId) {
  if (!currentUser || currentUser.role !== ROLE_STUDENT) {
    alert("只有学生可以进行选课操作。");
    return;
  }
  if (!currentUser.studentId) {
    alert("当前学生账号未绑定学号，无法选课。");
    return;
  }
  const sid = currentUser.studentId;
  if (isStudentEnrolled(sid, courseId)) {
    enrollments = enrollments.filter(
      (e) => !(e.studentId === sid && e.courseId === courseId)
    );
  } else {
    enrollments.push({
      studentId: sid,
      courseId,
      grade: null,
    });
  }
  saveEnrollmentsToStorage();
  renderCourseTable();
  renderCreditSummary();
  renderTimetable();
}

function renderCourseTable() {
  courseTbody.innerHTML = "";

  if (!courses.length) {
    courseEmptyTip.style.display = "block";
    return;
  }
  courseEmptyTip.style.display = "none";

  courses.forEach((c) => {
    const tr = document.createElement("tr");

    const tdId = document.createElement("td");
    tdId.textContent = c.id;
    tr.appendChild(tdId);

    const tdName = document.createElement("td");
    tdName.textContent = c.name;
    tr.appendChild(tdName);

    const tdCredit = document.createElement("td");
    tdCredit.textContent = c.credit || 0;
    tr.appendChild(tdCredit);

    const tdTeacher = document.createElement("td");
    tdTeacher.textContent = c.teacher || "-";
    tr.appendChild(tdTeacher);

    const tdTime = document.createElement("td");
    tdTime.textContent = c.time || "-";
    tr.appendChild(tdTime);

    const tdLocation = document.createElement("td");
    tdLocation.textContent = c.location || "-";
    tr.appendChild(tdLocation);

    const tdActions = document.createElement("td");
    tdActions.className = "actions";

    if (currentUser && (currentUser.role === ROLE_ADMIN || currentUser.role === ROLE_TEACHER)) {
      const editBtn = document.createElement("button");
      editBtn.textContent = "编辑";
      editBtn.className = "btn";
      editBtn.addEventListener("click", () => {
        courseIdInput.value = c.id;
        courseNameInput.value = c.name;
        courseCreditInput.value = c.credit;
        courseTeacherInput.value = c.teacher || "";
        courseTimeInput.value = c.time || "";
        courseLocationInput.value = c.location || "";
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "删除";
      deleteBtn.className = "btn danger";
      deleteBtn.addEventListener("click", () => {
        if (!confirm(`确定要删除课程 ${c.id} - ${c.name} 吗？`)) return;
        courses = courses.filter((x) => x.id !== c.id);
        enrollments = enrollments.filter((e) => e.courseId !== c.id);
        saveCoursesToStorage();
        saveEnrollmentsToStorage();
        renderCourseTable();
        renderCreditSummary();
        renderTimetable();
      });

      tdActions.appendChild(editBtn);
      tdActions.appendChild(deleteBtn);
    }

    if (currentUser && currentUser.role === ROLE_STUDENT) {
      const enrolled = isStudentEnrolled(currentUser.studentId, c.id);
      const toggleBtn = document.createElement("button");
      toggleBtn.textContent = enrolled ? "退课" : "选课";
      toggleBtn.className = enrolled ? "btn danger" : "btn primary";
      toggleBtn.addEventListener("click", () =>
        toggleEnrollmentForCurrentStudent(c.id)
      );
      tdActions.appendChild(toggleBtn);
    }

    tr.appendChild(tdActions);
    courseTbody.appendChild(tr);
  });
}

function getEnrollmentsForStudent(studentId) {
  return enrollments.filter((e) => e.studentId === studentId);
}

function renderCreditSummary() {
  creditSummaryEl.innerHTML = "";

  if (!currentUser) {
    creditSummaryEl.textContent = "请先登录。";
    return;
  }

  const inputId = (creditStudentIdInput.value || "").trim();
  let targetStudentId = inputId;

  if (!targetStudentId) {
    if (currentUser.role === ROLE_STUDENT) {
      targetStudentId = currentUser.studentId || "";
    }
  }

  if (!targetStudentId) {
    if (currentUser.role === ROLE_ADMIN || currentUser.role === ROLE_TEACHER) {
      creditSummaryEl.textContent = "请输入学号进行查询。";
      return;
    }
  }

  const selectedEnrollments = getEnrollmentsForStudent(targetStudentId);
  if (!selectedEnrollments.length) {
    creditSummaryEl.textContent = "该学生暂无选课记录。";
    return;
  }

  let totalCredit = 0;

  const list = document.createElement("div");
  const table = document.createElement("table");
  table.style.width = "100%";
  table.style.borderCollapse = "collapse";

  const thead = document.createElement("thead");
  thead.innerHTML =
    "<tr><th>课程编号</th><th>课程名称</th><th>学分</th></tr>";
  table.appendChild(thead);

  const tbody = document.createElement("tbody");

  selectedEnrollments.forEach((en) => {
    const course = courses.find((c) => c.id === en.courseId);
    if (!course) return;
    const tr = document.createElement("tr");
    const tdId = document.createElement("td");
    tdId.textContent = course.id;
    const tdName = document.createElement("td");
    tdName.textContent = course.name;
    const tdCredit = document.createElement("td");
    tdCredit.textContent = course.credit || 0;
    totalCredit += course.credit || 0;

    tr.appendChild(tdId);
    tr.appendChild(tdName);
    tr.appendChild(tdCredit);
    tbody.appendChild(tr);
  });

  table.appendChild(tbody);
  list.appendChild(table);

  const summaryText = document.createElement("p");
  summaryText.style.marginTop = "8px";
  summaryText.textContent = `当前已选总学分：${totalCredit}`;

  creditSummaryEl.appendChild(list);
  creditSummaryEl.appendChild(summaryText);
}

function renderTimetable() {
  timetableContentEl.innerHTML = "";

  if (!currentUser) {
    timetableContentEl.textContent = "请先登录。";
    return;
  }

  // 学生查看个人课表
  if (currentUser.role === ROLE_STUDENT && currentUser.studentId) {
    const es = getEnrollmentsForStudent(currentUser.studentId);
    if (!es.length) {
      timetableContentEl.textContent = "暂无选课记录，无法生成课程表。";
      return;
    }

    const ul = document.createElement("ul");
    es.forEach((en) => {
      const course = courses.find((c) => c.id === en.courseId);
      if (!course) return;
      const li = document.createElement("li");
      li.textContent = `${course.time || "时间待定"}：${course.name}（${
        course.location || "地点待定"
      }）`;
      ul.appendChild(li);
    });

    timetableContentEl.appendChild(ul);
    return;
  }

  // 管理员 / 教师查看所有学生的课表概览
  if (currentUser.role === ROLE_ADMIN || currentUser.role === ROLE_TEACHER) {
    if (!students.length || !enrollments.length) {
      timetableContentEl.textContent = "暂无选课记录，无法生成课程表。";
      return;
    }

    const container = document.createElement("div");

    students.forEach((stu) => {
      const es = getEnrollmentsForStudent(stu.studentId);
      if (!es.length) return;
      const card = document.createElement("div");
      card.className = "notice-item";

      const header = document.createElement("div");
      header.className = "notice-item-header";

      const title = document.createElement("span");
      title.className = "notice-title";
      title.textContent = `${stu.name}（${stu.studentId}）`;

      const meta = document.createElement("span");
      meta.className = "notice-meta";
      meta.textContent = `${stu.className || ""} ${stu.major || ""}`;

      header.appendChild(title);
      header.appendChild(meta);

      const ul = document.createElement("ul");
      es.forEach((en) => {
        const course = courses.find((c) => c.id === en.courseId);
        if (!course) return;
        const li = document.createElement("li");
        li.textContent = `${course.time || "时间待定"}：${course.name}（${
          course.location || "地点待定"
        }）`;
        ul.appendChild(li);
      });

      card.appendChild(header);
      card.appendChild(ul);
      container.appendChild(card);
    });

    if (!container.children.length) {
      timetableContentEl.textContent = "暂无选课记录，无法生成课程表。";
      return;
    }

    timetableContentEl.appendChild(container);
    return;
  }

  timetableContentEl.textContent = "当前身份暂不支持查看课程表。";
}

function renderNotices() {
  noticeListEl.innerHTML = "";

  if (!notices.length) {
    noticeListEl.textContent = "暂无公告。";
    return;
  }

  const nowRole = currentUser ? currentUser.role : null;

  const visibleNotices = notices.filter((n) => {
    if (!nowRole) return false;
    if (n.target === "all") return true;
    return n.target === nowRole;
  });

  if (!visibleNotices.length) {
    noticeListEl.textContent = "当前身份暂无公告。";
    return;
  }

  visibleNotices
    .slice()
    .sort((a, b) => b.createdAt - a.createdAt)
    .forEach((n, index) => {
      const item = document.createElement("div");
      item.className = "notice-item";

      const header = document.createElement("div");
      header.className = "notice-item-header";

      const title = document.createElement("span");
      title.className = "notice-title";
      title.textContent = n.title;

      const meta = document.createElement("span");
      meta.className = "notice-meta";
      const date = new Date(n.createdAt);
      meta.textContent = `${date.toLocaleDateString()} ${date.toLocaleTimeString()} · ${
        n.publisherName || ""
      }`;

      header.appendChild(title);
      header.appendChild(meta);

      const content = document.createElement("div");
      content.className = "notice-content";
      content.textContent = n.content || "";

      item.appendChild(header);
      item.appendChild(content);

      if (currentUser && (currentUser.role === ROLE_ADMIN || currentUser.role === ROLE_TEACHER)) {
        const actions = document.createElement("div");
        actions.style.marginTop = "6px";

        const delBtn = document.createElement("button");
        delBtn.textContent = "删除";
        delBtn.className = "btn danger";
        delBtn.style.fontSize = "0.75rem";
        delBtn.addEventListener("click", () => {
          if (!confirm("确定要删除该公告吗？")) return;
          notices.splice(index, 1);
          saveNoticesToStorage();
          renderNotices();
        });

        actions.appendChild(delBtn);
        item.appendChild(actions);
      }

      noticeListEl.appendChild(item);
    });
}

function renderStats() {
  statsMajorEl.innerHTML = "";
  statsDormEl.innerHTML = "";

  if (!students.length) {
    statsMajorEl.textContent = "暂无学生数据。";
    statsDormEl.textContent = "暂无学生数据。";
    return;
  }

  const majorMap = {};
  const dormMap = {};

  students.forEach((s) => {
    const m = (s.major || "未填写").trim();
    const d = (s.dorm || "未填写").trim();
    majorMap[m] = (majorMap[m] || 0) + 1;
    dormMap[d] = (dormMap[d] || 0) + 1;
  });

  function buildStatsTable(map, container) {
    const table = document.createElement("table");
    table.className = "stats-table";
    const thead = document.createElement("thead");
    thead.innerHTML = "<tr><th>名称</th><th>人数</th></tr>";
    table.appendChild(thead);
    const tbody = document.createElement("tbody");

    Object.keys(map)
      .sort()
      .forEach((key) => {
        const tr = document.createElement("tr");
        const tdName = document.createElement("td");
        tdName.textContent = key;
        const tdCount = document.createElement("td");
        tdCount.textContent = map[key];
        tr.appendChild(tdName);
        tr.appendChild(tdCount);
        tbody.appendChild(tr);
      });

    table.appendChild(tbody);
    container.appendChild(table);
  }

  buildStatsTable(majorMap, statsMajorEl);
  buildStatsTable(dormMap, statsDormEl);
}

function renderDorms() {
  dormTbody.innerHTML = "";

  if (!students.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 3;
    td.textContent = "暂无学生数据。";
    tr.appendChild(td);
    dormTbody.appendChild(tr);
    return;
  }

  const dormMap = {};
  students.forEach((s) => {
    const d = (s.dorm || "未填写").trim();
    if (!dormMap[d]) dormMap[d] = [];
    dormMap[d].push(s);
  });

  Object.keys(dormMap)
    .sort()
    .forEach((dorm) => {
      const list = dormMap[dorm];
      const tr = document.createElement("tr");
      const tdDorm = document.createElement("td");
      tdDorm.textContent = dorm;
      const tdCount = document.createElement("td");
      tdCount.textContent = list.length;
      const tdNames = document.createElement("td");
      tdNames.textContent = list
        .map((s) => `${s.name}（${s.studentId}）`)
        .join("，");
      tr.appendChild(tdDorm);
      tr.appendChild(tdCount);
      tr.appendChild(tdNames);
      dormTbody.appendChild(tr);
    });
}

function renderAttendance() {
  attendanceTbody.innerHTML = "";

  if (!currentUser) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 5;
    td.textContent = "请先登录。";
    tr.appendChild(td);
    attendanceTbody.appendChild(tr);
    return;
  }

  const inputSid = (attendStudentIdInput.value || "").trim();
  const inputCid = (attendCourseIdInput.value || "").trim();

  let records = [...attendanceRecords];

  if (currentUser.role === ROLE_STUDENT && currentUser.studentId) {
    records = records.filter((r) => r.studentId === currentUser.studentId);
  } else if (inputSid) {
    records = records.filter((r) => r.studentId === inputSid);
  }

  if (inputCid) {
    records = records.filter((r) => r.courseId === inputCid);
  }

  if (!records.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 5;
    td.textContent = "暂无出勤记录。";
    tr.appendChild(td);
    attendanceTbody.appendChild(tr);
    return;
  }

  records
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .forEach((r) => {
      const stu = students.find((s) => s.studentId === r.studentId);
      const course = courses.find((c) => c.id === r.courseId);
      const tr = document.createElement("tr");
      const tdDate = document.createElement("td");
      tdDate.textContent = r.date;
      const tdSid = document.createElement("td");
      tdSid.textContent = r.studentId;
      const tdName = document.createElement("td");
      tdName.textContent = stu ? stu.name : "-";
      const tdCourse = document.createElement("td");
      tdCourse.textContent = course ? course.name : r.courseId;
      const tdStatus = document.createElement("td");
      tdStatus.textContent = r.status;
      tr.appendChild(tdDate);
      tr.appendChild(tdSid);
      tr.appendChild(tdName);
      tr.appendChild(tdCourse);
      tr.appendChild(tdStatus);
      attendanceTbody.appendChild(tr);
    });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentUser) {
    alert("请先登录后再进行操作。");
    return;
  }
  const data = getFormData();
  if (!validateForm(data)) return;

  const exist = students.find(
    (s) => s.studentId === data.studentId && s.name !== data.name
  );
  if (exist) {
    const ok = confirm(
      "已存在相同学号的其他姓名记录，继续保存将覆盖该学号的学生信息，是否继续？"
    );
    if (!ok) return;
  }

  upsertStudent(data);
  saveStudentsToStorage();
  applySearchAndSort();
  resetForm();
});

resetBtn.addEventListener("click", () => {
  resetForm();
});

searchInput.addEventListener("input", () => {
  applySearchAndSort();
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  applySearchAndSort();
  searchInput.focus();
});

clearAllBtn.addEventListener("click", () => {
  if (!currentUser || currentUser.role !== ROLE_ADMIN) {
    alert("只有管理员可以清空所有学生数据。");
    return;
  }
  if (!students.length) return;
  if (!confirm("确定要清空所有学生数据吗？该操作不可恢复。")) {
    return;
  }
  students = [];
  saveStudentsToStorage();
  applySearchAndSort();
});

courseForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentUser || (currentUser.role !== ROLE_ADMIN && currentUser.role !== ROLE_TEACHER)) {
    alert("只有管理员或教师可以维护课程信息。");
    return;
  }
  const data = getCourseFormData();
  if (!validateCourseForm(data)) return;
  upsertCourse(data);
  saveCoursesToStorage();
  renderCourseTable();
  resetCourseForm();
});

courseResetBtn.addEventListener("click", () => {
  resetCourseForm();
});

creditQueryBtn.addEventListener("click", () => {
  renderCreditSummary();
});

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.target;
    document
      .querySelectorAll("#app-view > section[id$='section']")
      .forEach((sec) => {
        if (sec.id === target) {
          sec.classList.remove("section-hidden");
          sec.classList.add("section-visible");
        } else {
          sec.classList.remove("section-visible");
          sec.classList.add("section-hidden");
        }
      });

    navButtons.forEach((b) => b.classList.remove("primary"));
    btn.classList.add("primary");

    if (target === "course-section") {
      renderCourseTable();
    } else if (target === "credit-section") {
      renderCreditSummary();
    } else if (target === "timetable-section") {
      renderTimetable();
    } else if (target === "notice-section") {
      renderNotices();
    } else if (target === "stats-section") {
      renderStats();
    } else if (target === "dorm-section") {
      renderDorms();
    } else if (target === "attendance-section") {
      renderAttendance();
    }
  });
});

noticeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentUser || (currentUser.role !== ROLE_ADMIN && currentUser.role !== ROLE_TEACHER)) {
    alert("只有管理员或教师可以发布公告。");
    return;
  }
  const title = noticeTitleInput.value.trim();
  const target = noticeTargetSelect.value || "all";
  const content = noticeContentInput.value.trim();
  if (!title) {
    alert("公告标题不能为空。");
    return;
  }
  const notice = {
    id: Date.now(),
    title,
    target,
    content,
    createdAt: Date.now(),
    publisherName: currentUser.name || currentUser.username,
  };
  notices.push(notice);
  saveNoticesToStorage();
  renderNotices();
  noticeForm.reset();
});

noticeResetBtn.addEventListener("click", () => {
  noticeForm.reset();
});

attendQueryBtn.addEventListener("click", () => {
  renderAttendance();
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = loginUsernameInput.value.trim();
  const password = loginPasswordInput.value;
  const role = loginRoleSelect.value;

  if (!username || !password) {
    alert("请输入账号和密码。");
    return;
  }

  let candidateUsers = users;
  if (role) {
    candidateUsers = users.filter((u) => u.role === role);
  }

  const user = candidateUsers.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    alert("账号或密码不正确，或身份选择错误。");
    return;
  }

  currentUser = user;
  saveSession();
  enterApp();
});

logoutBtn.addEventListener("click", () => {
  currentUser = null;
  saveSession();
  appView.classList.add("hidden");
  loginView.classList.remove("hidden");
  loginPasswordInput.value = "";
});

function enterApp() {
  loginView.classList.add("hidden");
  appView.classList.remove("hidden");
  updateUserBar();
  updatePermissionsLayout();
  ensureStudentRecordForCurrentStudent();
  applySearchAndSort();
  renderCourseTable();
  renderCreditSummary();
  renderTimetable();
  renderNotices();
  renderStats();
  renderDorms();
  renderAttendance();
}

function init() {
  loadStudentsFromStorage();
  loadUsersFromStorage();
  loadCoursesFromStorage();
  loadEnrollmentsFromStorage();
  loadNoticesFromStorage();
  loadAttendanceFromStorage();
  initSort();
  applySearchAndSort();
  restoreSession();
}

init();

