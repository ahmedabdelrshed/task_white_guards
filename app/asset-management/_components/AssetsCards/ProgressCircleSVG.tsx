const ProgressCircleSVG = ({ percentage }: { percentage: number }) => {
  // Circle radius and stroke width
  const radius = 50;
  const strokeWidth = 10;
  const center = radius + strokeWidth; // Center of the circle
  const circumference = 2 * Math.PI * radius; // Circumference of the circle

  // Calculate the stroke dashoffset based on the percentage
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="w-[65px] h-[65px]">
      <svg
        width={65}
        height={65}
        viewBox="0 0 120 120"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background Circle with Linear Gradient */}
        <defs>
          <linearGradient id="gradient-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1BA967" />
            <stop offset="16.54%" stopColor="#2DBE7B" />
            <stop offset="31.13%" stopColor="#36C884" />
            <stop offset="55.13%" stopColor="#38CA87" />
            <stop offset="79.14%" stopColor="#3BCD89" />
            <stop offset="100%" stopColor="#3FD28E" />
          </linearGradient>
        </defs>

        {/* Unfilled (Remaining) Circle with Color #eff3f1 */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#eff3f1" // Light off-white color for the unfilled portion
          strokeWidth={strokeWidth}
        />

        {/* Progress Circle (Green) */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#4caf50" // Green color for completed part
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />

        {/* Text in the middle */}
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          stroke="#4caf50"
          strokeWidth="1px"
          dy=".3em"
          className="text-[24px] font-semibold text-[#1BA967]!"
        >
          {percentage}%
        </text>
      </svg>
      <p className="text-[10px] text-[#8A9099] text-center mt-1">
        Of All Assets
      </p>
    </div>
  );
};

export default ProgressCircleSVG;
