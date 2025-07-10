import React from "react";
import NewStepUI from "@/components/new-step-ui";

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <NewStepUI />
    </div>
  );
};

export default HomePage;