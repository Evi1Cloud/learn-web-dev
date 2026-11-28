// «База данных» — пока обычный JS-объект.
export const database = {
  // «Сегодня» по мнению сервера.
  // Формат: { day, month, year }. Месяц — 0-индексный (9 = октябрь).
  today: { day: 17, month: 9, year: 2026 },

  // Слоты для чётных дней (как в BARBER-практике).
  slotsEvenDay: [
    { time: "10:00", available: true },
    { time: "11:00", available: true },
    { time: "12:00", available: false },
    { time: "14:00", available: false },
    { time: "15:00", available: true },
    { time: "16:00", available: true },
    { time: "17:00", available: true },
    { time: "18:00", available: true },
  ],

  // Слоты для нечётных дней.
  slotsOddDay: [
    { time: "10:00", available: true },
    { time: "11:00", available: false },
    { time: "12:00", available: true },
    { time: "14:00", available: false },
    { time: "15:00", available: true },
    { time: "16:00", available: true },
    { time: "17:00", available: true },
    { time: "18:00", available: true },
  ],
};
