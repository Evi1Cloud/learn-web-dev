import { MONTHS_NOMINATIVE } from "../data/date";
import arrowLeft from "../images/arrow-left.svg";
import arrowRight from "../images/arrow-right.svg";

function CalendarHeader({ year, month, onPrevMonth, onNextMonth }) {
  return (
    <div className="panel-head">
      <div className="panel-heading">
        <h2 className="panel-title">Календарь</h2>
        <p className="month-year">
          {MONTHS_NOMINATIVE[month]} {year}
        </p>
      </div>
      <div className="month-nav">
        <button
          className="month-btn month-btn--prev"
          type="button"
          aria-label="Предыдущий месяц"
          onClick={onPrevMonth}
        >
          <img src={arrowLeft} alt="" width="26" height="26" />
        </button>
        <button
          className="month-btn month-btn--next"
          type="button"
          aria-label="Следующий месяц"
          onClick={onNextMonth}
        >
          <img src={arrowRight} alt="" width="26" height="26" />
        </button>
      </div>
    </div>
  );
}

export default CalendarHeader;
