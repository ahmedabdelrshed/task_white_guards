const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="bg-[#f0f0f0] flex pl-3 pt-2">
      {/* Side Bar */}
      <div className="hidden  w-[364px] h-screen lg:flex bg-[#ffffff] top-2 left-2 justify-between items-center rotate-0 opacity-100 rounded-2xl pt-5 pr-4 pb-5 pl-4">
        <p>Side Bar Content</p>
      </div>
      <div className="flex-1 ml-4 px-2">
        <h2 className="font-bold text-[22px] leading-[39px] tracking-normal">
          Assets Management
        </h2>
        {/* Header */}
        <div className="h-[68px] bg-white flex items-center justify-center rounded-2xl">
          Header Content
        </div>
        <div className="mt-1">{children}</div>
      </div>
    </main>
  );
};

export default layout;
