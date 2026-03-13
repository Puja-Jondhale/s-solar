import React from "react";
import "./GreenerFuture.css";

function GreenerFuture() {
  return (
    <div className="future-section">

      <div className="future-left animate delay1">
        <img
          src="https://cdn-icons-png.flaticon.com/512/809/809957.png"
          alt="solar"
        />
      </div>

      <div className="future-content">
        <h1 className="animate delay2">
          Ready to Embrace <br />
          a Greener Future?
        </h1>

        <button className="future-btn animate delay3">
          Explore our solar solution
        </button>
      </div>

      <div className="future-right animate delay4">
        <img
          src="https://cdn-icons-png.flaticon.com/512/809/809957.png"
          alt="solar"
        />
      </div>

    </div>
  );
}

export default GreenerFuture;