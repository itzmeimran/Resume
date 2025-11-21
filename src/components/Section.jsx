import React from "react";

const Section = ({ heading = "", items = [] }) => {
  return (
    <div className="border border-green-500 relative">
      <h4 className="absolute top-[-20px] left-[40%] pl-4 pr-6 bg-white tracking-wider text-blue-600">
        {heading}
      </h4>
      <div className="ml-6 mr-1 mt-2 text-wrap">
        {items.map((item, index) => (
          <li className="text-sm" key={index}>
            {item}
          </li>
        ))}
      </div>
    </div>
  );
};

export default Section;
