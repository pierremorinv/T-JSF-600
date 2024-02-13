import React from "react";
import Login from "../features/login/LoginComponent";

interface HomePageProps {
  // Add any props you need for your HomePage component
}

const HomePage: React.FC<HomePageProps> = () => {
  return (
   <>
    <Login></Login>
   </>
  );
};

export default HomePage;
