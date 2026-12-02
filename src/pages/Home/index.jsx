import { useState } from "react";
import Login from "./Login";
import Register from "./Register";

function Home() {
  const [status, setStatus] = useState("register");
  const handleStatus = (status) => {
    setStatus(status);
  };
  return (
    <div className="px-4">
      <div className="text-center py-8 flex-col md:flex md:justify-center md:items-center md:flex-row lg:flex-row">
        <p className="text-xl font-bold">
          遇見你的
          <span className="text-xl text-pink-500 font-bold"> Beagle</span>，
        </p>
        <p className="text-xl font-bold">從理性評估開始的慢速領養配對</p>
      </div>
      {status === "login" ? (
        <Login onStatus={handleStatus} />
      ) : (
        <Register onStatus={handleStatus} />
      )}
    </div>
  );
}

export default Home;
