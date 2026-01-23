import "./About.css";

// SRS 1.2 Product Value
// SRS 1.3 Intended Audience
// SRS 1.5 General Description
// SRS 3.4 Communication Interface

function About() {
  return (
    <div className="about-page">
      <h1>About StreamList</h1>
      <p className="subtitle">Learn more about our platform</p>

      <div className="flow-box">
        User Flow: Read about service → View features → Contact/Support → Sign up
      </div>

      <div className="about-main-card">
        <div className="logo-box">LOGO</div>

        <p>
          <strong>StreamList</strong> is a subscription-based movie streaming and rental
          application developed and operated by <strong>EZTechMovie</strong>, a private
          digital media company based in the United States.
        </p>

        <p>
          EZTechMovie provides centralized access to digital movie content through the
          StreamList platform, allowing users to discover titles, manage personal watch
          lists, stream included content, and rent additional movies through a single
          application.
        </p>

        <p>
          The platform is designed for both families and individual users who prefer a
          simple, reliable, and secure subscription-based streaming experience across
          desktop and mobile devices.
        </p>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <div className="icon">📺</div>
          <h3>Stream Anywhere</h3>
          <p>Watch movies across devices with consistent access.</p>
        </div>

        <div className="feature-card">
          <div className="icon">⭐</div>
          <h3>Create Lists</h3>
          <p>Save favorites and organize what you want to watch.</p>
        </div>

        <div className="feature-card">
          <div className="icon">🔒</div>
          <h3>Secure Accounts</h3>
          <p>Your personal data and billing information are protected.</p>
        </div>
      </div>

      <div className="support-box">
        <h3>Need Help?</h3>
        <p>
          For account support, billing questions, or service issues, contact the
          EZTechMovie support team.
        </p>

        <button className="support-btn">Contact Support</button>
        <button className="signup-btn">Create Account</button>
      </div>
    </div>
  );
}

export default About;
