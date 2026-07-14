import Navbar from "../components/Navbar";
import ModuleCard from "../components/ModuleCard";
import Footer from "../components/Footer";

import {
  FaClipboardCheck,
  FaTools,
} from "react-icons/fa";

export default function Home() {
  return (
    <div className="home-page">

      <div className="container">

        <Navbar />

        <section className="module-section">

          <h2 className="section-title">
            Available Modules
          </h2>

          <div className="modules">

            <ModuleCard
              icon={<FaClipboardCheck size={42} />}
              title="NCR Management"
              description="Digital Non-Conformance Report Management System"
              buttonText="Open Portal"
              onOpen={() =>
                window.open(
                  "https://internal-ncr-frontend.onrender.com",
                  "_blank"
                )
              }
            />

            <ModuleCard
              icon={<FaTools size={42} />}
              title="Rework Tracking"
              description="Steel Fabrication Rework Monitoring & Analytics"
              buttonText="Open Portal"
              onOpen={() =>
                window.open(
                  "https://reworkiq-frontend.onrender.com/",
                  "_blank"
                )
              }
            />

          </div>

        </section>

        <Footer />

      </div>

    </div>
  );
}