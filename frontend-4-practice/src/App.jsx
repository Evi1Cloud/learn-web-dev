import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StepIndicator from "./components/StepIndicator";
import Calendar from "./components/Calendar";
import TimeSlots from "./components/TimeSlots";
import BookingBottomBar from "./components/BookingBottomBar";
import { LoadingState, EmptyState } from "./components/LoadingState";
import { fetchToday, fetchSlots } from "./api";
import "./styles/booking.css";

function App() {
  const [today, setToday] = useState(null);
  const [loadingToday, setLoadingToday] = useState(true);
  const [errorToday, setErrorToday] = useState(null);

  const [currentMonth, setCurrentMonth] = useState(null);
  const [currentYear, setCurrentYear] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const [slots, setSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [errorSlots, setErrorSlots] = useState(null);

  // Загрузка «сегодня» при открытии страницы.
  useEffect(function () {
    let cancelled = false;

    async function load() {
      try {
        setLoadingToday(true);
        setErrorToday(null);
        const data = await fetchToday();
        if (cancelled) return;

        setToday(data);
        setCurrentMonth(data.month);
        setCurrentYear(data.year);
        setSelectedDay(data.day);
      } catch (err) {
        if (cancelled) return;
        setErrorToday(err.message);
      } finally {
        if (!cancelled) setLoadingToday(false);
      }
    }

    load();

    return function () {
      cancelled = true;
    };
  }, []);

  // Загрузка слотов при смене дня (и после первой загрузки today).
  useEffect(
    function () {
      if (!selectedDay || currentMonth === null || currentYear === null) {
        return;
      }

      let cancelled = false;
      const requestDate = {
        day: selectedDay,
        month: currentMonth,
        year: currentYear,
      };

      async function load() {
        try {
          setLoadingSlots(true);
          setErrorSlots(null);
          const response = await fetchSlots(requestDate);
          if (cancelled) return;

          // Защита от гонок: ответ мог прийти уже для другого дня.
          if (
            !response.date ||
            response.date.day !== requestDate.day ||
            response.date.month !== requestDate.month ||
            response.date.year !== requestDate.year
          ) {
            return;
          }

          setSlots(response.slots);
        } catch (err) {
          if (cancelled) return;
          setErrorSlots(err.message);
          setSlots([]);
        } finally {
          if (!cancelled) setLoadingSlots(false);
        }
      }

      load();

      return function () {
        cancelled = true;
      };
    },
    [selectedDay, currentMonth, currentYear]
  );

  function handleDayClick(day) {
    setSelectedDay(day);
    setSelectedTime(null);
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

  if (loadingToday) {
    return (
      <div className="page">
        <Header />
        <main className="stage">
          <div className="stage-inner">
            <LoadingState message="Загрузка..." />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (errorToday) {
    return (
      <div className="page">
        <Header />
        <main className="stage">
          <div className="stage-inner">
            <EmptyState message={`Ошибка: ${errorToday}`} />
          </div>
        </main>
        <Footer />
      </div>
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
              loading={loadingSlots}
              error={errorSlots}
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
