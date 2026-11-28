import CalendarHeader from "./CalendarHeader";
import CalendarGrid from "./CalendarGrid";

function Calendar({
  year,
  month,
  selectedDay,
  today,
  onDayClick,
  onPrevMonth,
  onNextMonth,
}) {
  return (
    <section className="panel panel--calendar" aria-label="Календарь">
      <CalendarHeader
        year={year}
        month={month}
        onPrevMonth={onPrevMonth}
        onNextMonth={onNextMonth}
      />

      <div className="weekdays" aria-hidden="true">
        <span>Пн</span>
        <span>Вт</span>
        <span>Ср</span>
        <span>Чт</span>
        <span>Пт</span>
        <span>Сб</span>
        <span>Вс</span>
      </div>

      <CalendarGrid
        year={year}
        month={month}
        selectedDay={selectedDay}
        today={today}
        onDayClick={onDayClick}
      />
    </section>
  );
}

export default Calendar;
