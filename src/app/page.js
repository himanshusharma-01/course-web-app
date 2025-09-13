'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import './homepage.css';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
      {/* Navigation */}
      <nav className={`navbar ${scrollPosition > 50 ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo">
            <i className="fas fa-brain"></i>
            <span>AI Mastery</span>
          </div>
          <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
            <Link href="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link href="/courses" onClick={() => setMobileMenuOpen(false)}>Courses</Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)}>About</Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
            <div className="auth-buttons">
              <button className="btn-login">Login</button>
              <button className="btn-signup">Sign Up</button>
            </div>
          </div>
          <div className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </div>
        </div>
      </nav>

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

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <div className="logo">
              <i className="fas fa-brain"></i>
              <span>AI Mastery</span>
            </div>
            <p>Master AI development from prompt engineering to backend implementation</p>
            <div className="social-icons">
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-linkedin"></i></a>
              <a href="#"><i className="fab fa-github"></i></a>
              <a href="#"><i className="fab fa-youtube"></i></a>
            </div>
          </div>
          <div className="footer-section">
            <h4>Platform</h4>
            <ul>
              <li><a href="#">Courses</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Testimonials</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Stay Updated</h4>
            <p>Subscribe to our newsletter for the latest updates</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your email address" />
              <button><i className="fas fa-paper-plane"></i></button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} AI Mastery. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}