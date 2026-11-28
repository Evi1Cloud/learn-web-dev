// ============================================================
// 1. ДАННЫЕ
// ============================================================

const now = new Date();
const TODAY = {
  day: now.getDate(),
  month: now.getMonth(),
  year: now.getFullYear(),
};

const SLOTS_EVEN_DAY = [
  { time: "10:00", available: true },
  { time: "11:00", available: true },
  { time: "12:00", available: false },
  { time: "14:00", available: false },
  { time: "15:00", available: true },
  { time: "16:00", available: true },
  { time: "17:00", available: true },
  { time: "18:00", available: true },
];

const SLOTS_ODD_DAY = [
  { time: "10:00", available: true },
  { time: "11:00", available: false },
  { time: "12:00", available: true },
  { time: "14:00", available: false },
  { time: "15:00", available: true },
  { time: "16:00", available: true },
  { time: "17:00", available: true },
  { time: "18:00", available: true },
];

function getSlotsForDay(day) {
  return day % 2 === 0 ? SLOTS_EVEN_DAY : SLOTS_ODD_DAY;
}

// ============================================================
// 2. СОСТОЯНИЕ
// ============================================================

const state = {
  currentMonth: TODAY.month,
  currentYear: TODAY.year,
  selectedDay: TODAY.day,
  selectedTime: null,
  slots: getSlotsForDay(TODAY.day),
};

// ============================================================
// 3. ЧИСТЫЕ ФУНКЦИИ
// ============================================================

const MONTHS_NOMINATIVE = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];

const MONTHS_GENITIVE = [
  "января",
  "февраля",
  "марта",
  "апреля",
  "мая",
  "июня",
  "июля",
  "августа",
  "сентября",
  "октября",
  "ноября",
  "декабря",
];

const DAYS_OF_WEEK = [
  "Воскресенье",
  "Понедельник",
  "Вторник",
  "Среда",
  "Четверг",
  "Пятница",
  "Суббота",
];

function compareDates(date1, date2) {
  const d1 = new Date(date1.year, date1.month, date1.day);
  const d2 = new Date(date2.year, date2.month, date2.day);
  if (d1 < d2) return -1;
  if (d1 > d2) return 1;
  return 0;
}

function isDateSelectable(day, month, year, today) {
  return compareDates({ day: day, month: month, year: year }, today) >= 0;
}

function buildCalendarGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startDayOfWeek = firstDay.getDay();
  const offset = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;
  const prevMonthLastDay = new Date(year, month, 0).getDate();

  const cells = [];

  for (let i = offset - 1; i >= 0; i--) {
    cells.push({ day: prevMonthLastDay - i, otherMonth: true });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, otherMonth: false });
  }

  const totalCells = Math.ceil(cells.length / 7) * 7;
  let nextDay = 1;
  while (cells.length < totalCells) {
    cells.push({ day: nextDay, otherMonth: true });
    nextDay++;
  }

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}

// ============================================================
// 4. ОТРИСОВКА И ОБРАБОТЧИКИ
// ============================================================

function renderCalendar() {
  const monthYearEl = document.querySelector(".month-year");
  const daysEl = document.querySelector(".days");

  const year = state.currentYear;
  const month = state.currentMonth;

  monthYearEl.textContent = MONTHS_NOMINATIVE[month] + " " + year;

  const weeks = buildCalendarGrid(year, month);
  let html = "";

  weeks.forEach(function (week) {
    week.forEach(function (cell) {
      let classes = "day";
      let disabled = false;

      if (cell.otherMonth) {
        classes += " is-muted";
        disabled = true;
      } else {
        const selectable = isDateSelectable(cell.day, month, year, TODAY);
        if (!selectable) {
          classes += " is-muted";
          disabled = true;
        }

        const isToday =
          cell.day === TODAY.day &&
          month === TODAY.month &&
          year === TODAY.year;
        if (isToday) classes += " is-today";

        const isSelected =
          cell.day === state.selectedDay &&
          month === state.currentMonth &&
          year === state.currentYear;
        if (isSelected) classes += " is-selected";
      }

      html +=
        '<button class="' +
        classes +
        '" type="button" data-day="' +
        cell.day +
        '" data-other="' +
        cell.otherMonth +
        '"' +
        (disabled ? " disabled" : "") +
        ">" +
        cell.day +
        "</button>";
    });
  });

  daysEl.innerHTML = html;

  const dayButtons = daysEl.querySelectorAll(".day:not([disabled])");
  dayButtons.forEach(function (button) {
    button.addEventListener("click", onDayClick);
  });
}

function onDayClick(event) {
  const button = event.currentTarget;
  const day = parseInt(button.dataset.day, 10);

  state.selectedDay = day;
  state.selectedTime = null;
  state.slots = getSlotsForDay(day);

  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

function renderTimeSlots() {
  const timesEl = document.querySelector(".times");
  const slots = state.slots;

  if (!slots || slots.length === 0) {
    timesEl.innerHTML =
      '<p class="times-empty">В этот день нет доступного времени</p>';
    return;
  }

  let html = "";
  slots.forEach(function (slot) {
    let classes = "slot";
    let disabled = false;

    if (!slot.available) {
      classes += " is-busy";
      disabled = true;
    }

    if (slot.available && slot.time === state.selectedTime) {
      classes += " is-selected";
    }

    html +=
      '<button class="' +
      classes +
      '" type="button" data-time="' +
      slot.time +
      '"' +
      (disabled ? " disabled" : "") +
      ">" +
      slot.time +
      "</button>";
  });

  timesEl.innerHTML = html;

  const slotButtons = timesEl.querySelectorAll(".slot:not([disabled])");
  slotButtons.forEach(function (button) {
    button.addEventListener("click", onTimeSlotClick);
  });
}

function onTimeSlotClick(event) {
  const button = event.currentTarget;
  state.selectedTime = button.dataset.time;
  renderTimeSlots();
  updateBottomBar();
}

function updateBottomBar() {
  const textEl = document.querySelector(".summary-text");
  const day = state.selectedDay;
  const month = state.currentMonth;
  const year = state.currentYear;

  const dateObj = new Date(year, month, day);
  const dayName = DAYS_OF_WEEK[dateObj.getDay()];
  const monthName = MONTHS_GENITIVE[month];
  const timePart = state.selectedTime
    ? state.selectedTime
    : "время не выбрано";

  textEl.textContent =
    "Выбрано: " +
    dayName +
    ", " +
    day +
    " " +
    monthName +
    " " +
    year +
    " • " +
    timePart;
}

function setupMonthNavigation() {
  const prevBtn = document.querySelector(".month-btn--prev");
  const nextBtn = document.querySelector(".month-btn--next");

  prevBtn.addEventListener("click", function () {
    state.currentMonth -= 1;
    if (state.currentMonth < 0) {
      state.currentMonth = 11;
      state.currentYear -= 1;
    }
    renderCalendar();
  });

  nextBtn.addEventListener("click", function () {
    state.currentMonth += 1;
    if (state.currentMonth > 11) {
      state.currentMonth = 0;
      state.currentYear += 1;
    }
    renderCalendar();
  });
}

function setupContinueButton() {
  const continueBtn = document.querySelector(".continue-btn");
  continueBtn.addEventListener("click", function () {
    if (!state.selectedTime) {
      alert("Сначала выберите время");
      return;
    }
    alert(
      "Дата и время выбраны:\n" +
        document.querySelector(".summary-text").textContent
    );
  });
}

// ============================================================
// 5. ИНИЦИАЛИЗАЦИЯ
// ============================================================

function init() {
  setupMonthNavigation();
  setupContinueButton();
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

document.addEventListener("DOMContentLoaded", init);
