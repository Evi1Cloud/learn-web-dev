import { MONTHS_GENITIVE, DAYS_OF_WEEK } from "../data/date";

function BookingBottomBar({ day, month, year, selectedTime, onNext }) {
  const dateObj = new Date(year, month, day);
  const dayName = DAYS_OF_WEEK[dateObj.getDay()];
  const monthName = MONTHS_GENITIVE[month];
  const timePart = selectedTime ? selectedTime : "время не выбрано";

  return (
    <div className="summary">
      <p className="summary-text">
        Выбрано: {dayName}, {day} {monthName} {year} • {timePart}
      </p>
      <button className="continue-btn" type="button" onClick={onNext}>
        Продолжить
      </button>
    </div>
  );
}

export default BookingBottomBar;
