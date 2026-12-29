import React from "react";

function Hero() {
  return (
    <div className="container">
      {/* Heading Section */}
      <div className="row p-5 mb-5 mt-5">
        <h1 className="fs-2 text-center text-dark">
          Welcome to your coding journey.<br />
          Start building the web, one line at a time.
        </h1>
      </div>

      {/* Content Section */}
      <div className="row p-5 mt-5 border-top">
        {/* Left Column: Learning Basics */}
        <div className="col-md-6 p-4">
          <h3 className="mb-4">Master the Fundamentals</h3>
          <p className="fs-5 text-muted">
            Every expert was once a beginner. Start with the core building blocks of the web: HTML for structure, CSS for styling, and JavaScript for interactivity. Mastering these basics gives you a solid foundation for any framework.
          </p>
        </div>

        {/* Right Column: Building Projects */}
        <div className="col-md-6 p-4">
          <h3 className="mb-4">Build Real Projects</h3>
          <p className="fs-5 text-muted">
            The best way to learn is by doing. Apply your new skills to create responsive websites, simple applications, and a personal portfolio. Turn your ideas into functional code that you can share with the world.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;