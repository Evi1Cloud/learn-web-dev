function TimeSlots({ slots, selectedTime, onTimeClick }) {
  return (
    <section className="panel panel--times" aria-label="Свободное время">
      <h2 className="panel-title">Свободное время</h2>
      <div className="times">
        {!slots || slots.length === 0 ? (
          <p className="times-empty">В этот день нет доступного времени</p>
        ) : (
          slots.map(function (slot) {
            let classes = "slot";
            let disabled = false;

            if (!slot.available) {
              classes += " is-busy";
              disabled = true;
            }

            if (slot.available && slot.time === selectedTime) {
              classes += " is-selected";
            }

            function handleClick() {
              if (slot.available) {
                onTimeClick(slot.time);
              }
            }

            return (
              <button
                className={classes}
                type="button"
                key={slot.time}
                disabled={disabled}
                onClick={handleClick}
              >
                {slot.time}
              </button>
            );
          })
        )}
      </div>
    </section>
  );
}

export default TimeSlots;
