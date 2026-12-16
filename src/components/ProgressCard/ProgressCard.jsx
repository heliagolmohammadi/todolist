import "./ProgressCard.css";

export default function ProgressCard({ completed, total }) {
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="progress-card">
      <div className="progress-card__row">
        <div>
          <p className="progress-card__title">Daily progress</p>
          <p className="progress-card__count">
            {completed} of {total} tasks completed
          </p>
        </div>
        <span className="progress-card__percent">{percent}%</span>
      </div>

      <div
        className="progress-card__track"
        role="progressbar"
        aria-label="Daily progress"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-card__fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}