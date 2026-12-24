import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter 
      options={{
        strings: [
          "Software Engineer",
          "Data Scientist",
          "UI/UX Designer",
          "Social Justice Advocate",
          "Researcher",
          "Tech for Social Good Enthusiast"
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
