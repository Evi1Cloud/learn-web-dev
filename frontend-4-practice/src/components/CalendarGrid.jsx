import { buildCalendarGrid, isDateSelectable } from "../data/date";

function CalendarGrid({ year, month, selectedDay, today, onDayClick }) {
  const weeks = buildCalendarGrid(year, month);
  const cells = weeks.flat();

  return (
    <div className="days" role="list">
      {cells.map(function (cell, index) {
        let classes = "day";
        let disabled = false;

        if (cell.otherMonth) {
          classes += " is-muted";
          disabled = true;
        } else {
          const selectable = isDateSelectable(cell.day, month, year, today);
          if (!selectable) {
            classes += " is-muted";
            disabled = true;
          }

          const isToday =
            cell.day === today.day &&
            month === today.month &&
            year === today.year;
          if (isToday) classes += " is-today";

          const isSelected = cell.day === selectedDay;
          if (isSelected) classes += " is-selected";
        }

        function handleClick() {
          if (!disabled) {
            onDayClick(cell.day);
          }
        }

        return (
          <button
            className={classes}
            type="button"
            key={index}
            disabled={disabled}
            onClick={handleClick}
          >
            {cell.day}
          </button>
        );
      })}
    </div>
  );
}

export default CalendarGrid;
