import EventCard, { EventCardProps } from "./EventCard";

const RecentActivity = () => {
  const eventData:EventCardProps[] = [
    {
      type: "add",
      date: "05/08/2025",
      user: { name: "Ahmed", avatar: "/icons/recent-activity/user-image.png" },
      category: "Workstation",
    },
    {
      type: "delete",
      date: "05/08/2025",
      user: { name: "Ahmed", avatar: "/icons/recent-activity/user-image.png" },
      category: "Workstation",
    },
    {
      type: "add",
      date: "05/08/2025",
      user: { name: "Ahmed", avatar: "/icons/recent-activity/user-image.png" },
      category: "Workstation",
    },
    {
      type: "delete",
      date: "05/08/2025",
      user: { name: "Ahmed", avatar: "/icons/recent-activity/user-image.png" },
      category: "Workstation",
    },
    {
      type: "add",
      date: "05/08/2025",
      user: { name: "Ahmed", avatar: "/icons/recent-activity/user-image.png" },
      category: "Workstation",
    },
    {
      type: "delete",
      date: "05/08/2025",
      user: { name: "Ahmed", avatar: "/icons/recent-activity/user-image.png" },
      category: "Workstation",
    },
    {
      type: "add",
      date: "05/08/2025",
      user: { name: "Ahmed", avatar: "/icons/recent-activity/user-image.png" },
      category: "Workstation",
    },
    {
      type: "delete",
      date: "05/08/2025",
      user: { name: "Ahmed", avatar: "/icons/recent-activity/user-image.png" },
      category: "Workstation",
    },
  ];
  return (
    <div className="w-[265px] h-[470px]   overflow-y-scroll overflow-x-hidden rounded-2xl p-2   pl-[18px] scroll-pr-3 bg-white">
      <h3 className="text-[16px] text-[#737373] font-semibold">
        Recent Activity
      </h3>
      <div className=" space-y-6 mt-4 ">
        {eventData.map((event, index) => (
          <EventCard
            key={index}
            type={event.type}
            date={event.date}
            user={event.user}
            category={event.category}
          />
        ))}
        
      </div>
    </div>
  );
};

export default RecentActivity;
