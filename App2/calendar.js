const monthTitle = document.querySelector("#month-title");
const calendarGrid = document.querySelector("#calendar-grid");
const selectedDateTitle = document.querySelector("#selected-date-title");
const eventList = document.querySelector("#event-list");
const emptyEvents = document.querySelector("#empty-events");
const calendarMessage = document.querySelector("#calendar-message");

const menuButton = document.querySelector("#menu-button");
const closeMenuButton = document.querySelector("#close-menu-button");
const sideMenu = document.querySelector("#side-menu");
const menuOverlay = document.querySelector("#menu-overlay");

const prevMonthButton = document.querySelector("#prev-month-button");
const nextMonthButton = document.querySelector("#next-month-button");
const todayButton = document.querySelector("#today-button");
const addEventButton = document.querySelector("#add-event-button");

const settingsButton = document.querySelector("#settings-button");
const logoutButton = document.querySelector("#logout-button");
const deleteAccountButton = document.querySelector("#delete-account-button");
const deleteDialog = document.querySelector("#delete-dialog");
const cancelDeleteButton = document.querySelector("#cancel-delete-button");
const confirmDeleteButton = document.querySelector("#confirm-delete-button");
const deleteMessage = document.querySelector("#delete-message");

const today = new Date();
let displayedYear = today.getFullYear();
let displayedMonth = today.getMonth();
let selectedDate = new Date(today);

// Firebaseとつなぐまでの試し用。
// リロードすると消えるけど、あとで本当の保存に置き換える。
let events = [];

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isSameDate(a, b) {
  return dateKey(a) === dateKey(b);
}

function setCalendarMessage(text) {
  calendarMessage.textContent = text;
}

function renderCalendar() {
  monthTitle.textContent = `${displayedYear}年 ${displayedMonth + 1}月`;
  calendarGrid.innerHTML = "";

  const firstDay = new Date(displayedYear, displayedMonth, 1);
  const lastDate = new Date(displayedYear, displayedMonth + 1, 0).getDate();
  const firstWeekday = firstDay.getDay();

  for (let i = 0; i < firstWeekday; i++) {
    const blank = document.createElement("div");
    blank.className = "calendar-blank";
    calendarGrid.appendChild(blank);
  }

  for (let day = 1; day <= lastDate; day++) {
    const date = new Date(displayedYear, displayedMonth, day);
    const button = document.createElement("button");

    button.type = "button";
    button.className = "calendar-day";
    button.setAttribute(
      "aria-label",
      `${displayedYear}年${displayedMonth + 1}月${day}日`
    );

    if (date.getDay() === 0) button.classList.add("sunday");
    if (date.getDay() === 6) button.classList.add("saturday");
    if (isSameDate(date, today)) button.classList.add("today");
    if (isSameDate(date, selectedDate)) button.classList.add("selected");

    const dayNumber = document.createElement("span");
    dayNumber.className = "day-number";
    dayNumber.textContent = day;
    button.appendChild(dayNumber);

    if (events.some((event) => event.date === dateKey(date))) {
      const dot = document.createElement("span");
      dot.className = "event-dot";
      button.appendChild(dot);
    }

    button.addEventListener("click", () => {
      selectedDate = date;
      renderCalendar();
      renderEvents();
    });

    calendarGrid.appendChild(button);
  }

  const totalCells = firstWeekday + lastDate;
  const trailingBlanks = (7 - (totalCells % 7)) % 7;

  for (let i = 0; i < trailingBlanks; i++) {
    const blank = document.createElement("div");
    blank.className = "calendar-blank";
    calendarGrid.appendChild(blank);
  }
}

function renderEvents() {
  const weekdays = ["日", "月", "火", "水", "木", "金", "土"];
  selectedDateTitle.textContent =
    `${selectedDate.getMonth() + 1}月${selectedDate.getDate()}日` +
    `（${weekdays[selectedDate.getDay()]}）の予定`;

  const selectedEvents = events.filter(
    (event) => event.date === dateKey(selectedDate)
  );

  eventList.innerHTML = "";
  emptyEvents.classList.toggle("hidden", selectedEvents.length > 0);

  selectedEvents.forEach((event) => {
    const item = document.createElement("li");
    item.className = "event-item";

    const title = document.createElement("span");
    title.textContent = event.title;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "event-delete-button";
    deleteButton.textContent = "削除";
    deleteButton.setAttribute("aria-label", `${event.title}を削除`);

    deleteButton.addEventListener("click", () => {
      events = events.filter((savedEvent) => savedEvent.id !== event.id);
      renderCalendar();
      renderEvents();
      setCalendarMessage("予定を削除したよ。");
    });

    item.append(title, deleteButton);
    eventList.appendChild(item);
  });
}

function moveMonth(amount) {
  const next = new Date(displayedYear, displayedMonth + amount, 1);
  displayedYear = next.getFullYear();
  displayedMonth = next.getMonth();
  renderCalendar();
}

prevMonthButton.addEventListener("click", () => moveMonth(-1));
nextMonthButton.addEventListener("click", () => moveMonth(1));

todayButton.addEventListener("click", () => {
  displayedYear = today.getFullYear();
  displayedMonth = today.getMonth();
  selectedDate = new Date(today);
  renderCalendar();
  renderEvents();
});

addEventButton.addEventListener("click", () => {
  const title = window.prompt("予定の名前を入力してね");

  if (!title || !title.trim()) return;

  events.push({
    id: crypto.randomUUID(),
    date: dateKey(selectedDate),
    title: title.trim(),
  });

  renderCalendar();
  renderEvents();
  setCalendarMessage("予定を追加したよ。今は試し用だから、リロードすると消えるよ。");
});

function openMenu() {
  sideMenu.classList.add("open");
  menuOverlay.classList.remove("hidden");
  menuButton.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  sideMenu.classList.remove("open");
  menuOverlay.classList.add("hidden");
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", openMenu);
closeMenuButton.addEventListener("click", closeMenu);
menuOverlay.addEventListener("click", closeMenu);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

settingsButton.addEventListener("click", () => {
  closeMenu();
  setCalendarMessage("設定画面は次に作るよ。");
});

logoutButton.addEventListener("click", () => {
  // Firebaseとつないだら、ここで本当にログアウトする。
  window.location.href = "index.html";
});

deleteAccountButton.addEventListener("click", () => {
  closeMenu();
  deleteMessage.textContent = "";
  deleteDialog.showModal();
});

cancelDeleteButton.addEventListener("click", () => {
  deleteDialog.close();
});

confirmDeleteButton.addEventListener("click", () => {
  // Firebaseとつないだら、ここでアカウントと予定を本当に削除する。
  deleteMessage.textContent =
    "まだFirebaseとつないでないから、今は削除できないよ。";
});

renderCalendar();
renderEvents();