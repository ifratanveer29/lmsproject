import React from 'react';

/**
 * About Page
 * Information about the LMS platform
 */

const About = () => {
  return (
    <div className="page-container">
      <div style={styles.container}>
        <h1 style={styles.title}>About Our Learning Management System</h1>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Our Mission</h2>
          <p style={styles.text}>
            Our mission is to make quality education accessible to everyone, everywhere.
            We believe that learning should be flexible, affordable, and empowering. Through
            our platform, we're democratizing education and helping individuals achieve their
            goals.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Our Vision</h2>
          <p style={styles.text}>
            We envision a world where anyone can learn anything, at their own pace, on their
            own schedule. Our learning management system is designed to break down barriers
            to education and create opportunities for everyone to succeed.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Core Values</h2>
          <div style={styles.valuesList}>
            <div style={styles.valueItem}>
              <h3>🎯 Excellence</h3>
              <p>We strive for excellence in every course, instructor, and student experience.</p>
            </div>
            <div style={styles.valueItem}>
              <h3>♿ Accessibility</h3>
              <p>Education should be accessible to everyone, regardless of background or ability.</p>
            </div>
            <div style={styles.valueItem}>
              <h3>🤝 Community</h3>
              <p>We foster a supportive community where learners can thrive together.</p>
            </div>
            <div style={styles.valueItem}>
              <h3>🔬 Innovation</h3>
              <p>We continuously innovate to improve learning outcomes and user experience.</p>
            </div>
          </div>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Key Features</h2>
          <ul style={styles.featuresList}>
            <li>📚 Wide range of courses from beginner to advanced</li>
            <li>👨‍🏫 Expert instructors with industry experience</li>
            <li>📊 Progress tracking and detailed analytics</li>
            <li>🎓 Certificates upon course completion</li>
            <li>💻 Interactive learning with quizzes and projects</li>
            <li>🌍 Learn anytime, anywhere on any device</li>
            <li>🔒 Secure and private learning environment</li>
            <li>🎯 Personalized learning paths</li>
          </ul>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Our Team</h2>
          <p style={styles.text}>
            Our team is composed of passionate educators, software engineers, and designers
            dedicated to creating the best learning experience. We work together to ensure
            that every student has access to quality education and support.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Get In Touch</h2>
          <p style={styles.text}>
            Have questions? We'd love to hear from you! Contact us at:
          </p>
          <p style={{ ...styles.text, fontWeight: 'bold' }}>
            📧 Email: support@lms.com
            <br />
            📞 Phone: +1 (555) 123-4567
          </p>
        </section>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
  },
  title: {
    textAlign: 'center',
    fontSize: '36px',
    color: '#2c3e50',
    marginBottom: '40px',
    borderBottom: '3px solid #667eea',
    paddingBottom: '20px'
  },
  section: {
    marginBottom: '40px'
  },
  sectionTitle: {
    fontSize: '24px',
    color: '#667eea',
    marginBottom: '15px',
    borderLeft: '4px solid #667eea',
    paddingLeft: '15px'
  },
  text: {
    fontSize: '16px',
    color: '#555',
    lineHeight: '1.8',
    marginBottom: '15px'
  },
  valuesList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px'
  },
  valueItem: {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '8px',
    borderLeft: '4px solid #667eea'
  },
  featuresList: {
    listStyle: 'none',
    fontSize: '15px',
    color: '#555',
    lineHeight: '2'
  }
};

export default About;
