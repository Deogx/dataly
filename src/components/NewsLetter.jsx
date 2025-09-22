import React from "react";
import Button from "./Button";

import { useState, useEffect } from "react";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("please enter a valid email");
      return;
    }
    setEmail("");
    setError("");
  };

  return (
    <div className="bg-black p-10 flex flex-col lg:flex-row gap-4  justify-between ">
      <div>
        <h1 className="text-white font-bold text-3xl">
          Want tips & tricks to{" "}
          <span className="text-green-600"> optimize</span> your flow?
        </h1>
        <p className="text-white font-semibold mt-2">
          Sign up to our newsletter and stay up to date..
        </p>
      </div>
      <div className=" ">
        <form
          className="flex flex-col lg:flex-row gap-4"
          onSubmit={handleSubmit}
        >
          <div>
            <input
              type="email"
              placeholder="Enter Email"
              className="text-black bg-white border-none p-4  w-[200px] h-[50px] rounded-sm  "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <p className="text-sm text-red-600 mt-1">{error}</p>
          </div>
          <div>
            <Button
              content={"Notify Me"}
              type={"submit"}
              className={
                "bg-green-400 text-black  hover:bg-green-600 hover:text-white block "
              }
            />
          </div>
        </form>

        <div className="flex flex-col md:flex-row gap-6 "></div>
        <div>
          <p className="text-white mt-4">
            We care bout the protection of your data. Read our
            <br /> <span className="text-green-600">Privacy Policy.</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Newsletter;
