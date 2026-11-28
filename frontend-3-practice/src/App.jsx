import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StepIndicator from "./components/StepIndicator";
import Calendar from "./components/Calendar";
import TimeSlots from "./components/TimeSlots";
import BookingBottomBar from "./components/BookingBottomBar";
import { TODAY } from "./data/slots";
import { getSlotsForDay } from "./data/date";
import "./styles/booking.css";

function App() {
  const today = TODAY;

  const [currentMonth, setCurrentMonth] = useState(today.month);
  const [currentYear, setCurrentYear] = useState(today.year);
  const [selectedDay, setSelectedDay] = useState(today.day);
  const [selectedTime, setSelectedTime] = useState(null);
  const [slots, setSlots] = useState(getSlotsForDay(today.day));

  function handleDayClick(day) {
    setSelectedDay(day);
    setSelectedTime(null);
    setSlots(getSlotsForDay(day));
  }

  function handleTimeClick(time) {
    setSelectedTime(time);
  }

  function handlePrevMonth() {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  }

  function handleNextMonth() {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  }

  function handleNext() {
    if (!selectedTime) {
      alert("Сначала выберите время");
      return;
    }
    alert(
      "Дата и время выбраны:\nВыбрано: " +
        selectedDay +
        "." +
        (currentMonth + 1) +
        "." +
        currentYear +
        " • " +
        selectedTime
    );
  }

  return (
    <div className="page">
      <Header />
      <StepIndicator />

      <main className="stage">
        <div className="stage-inner">
          <div className="stage-head">
            <button className="back-btn" type="button">
              Назад
            </button>
            <h1 className="stage-title">Выбор даты и времени</h1>
          </div>

          <div className="panels">
            <Calendar
              year={currentYear}
              month={currentMonth}
              selectedDay={selectedDay}
              today={today}
              onDayClick={handleDayClick}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
            />
            <TimeSlots
              slots={slots}
              selectedTime={selectedTime}
              onTimeClick={handleTimeClick}
            />
          </div>

          <BookingBottomBar
            day={selectedDay}
            month={currentMonth}
            year={currentYear}
            selectedTime={selectedTime}
            onNext={handleNext}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
