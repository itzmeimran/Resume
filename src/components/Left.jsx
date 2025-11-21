import React from "react";
import Section from "./Section";
import { experienceSummary, technicalSkills } from "./sectionDetails";

const Left = () => {
  return (
    <div className="flex flex-col gap-6 ">
      <Section heading="Professional Summary" items={experienceSummary} />
      <Section heading="Technical Skills" items={technicalSkills} />
      <Section heading="Certifications" items={['Amazon Web Services Certified Cloud Practitioner']} />
    </div>
  );
};

export default Left;
