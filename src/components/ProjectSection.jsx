import React from "react";

const InfoRow = ({ label = "", value }) => (
  <div className="flex gap-2">
    {label && <strong className="text-sm">{label}:</strong>}
    <span className="text-sm">{value}</span>
  </div>
);

const ProjectSection = ({
  companyName,
  date,
  location,
  projectName,
  clientName,
  role,
  projectDescription,
  keyContribution = [],
  heading,
}) => {
  return (
    <div className="border border-green-500 relative p-4 ml-2">
      <h4 className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-4 tracking-wider text-blue-600">
        {heading}
      </h4>

      <div className="mt-4 flex flex-col">
        <div className="flex flex-row justify-between">
          <div>
            <InfoRow label={companyName} />
          </div>
          <div className="flex flex-col gap-1">
            <InfoRow value={date} />
            <InfoRow value={location} />
          </div>
        </div>
        {projectName && <InfoRow label="Project" value={projectName} />}{" "}
        {clientName && <InfoRow label="Client" value={clientName} />}{" "}
        {role && <InfoRow label="Role(s)" value={role} />}
        {projectDescription && (
          <InfoRow label="Project Description" value={projectDescription} />
        )}{" "}
      </div>

      <div className="">
        <strong className="block mb-1 text-sm">Key Contributions:</strong>
        <ul className="list-disc ml-4">
          {keyContribution?.map((item, index) => (
            <li key={index} className="text-sm">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProjectSection;
