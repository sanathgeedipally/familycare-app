import React from "react";

const ProgressBar = ({ total, taken }) => {
  if (total === 0) {
    return (
      <p className="text-white/50 text-sm italic">No medicines scheduled today</p>
    );
  }

  const percentage = Math.round((taken / total) * 100);

  const getColor = () => {
    if (percentage === 100) return "rgba(40, 167, 69, 0.85)";
    if (percentage >= 50) return "rgba(255, 193, 7, 0.85)";
    return "rgba(235, 94, 40, 0.85)";
  };

  const getEmoji = () => {
    if (percentage === 100) return "🎉";
    if (percentage >= 50) return "💊";
    return "⏳";
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1.5">
        <p className="text-white font-semibold text-sm">
          {getEmoji()} {taken} of {total} doses taken
        </p>
        <span
          className="text-xs font-bold px-2 py-0.5 rounded-full"
          style={{
            background: "rgba(255,255,255,0.15)",
            color: percentage === 100 ? "#b7f0c6" : percentage >= 50 ? "#fff3b0" : "#ffd0b0",
            border: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          {percentage}%
        </span>
      </div>

      {/* Track */}
      <div
        className="w-full rounded-full overflow-hidden"
        style={{
          height: "10px",
          background: "rgba(255,255,255,0.15)",
          border: "1px solid rgba(255,255,255,0.2)",
        }}
      >
        {/* Fill */}
        <div
          className="h-full rounded-full"
          style={{
            width: `${percentage}%`,
            background: getColor(),
            transition: "width 0.5s ease",
            boxShadow: `0 0 8px ${getColor()}`,
          }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;