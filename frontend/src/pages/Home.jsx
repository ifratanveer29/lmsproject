import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/App.css';

/**
 * Home Page
 * Landing page with welcome message and CTA
 */

const Home = () => {
  return (
    <div className="page-container">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to LMS</h1>
          <p>
            Learn from industry experts and advance your skills with our comprehensive
            Learning Management System. Access courses anytime, anywhere.
          </p>
          <div className="hero-buttons">
            <Link to="/courses" className="btn btn-primary">
              Explore Courses
            </Link>
            <Link to="/register" className="btn btn-secondary">
              Get Started
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose Our LMS?</h2>
        <div className="grid grid-3">
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Comprehensive Courses</h3>
            <p>
              Access a wide variety of courses created by industry experts in different
              fields.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👨‍🏫</div>
            <h3>Expert Instructors</h3>
            <p>
              Learn from experienced instructors with real-world expertise in their
              fields.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Track Progress</h3>
            <p>
              Monitor your learning progress with detailed analytics and performance
              metrics.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎓</div>
            <h3>Certifications</h3>
            <p>
              Earn recognized certificates upon completion of courses to boost your
              career.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💻</div>
            <h3>Interactive Learning</h3>
            <p>
              Engage with interactive lessons, quizzes, and projects for better
              understanding.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌍</div>
            <h3>Learn Anytime</h3>
            <p>
              Access your courses 24/7 from any device, learn at your own pace and
              schedule.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Start Learning?</h2>
        <p>Join thousands of students already learning on our platform</p>
        <Link to="/register" className="btn btn-primary">
          Sign Up Now
        </Link>
      </section>

      <style jsx>{`
        .hero {
          text-align: center;
          padding: 60px 40px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-radius: 10px;
          margin-bottom: 60px;
        }

        .hero h1 {
          font-size: 48px;
          margin-bottom: 20px;
          font-weight: bold;
        }

        .hero p {
          font-size: 18px;
          margin-bottom: 30px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .hero-buttons {
          display: flex;
          gap: 15px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .hero-buttons .btn {
          padding: 12px 30px;
          font-size: 16px;
          font-weight: 600;
        }

        .features {
          margin-bottom: 60px;
        }

        .features h2 {
          text-align: center;
          font-size: 32px;
          margin-bottom: 40px;
          color: #2c3e50;
        }

        .feature-card {
          background: white;
          padding: 30px;
          border-radius: 10px;
          text-align: center;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 8px 15px rgba(0, 0, 0, 0.15);
        }

        .feature-icon {
          font-size: 48px;
          margin-bottom: 15px;
        }

        .feature-card h3 {
          color: #2c3e50;
          margin-bottom: 10px;
          font-size: 18px;
        }

        .feature-card p {
          color: #7f8c8d;
          font-size: 14px;
          line-height: 1.6;
        }

        .cta-section {
          text-align: center;
          padding: 60px 40px;
          background: #ecf0f1;
          border-radius: 10px;
        }

        .cta-section h2 {
          font-size: 32px;
          color: #2c3e50;
          margin-bottom: 10px;
        }

        .cta-section p {
          font-size: 16px;
          color: #7f8c8d;
          margin-bottom: 30px;
        }

        @media (max-width: 768px) {
          .hero {
            padding: 40px 20px;
          }

          .hero h1 {
            font-size: 32px;
          }

          .hero p {
            font-size: 16px;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
