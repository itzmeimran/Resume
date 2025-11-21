import React from "react";

const Layout = ({ left, right, title, subtitle, contactNumber }) => {
  return (
    <div className="flex flex-col">
      <div className="flex flex-col items-center justify-center text-white bg-blue-950">
        <p className="font-bold text-2xl">{title}</p>
        <p className="font-semibold text-lg">{subtitle}</p>
        <p className="text-sm font-semibold">{contactNumber}</p>
      </div>
      <div className="flex justify-between flex-wrap m-6">
        <div className="w-[50%]">{left}</div> <div className="w-[50%]">{right}</div>
      </div>
    </div>
  );
};

export default Layout;
