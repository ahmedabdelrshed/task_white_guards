import Image from "next/image";

export interface EventCardProps {
  type: "delete" | "add";
  date: string;
  user: {
    name: string;
    avatar: string;
  };
  category: string;
}
const EventCard = ({ type, date, user, category }: EventCardProps) => {
  return (
    <div
      className={`w-58 p-2  rounded-lg relative ${
        type === "delete" ? "bg-[#fef4f5]" : "bg-[#f5fcf9]"
      }`}
    >
      <div className="flex border-b border-[#E1E5EB] justify-between text-[12px] text-[#737373] font-semibold">
        <span>Asset {type === "delete" ? "Deleted" : "Added"}</span>
        <span>{date}</span>
      </div>
      {/* Icon Event */}
      <div
        className={`w-[25px] absolute top-[-10px] left-[-12px] h-[25px] rounded-full flex items-center p-1 justify-center ${
          type === "delete" ? "bg-[#EA2340]" : "bg-[#1BA967]"
        }`}
      >
        {type === "add" ? (
          <Image
            src="/icons/recent-activity/active-icon-add.svg"
            width={16}
            height={16}
            alt="Icon"
          />
        ) : (
          <Image
            src="/icons/recent-activity/activity-delete-icon.svg"
            width={16}
            height={16}
            alt="Icon"
          />
        )}
      </div>
      {/* User Info */}
      <div className="flex gap-1 mt-1.5 items-center">
        <Image
          src={user.avatar}
          width={22}
          height={22}
          alt="User"
          className="rounded-full"
        />
        <span className="text-[12px]  text-[#333333]">
          By <strong>{user.name}</strong>
        </span>
      </div>
      {/* Description */}
      <p className="text-[12px] mt-3">
        {type === "add" ? (
          <>
            New Asset Added In <strong>{category}</strong> Category
          </>
        ) : (
          <>
            New Asset Deleted In <strong>{category}</strong> Category
          </>
        )}
      </p>
    </div>
  );
};

export default EventCard;
