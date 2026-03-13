import React from "react";
import "./Impact.css";

const Impact = () => {
  return (
    <section className="impact-section">
      <div className="impact-container">

        {/* Left Image */}
        <div className="impact-image">
          <img src="/solar-2.jpg" alt="solar panels" />
        </div>

        {/* Right Content */}
        <div className="impact-content">

          <h2>Our Impact in the<br />Last Year</h2>

          <div className="impact-stats">

            {/* STAT 1 */}
            <div className="stat">
              <div className="number-slider">
                <div className="number-track three">
                  <h3>1,222+</h3>
                  <h3>1,248+</h3>
                  <h3>1,250+</h3>
                </div>
              </div>

              <h4>Solar Systems Installed</h4>
              <p>
                Helping families and companies switch to
                renewable energy seamlessly.
              </p>
            </div>

            {/* STAT 2 */}
            <div className="stat">
              <div className="number-slider">
                <div className="number-track two">
                  <h3>$3.4M+</h3>
                  <h3>$3.5M+</h3>
                </div>
              </div>

              <h4>In Energy Savings</h4>
              <p>
                Our clients reduced electricity costs
                significantly with solar solutions.
              </p>
            </div>

            {/* STAT 3 */}
            <div className="stat">
              <div className="number-slider">
                <div className="number-track three">
                  <h3>8,295+</h3>
                  <h3>8,489+</h3>
                  <h3>8,500+</h3>
                </div>
              </div>

              <h4>Tons of CO₂ Reduced</h4>
              <p>
                Making a positive impact on the environment
                by lowering carbon emissions.
              </p>
            </div>

            {/* STAT 4 */}
            <div className="stat">
              <div className="number-slider">
                <div className="number-track two">
                  <h3>94%</h3>
                  <h3>95%</h3>
                </div>
              </div>

              <h4>Customer Satisfaction</h4>
              <p>
                We proudly maintain high ratings thanks to
                reliable service and support.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Impact;