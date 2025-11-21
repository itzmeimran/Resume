import React from "react";
import Layout from "./components/layout";
import Left from "./components/Left";
import Right from "./components/Right";

const App = () => {
  return (
    <div className="text-2xl">
      <Layout
        title={"Phatan Mohammad Imran Khan"}
        subtitle={"React Js Developer"}
        contactNumber={"+91 7013859797"}
        left={<Left />}
        right={<Right />}
      />
    </div>
  );
};

export default App;
