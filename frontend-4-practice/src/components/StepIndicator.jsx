function StepIndicator() {
  return (
    <div className="steps" aria-label="Шаги записи">
      <div className="steps-track">
        <div className="step is-done">
          <span className="step-dot">1</span>
          <span className="step-rail"></span>
        </div>
        <div className="step is-done">
          <span className="step-dot">2</span>
          <span className="step-rail"></span>
        </div>
        <div className="step is-current">
          <span className="step-dot">3</span>
          <span className="step-rail"></span>
        </div>
        <div className="step">
          <span className="step-dot">4</span>
          <span className="step-rail"></span>
        </div>
        <div className="step">
          <span className="step-dot">5</span>
          <span className="step-rail step-rail--last"></span>
        </div>
      </div>
    </div>
  );
}

export default StepIndicator;
