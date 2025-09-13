import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);


  const testimonials = [
    {
      id: 1,
      name: "Alex Johnson",
      role: "Frontend Developer",
      content: "This course transformed how I approach AI integration in my projects. The prompt engineering module alone was worth it!",
      avatar: "👨‍💻"
    },
    {
      id: 2,
      name: "Samantha Lee",
      role: "UX Designer",
      content: "The UI/UX design section provided incredible insights into creating intuitive interfaces for AI applications.",
      avatar: "👩‍🎨"
    },
    {
      id: 3,
      name: "Michael Chen",
      role: "Fullstack Developer",
      content: "From basics to advanced concepts, this course covers everything you need to build AI-powered applications.",
      avatar: "👨‍🔬"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const stats = [
    { value: "25+", label: "Learning Modules" },
    { value: "50+", label: "Hours of Content" },
    { value: "5", label: "Real Projects" },
    { value: "1000+", label: "Students Enrolled" }
  ];

  return (
    <div className="container">
      <Head>
        <title>AI Mastery | Learn AI From Scratch</title>
        <meta name="description" content="Master AI development from prompt engineering to backend implementation" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </Head>


      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="badge">
            <span>New Cohort Starting Soon</span>
          </div>
          <h1>Master AI Development <span className="gradient-text">From Scratch</span></h1>
          <p>Learn prompt engineering, UI/UX design, frontend and backend development through our comprehensive 25+ module course designed by industry experts</p>
          <div className="hero-buttons">
            <button className="btn-primary">
              <span>Explore Courses</span>
              <i className="fas fa-arrow-right"></i>
            </button>
            <button className="btn-secondary">
              <i className="fas fa-play-circle"></i>
              <span>Watch Free Intro</span>
            </button>
          </div>
          <div className="hero-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-image">
          <div className="ai-visual">
            <div className="floating-card card-1">
              <i className="fas fa-code"></i>
              <span>Prompt Engineering</span>
            </div>
            <div className="floating-card card-2">
              <i className="fas fa-paint-brush"></i>
              <span>UI/UX Design</span>
            </div>
            <div className="floating-card card-3">
              <i className="fas fa-server"></i>
              <span>Backend</span>
            </div>
            <div className="main-visual">
              <i className="fas fa-robot"></i>
              <div className="pulsating-circle"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="partners">
        <p>Trusted by developers at</p>
        <div className="partners-grid">
          <div className="partner-logo">Google</div>
          <div className="partner-logo">Microsoft</div>
          <div className="partner-logo">Amazon</div>
          <div className="partner-logo">Meta</div>
          <div className="partner-logo">Netflix</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="section-header">
          <h2>Why Learn <span className="gradient-text">With Us</span></h2>
          <p>Comprehensive curriculum designed by industry experts with real-world applications</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-code"></i>
            </div>
            <h3>From Basics to Advanced</h3>
            <p>Start with fundamentals and progress to complex AI implementations with clear, structured learning paths</p>
            <div className="feature-link">
              <span>Explore</span>
              <i className="fas fa-arrow-right"></i>
            </div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-laptop-code"></i>
            </div>
            <h3>Hands-On Projects</h3>
            <p>Build real-world applications with guided projects and code reviews from experienced developers</p>
            <div className="feature-link">
              <span>Explore</span>
              <i className="fas fa-arrow-right"></i>
            </div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-users"></i>
            </div>
            <h3>Community Support</h3>
            <p>Join a community of aspiring AI developers, participate in discussions, and get your questions answered</p>
            <div className="feature-link">
              <span>Explore</span>
              <i className="fas fa-arrow-right"></i>
            </div>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-certificate"></i>
            </div>
            <h3>Industry Recognition</h3>
            <p>Earn a certificate valued by employers and add projects to your portfolio that demonstrate your skills</p>
            <div className="feature-link">
              <span>Explore</span>
              <i className="fas fa-arrow-right"></i>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Preview */}
      <section className="courses-preview">
        <div className="section-header">
          <h2>Course <span className="gradient-text">Modules</span></h2>
          <p>25+ comprehensive modules covering all aspects of AI development</p>
        </div>
        <div className="courses-grid">
          <div className="course-card">
            <div className="course-number">01</div>
            <div className="course-icon">
              <i className="fas fa-comment-dots"></i>
            </div>
            <h3>Prompt Engineering</h3>
            <p>Master the art of crafting effective AI prompts for various applications and use cases</p>
            <div className="progress-bar">
              <div className="progress-fill" style={{width: '75%'}}></div>
            </div>
            <div className="course-meta">
              <span><i className="fas fa-video"></i> 12 lessons</span>
              <span><i className="fas fa-clock"></i> 4h 20m</span>
            </div>
          </div>
          <div className="course-card">
            <div className="course-number">02</div>
            <div className="course-icon">
              <i className="fas fa-palette"></i>
            </div>
            <h3>UI/UX Design for AI</h3>
            <p>Design intuitive interfaces for AI applications that users love and trust</p>
            <div className="progress-bar">
              <div className="progress-fill" style={{width: '40%'}}></div>
            </div>
            <div className="course-meta">
              <span><i className="fas fa-video"></i> 15 lessons</span>
              <span><i className="fas fa-clock"></i> 6h 10m</span>
            </div>
          </div>
          <div className="course-card">
            <div className="course-number">03</div>
            <div className="course-icon">
              <i className="fas fa-desktop"></i>
            </div>
            <h3>Frontend Development</h3>
            <p>Build responsive frontends for your AI projects using modern frameworks and tools</p>
            <div className="progress-bar">
              <div className="progress-fill" style={{width: '25%'}}></div>
            </div>
            <div className="course-meta">
              <span><i className="fas fa-video"></i> 18 lessons</span>
              <span><i className="fas fa-clock"></i> 8h 45m</span>
            </div>
          </div>
        </div>
        <div className="view-all">
          <button className="btn-outline">
            <span>View All Modules</span>
            <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="section-header">
          <h2>What Our <span className="gradient-text">Students Say</span></h2>
          <p>Hear from developers who have transformed their careers with our courses</p>
        </div>
        <div className="testimonials-container">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className={`testimonial-card ${index === activeTestimonial ? 'active' : ''}`}
            >
              <div className="testimonial-content">
                <p>"{testimonial.content}"</p>
              </div>
              <div className="testimonial-author">
                <div className="avatar">{testimonial.avatar}</div>
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === activeTestimonial ? 'active' : ''}`}
                onClick={() => setActiveTestimonial(index)}
              ></button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Start Your AI Journey <span className="gradient-text">Today</span></h2>
          <p>Join thousands of students learning AI development with our comprehensive curriculum</p>
          <button className="btn-cta">
            <span>Enroll Now</span>
            <i className="fas fa-arrow-right"></i>
          </button>
          <div className="cta-stats">
            <div className="cta-stat">
              <i className="fas fa-user-graduate"></i>
              <div>
                <div className="number">1,240+</div>
                <div className="label">Active Students</div>
              </div>
            </div>
            <div className="cta-stat">
              <i className="fas fa-star"></i>
              <div>
                <div className="number">4.9/5</div>
                <div className="label">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <style jsx>{`
        :root {
          --primary: #1C1C1E;
          --secondary: #2C2C2E;
          --accent1: #F9A826;
          --accent2: #E63946;
          --highlight: #43A047;
          --bg-light: #FDFCFB;
          --text-main: #FFFFFF;
          --text-secondary: #D1D1D6;
          --text-dark: #1A1A1A;
          --transition: all 0.3s ease;
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        }
        
        body {
          background-color: var(--primary);
          color: var(--text-main);
          line-height: 1.6;
          overflow-x: hidden;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        
        /* Hero Section */
        .hero {
          display: flex;
          align-items: center;
          min-height: 100vh;
          padding: 60px 0;
          gap: 40px;
        }
        
        .hero-content {
          flex: 1;
        }
        
        .badge {
          display: inline-block;
          background: linear-gradient(45deg, var(--accent2), var(--accent1));
          color: white;
          padding: 8px 16px;
          border-radius: 30px;
          font-size: 0.8rem;
          font-weight: 600;
          margin-bottom: 20px;
        }
        
        .hero-content h1 {
          font-size: 3.5rem;
          line-height: 1.2;
          margin-bottom: 20px;
        }
        
        .gradient-text {
          background: linear-gradient(90deg, var(--accent1), var(--accent2));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .hero-content p {
          font-size: 1.2rem;
          color: var(--text-secondary);
          margin-bottom: 30px;
          max-width: 600px;
        }
        
        .hero-buttons {
          display: flex;
          gap: 20px;
          margin-bottom: 40px;
        }
        
        .btn-primary, .btn-secondary, .btn-outline, .btn-cta {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 30px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          font-size: 1rem;
          transition: var(--transition);
          border: none;
        }
        
        .btn-primary {
          background-color: var(--accent1);
          color: var(--primary);
        }
        
        .btn-primary:hover {
          background-color: #e59400;
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(249, 168, 38, 0.3);
        }
        
        .btn-secondary {
          background-color: transparent;
          color: var(--text-main);
          border: 1px solid var(--secondary);
        }
        
        .btn-secondary:hover {
          background-color: var(--secondary);
          transform: translateY(-2px);
        }
        
        .hero-stats {
          display: flex;
          gap: 40px;
        }
        
        .stat {
          text-align: center;
        }
        
        .stat-value {
          font-size: 2rem;
          font-weight: 700;
          color: var(--accent1);
          margin-bottom: 5px;
        }
        
        .stat-label {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }
        
        .hero-image {
          flex: 1;
          display: flex;
          justify-content: center;
          position: relative;
        }
        
        .ai-visual {
          position: relative;
          width: 400px;
          height: 400px;
        }
        
        .main-visual {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 200px;
          height: 200px;
          background: var(--secondary);
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          box-shadow: 0 0 50px rgba(249, 168, 38, 0.2);
          z-index: 2;
        }
        
        .main-visual i {
          font-size: 5rem;
          color: var(--accent1);
        }
        
        .pulsating-circle {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: var(--accent1);
          opacity: 0.2;
          transform: scale(1);
          animation: pulse 3s infinite;
        }
        
        .floating-card {
          position: absolute;
          background: var(--secondary);
          padding: 15px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
          z-index: 3;
          animation: float 6s ease-in-out infinite;
        }
        
        .card-1 {
          top: 20%;
          left: 0;
          animation-delay: 0s;
        }
        
        .card-2 {
          top: 10%;
          right: 0;
          animation-delay: 1s;
        }
        
        .card-3 {
          bottom: 20%;
          right: 10%;
          animation-delay: 2s;
        }
        
        .floating-card i {
          color: var(--accent1);
          font-size: 1.2rem;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        
        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.2; }
          50% { transform: scale(1.1); opacity: 0.1; }
          100% { transform: scale(1); opacity: 0.2; }
        }
        
        /* Partners Section */
        .partners {
          padding: 60px 0;
          text-align: center;
          border-top: 1px solid var(--secondary);
          border-bottom: 1px solid var(--secondary);
        }
        
        .partners p {
          color: var(--text-secondary);
          margin-bottom: 30px;
        }
        
        .partners-grid {
          display: flex;
          justify-content: center;
          gap: 40px;
          flex-wrap: wrap;
        }
        
        .partner-logo {
          color: var(--text-secondary);
          font-weight: 600;
          opacity: 0.7;
          transition: var(--transition);
        }
        
        .partner-logo:hover {
          opacity: 1;
          color: var(--text-main);
        }
        
        /* Features Section */
        .features {
          padding: 100px 0;
        }
        
        .section-header {
          text-align: center;
          margin-bottom: 60px;
        }
        
        .section-header h2 {
          font-size: 2.5rem;
          margin-bottom: 15px;
        }
        
        .section-header p {
          color: var(--text-secondary);
          font-size: 1.1rem;
          max-width: 600px;
          margin: 0 auto;
        }
        
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
        }
        
        .feature-card {
          background-color: var(--secondary);
          padding: 30px;
          border-radius: 12px;
          transition: var(--transition);
          position: relative;
          overflow: hidden;
        }
        
        .feature-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 5px;
          height: 0;
          background: linear-gradient(to bottom, var(--accent1), var(--accent2));
          transition: var(--transition);
        }
        
        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }
        
        .feature-card:hover::before {
          height: 100%;
        }
        
        .feature-icon {
          width: 70px;
          height: 70px;
          background: linear-gradient(45deg, var(--accent1), var(--accent2));
          border-radius: 18px;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 20px;
          font-size: 1.8rem;
        }
        
        .feature-card h3 {
          font-size: 1.4rem;
          margin-bottom: 15px;
        }
        
        .feature-card p {
          color: var(--text-secondary);
          margin-bottom: 20px;
        }
        
        .feature-link {
          display: flex;
          align-items: center;
          gap: 5px;
          color: var(--accent1);
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition);
        }
        
        .feature-link:hover {
          gap: 10px;
        }
        
        /* Courses Preview */
        .courses-preview {
          padding: 100px 0;
          background-color: var(--secondary);
          border-radius: 20px;
        }
        
        .courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
          margin-bottom: 50px;
        }
        
        .course-card {
          background-color: var(--primary);
          padding: 30px;
          border-radius: 12px;
          transition: var(--transition);
          position: relative;
        }
        
        .course-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }
        
        .course-number {
          position: absolute;
          top: -15px;
          left: 20px;
          background: linear-gradient(45deg, var(--accent1), var(--accent2));
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          font-weight: 700;
          font-size: 1.2rem;
        }
        
        .course-icon {
          width: 60px;
          height: 60px;
          background: rgba(249, 168, 38, 0.1);
          border-radius: 15px;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 20px;
          font-size: 1.5rem;
          color: var(--accent1);
        }
        
        .course-card h3 {
          font-size: 1.4rem;
          margin-bottom: 15px;
        }
        
        .course-card p {
          color: var(--text-secondary);
          margin-bottom: 20px;
        }
        
        .progress-bar {
          height: 6px;
          background-color: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
          margin-bottom: 15px;
          overflow: hidden;
        }
        
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent1), var(--accent2));
          border-radius: 3px;
        }
        
        .course-meta {
          display: flex;
          justify-content: space-between;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }
        
        .course-meta i {
          margin-right: 5px;
        }
        
        .view-all {
          text-align: center;
        }
        
        .btn-outline {
          background: transparent;
          color: var(--text-main);
          border: 1px solid var(--accent1);
        }
        
        .btn-outline:hover {
          background-color: var(--accent1);
          color: var(--primary);
          box-shadow: 0 10px 20px rgba(249, 168, 38, 0.3);
        }
        
        /* Testimonials */
        .testimonials {
          padding: 100px 0;
        }
        
        .testimonials-container {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
          height: 300px;
        }
        
        .testimonial-card {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          opacity: 0;
          transform: translateY(20px);
          transition: var(--transition);
          background: var(--secondary);
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }
        
        .testimonial-card.active {
          opacity: 1;
          transform: translateY(0);
        }
        
        .testimonial-content {
          margin-bottom: 20px;
          font-size: 1.1rem;
          font-style: italic;
        }
        
        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        
        .avatar {
          font-size: 2rem;
        }
        
        .author-info h4 {
          margin-bottom: 5px;
        }
        
        .author-info p {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }
        
        .testimonial-dots {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 330px;
        }
        
        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--text-secondary);
          border: none;
          cursor: pointer;
          transition: var(--transition);
        }
        
        .dot.active {
          background: var(--accent1);
          transform: scale(1.2);
        }
        
        /* CTA Section */
        .cta-section {
          background: linear-gradient(45deg, var(--accent1), var(--accent2));
          padding: 80px 0;
          border-radius: 20px;
          margin: 40px 0;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        
        .cta-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.1' fill-rule='evenodd'/%3E%3C/svg%3E");
          opacity: 0.3;
        }
        
        .cta-content {
          position: relative;
          z-index: 2;
        }
        
        .cta-content h2 {
          font-size: 2.5rem;
          margin-bottom: 15px;
        }
        
        .cta-content p {
          font-size: 1.1rem;
          margin-bottom: 30px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }
        
        .btn-cta {
          background-color: var(--primary);
          color: var(--text-main);
          margin: 0 auto 40px;
        }
        
        .btn-cta:hover {
          background-color: var(--text-dark);
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }
        
        .cta-stats {
          display: flex;
          justify-content: center;
          gap: 40px;
        }
        
        .cta-stat {
          display: flex;
          align-items: center;
          gap: 15px;
        }
        
        .cta-stat i {
          font-size: 2rem;
        }
        
        .number {
          font-size: 1.5rem;
          font-weight: 700;
        }
        
        .label {
          font-size: 0.9rem;
        }
        
        
        /* Responsive Design */
        @media (max-width: 992px) {
          .hero {
            flex-direction: column;
            text-align: center;
            padding: 60px 0;
          }
          
          .hero-content p {
            margin-left: auto;
            margin-right: auto;
          }
          
          .hero-buttons {
            justify-content: center;
          }
          
          .hero-stats {
            justify-content: center;
          }
          
          .ai-visual {
            width: 300px;
            height: 300px;
          }
        }
        
        @media (max-width: 768px) {
          .hero-content h1 {
            font-size: 2.5rem;
          }
          
          .hero-buttons {
            flex-direction: column;
            align-items: center;
          }
          
          .hero-stats {
            flex-wrap: wrap;
          }
          
          .floating-card {
            display: none;
          }
        }
        
        @media (max-width: 576px) {
          .hero-content h1 {
            font-size: 2rem;
          }
          
          .section-header h2 {
            font-size: 2rem;
          }
          
          .features-grid, .courses-grid {
            grid-template-columns: 1fr;
          }
          
          .cta-stats {
            flex-direction: column;
            gap: 20px;
          }
        }
      `}</style>
    </div>
  );
}