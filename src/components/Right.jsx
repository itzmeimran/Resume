import React from "react";
import ProjectSection from "./ProjectSection";
import { project1 } from "./sectionDetails";

const Right = () => {
  return (
    <div>
      <ProjectSection
        projectName={"Dealer Profile & Volume Incentive Program"}
        location={'Hyderabad'}
        date={'02/2023 - 11/2024'}
        clientName={"Daimler Trucks"}
        role={"Frontend Developer"}
        projectDescription={""}
        keyContribution={project1}
        heading={'Project Details'}
      />
    </div>
  );
};

export default Right;
