import Image from "next/image";
import React from "react";
import ProgressCircleSVG from "./ProgressCircleSVG";

interface CardProps {
  icon: string;
  title: string;
  iconBgColor: string;
  mainValue: number | string;
  unit: string;
  change: string;
  changeColor: string;
  bgGradientClass: string;
  progressPercentage?: number;
  showLink?: boolean;
  linkText?: string;
  linkHref?: string;
}

export const AssetCard: React.FC<CardProps> = ({
  icon,
  title,
  iconBgColor,
  mainValue,
  unit,
  change,
  changeColor,
  bgGradientClass,
  progressPercentage,
  showLink = false,
  linkText,
  linkHref = "#",
}) => {
  return (
    <div className="min-w-[360px] w-[30%] h-[180px] bg-[#F0F0F0] rounded-lg p-2">
      {/* Header Content */}
      <div className="flex items-center space-x-1">
        <div
          className={`w-[30px] h-[30px] ${iconBgColor} rounded-full flex items-center justify-center`}
        >
          <Image src={icon} width={15} height={15} alt={`${title} Icon`} />
        </div>
        <span className="text-[#737373] text-[12px] font-semibold">
          {title}
        </span>
      </div>

      {/* Content */}
      <div
        className={`h-[130px] flex justify-center items-center ${bgGradientClass} mt-1 rounded-lg p-2`}
      >
        {showLink ? (
          // Layout for Disabled Assets Card (with link)
          <div className="flex flex-col justify-center items-center w-full">
            <div className="text-center mb-4 mt-3">
              <div className="flex items-end justify-center">
                <h2 className="text-4xl font-semibold">{mainValue}</h2>
                <span className="text-[12px] text-[#737373]">{unit}</span>
              </div>
              <span className={`text-[12px] ${changeColor}`}>{change}</span>
            </div>
            <a
              href={linkHref}
              className="text-center text-[12px] text-[#008FE3] underline"
            >
              {linkText}
            </a>
          </div>
        ) : progressPercentage !== undefined ? (
          // Layout for Active Assets Card (with progress circle)
          <div className="flex gap-20 items-center">
            <div className="text-center">
              <div className="flex items-end">
                <h2 className="text-4xl font-semibold">{mainValue}</h2>
                <span className="text-[12px] text-[#737373]">{unit}</span>
              </div>
              <span className={`text-[12px] ${changeColor}`}>{change}</span>
            </div>
            <ProgressCircleSVG percentage={progressPercentage} />
          </div>
        ) : (
          // Layout for Total Assets Card (simple)
          <div className="text-center">
            <div className="flex items-end">
              <h2 className="text-4xl font-semibold">{mainValue}</h2>
              <span className="text-[12px] text-[#737373]">{unit}</span>
            </div>
            <span className={`text-[12px] ${changeColor}`}>{change}</span>
          </div>
        )}
      </div>
    </div>
  );
};

