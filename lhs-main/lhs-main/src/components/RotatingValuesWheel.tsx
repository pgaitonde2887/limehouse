import { useState } from "react";
import "./RotatingValuesWheel.css";

export type RotatingValuesWheelValue = {
  id: string;
  title: string;
  description: string;
  color: string;
  labelColor?: string;
};

interface RotatingValuesWheelProps {
  values: RotatingValuesWheelValue[];
}

const RotatingValuesWheel = ({ values }: RotatingValuesWheelProps) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const activeValue = values.find((v) => v.id === activeId);

  const generateTextPath = (index: number, totalSegments: number) => {
    const segmentAngle = 360 / totalSegments;
    const startAngle = index * segmentAngle - 90;
    const endAngle = startAngle + segmentAngle;

    const startRad = ((startAngle + 2) * Math.PI) / 180;
    const endRad = ((endAngle - 2) * Math.PI) / 180;

    const radius = 160;
    const centerX = 200;
    const centerY = 200;

    const x1 = centerX + radius * Math.cos(startRad);
    const y1 = centerY + radius * Math.sin(startRad);
    const x2 = centerX + radius * Math.cos(endRad);
    const y2 = centerY + radius * Math.sin(endRad);

    const largeArcFlag = segmentAngle > 180 ? 1 : 0;

    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`;
  };

  return (
    <div className="values-wheel" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      <div className="values-wheel__container">
        <svg
          className={`values-wheel__svg ${isHovered ? "is-paused" : ""}`}
          viewBox="0 0 400 400"
          role="img"
          aria-label="Core values wheel"
        >
          <defs>
            {values.map((value, index) => (
              <path
                key={`path-${value.id}`}
                id={`text-path-${value.id}`}
                d={generateTextPath(index, values.length)}
                fill="none"
              />
            ))}
          </defs>

          {/* Outer ring segments */}
          <g className="values-wheel__ring">
            {values.map((value, index) => {
              const totalSegments = values.length;
              const segmentAngle = 360 / totalSegments;
              const startAngle = index * segmentAngle - 90;
              const endAngle = startAngle + segmentAngle;

              const startRad = (startAngle * Math.PI) / 180;
              const endRad = (endAngle * Math.PI) / 180;

              const outerRadius = 190;
              const innerRadius = 130;
              const centerX = 200;
              const centerY = 200;

              const x1 = centerX + outerRadius * Math.cos(startRad);
              const y1 = centerY + outerRadius * Math.sin(startRad);
              const x2 = centerX + outerRadius * Math.cos(endRad);
              const y2 = centerY + outerRadius * Math.sin(endRad);
              const x3 = centerX + innerRadius * Math.cos(endRad);
              const y3 = centerY + innerRadius * Math.sin(endRad);
              const x4 = centerX + innerRadius * Math.cos(startRad);
              const y4 = centerY + innerRadius * Math.sin(startRad);

              const largeArcFlag = segmentAngle > 180 ? 1 : 0;

              const pathData = `
                M ${x1} ${y1}
                A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${x2} ${y2}
                L ${x3} ${y3}
                A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${x4} ${y4}
                Z
              `;

              return (
                <path
                  key={value.id}
                  d={pathData}
                  fill={value.color}
                  stroke="none"
                  className={`values-wheel__segment ${activeId === value.id ? "is-active" : ""}`}
                  onClick={() => setActiveId(activeId === value.id ? null : value.id)}
                  style={{ cursor: "pointer" }}
                />
              );
            })}
          </g>

          {/* Text labels following curved paths */}
          <g className="values-wheel__labels">
            {values.map((value) => (
              <text
                key={`label-${value.id}`}
                className="values-wheel__label"
                style={{ fill: value.labelColor || "#ffffff" }}
              >
                <textPath href={`#text-path-${value.id}`} startOffset="50%" textAnchor="middle">
                  {value.title}
                </textPath>
              </text>
            ))}
          </g>

          {/* Center circle with logo - no stroke */}
          <circle cx="200" cy="200" r="130" fill="hsl(var(--primary))" stroke="none" className="values-wheel__center-circle" />
          
          {/* Center logo */}
          <image
            href="https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/LHS_Logo_nobg.png"
            x="120"
            y="120"
            width="160"
            height="160"
            className="values-wheel__center-logo"
          />
        </svg>
      </div>
    </div>
  );
};

export default RotatingValuesWheel;
