import React, { useEffect, useRef } from 'react';
import { Container, Typography, Box, Button, Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import '../styles/home.css';

const Home = () => {
  const navigate = useNavigate();

  // Refs for scroll-triggered animations
  const featureRefs = useRef([]);
  const testimonialRefs = useRef([]);
  const heroRef = useRef(null);
  const buttonRefs = useRef([]);

  featureRefs.current = [];
  testimonialRefs.current = [];
  buttonRefs.current = [];

  const addToFeatureRefs = (el) => {
    if (el && !featureRefs.current.includes(el)) featureRefs.current.push(el);
  };
  const addToTestimonialRefs = (el) => {
    if (el && !testimonialRefs.current.includes(el)) testimonialRefs.current.push(el);
  };
  const addToButtonRefs = (el) => {
    if (el && !buttonRefs.current.includes(el)) buttonRefs.current.push(el);
  };

  useEffect(() => {
    // Animate hero section on page load
    if (heroRef.current) {
      heroRef.current.classList.add('animate');
    }

    // Animate buttons with slight delay
    buttonRefs.current.forEach((btn, index) => {
      setTimeout(() => btn.classList.add('animate'), 400 + index * 200);
    });

    // Intersection Observer for feature & testimonial cards
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    featureRefs.current.forEach((el) => observer.observe(el));
    testimonialRefs.current.forEach((el) => observer.observe(el));
  }, []);

  const features = [
    {
      title: '🔒 Secure Tracking',
      description: 'Keep your financial data encrypted and safe with modern cryptography.',
    },
    {
      title: '📊 Smart Budgets',
      description: 'AI-powered insights help you create and stick to your budgets easily.',
    },
    {
      title: '🤖 Anomaly Detection',
      description: 'Detect unusual spending patterns with soft computing and ML algorithms.',
    },
  ];

  const testimonials = [
    {
      text: '"This app completely changed how I manage my finances. I feel more secure and organized!"',
      author: '— Rahul Sharma, Student',
    },
    {
      text: '"The budget tracking and anomaly detection features are a game-changer for my small business."',
      author: '— Priya Verma, Entrepreneur',
    },
    {
      text: '"Finally an app that’s simple, secure, and smart. Highly recommend it!"',
      author: '— Ankit Patel, Software Engineer',
    },
  ];

  return (
    <div className="home-container">
      <Container maxWidth="md">
        {/* Hero Section */}
        <Box className="home-content" ref={heroRef}>
          <Typography variant="h2" component="h1" gutterBottom className="home-title">
            Your Personal Financial Manager
          </Typography>
          <Typography variant="h5" className="home-subtitle">
            Securely track your spending, manage your budgets, and detect unusual
            activity with our AI-powered anomaly detection.
          </Typography>
          <Box sx={{ mt: 5 }}>
            <Grid container spacing={2} justifyContent="center">
              <Grid item>
                <Button
                  variant="contained"
                  size="large"
                  onClick={() => navigate('/login')}
                  className="home-button"
                  ref={addToButtonRefs}
                >
                  Get Started
                </Button>
              </Grid>
              <Grid item>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => navigate('/register')}
                  className="home-button"
                  ref={addToButtonRefs}
                >
                  Register
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Box>

        {/* Features Section */}
        <Box sx={{ mt: 8 }}>
          <Typography variant="h4" component="h2" align="center" gutterBottom fontWeight="bold">
            Why Choose Our Finance Manager?
          </Typography>

          <Grid container spacing={4} sx={{ mt: 2 }}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={4} key={index}>
                <div className="feature-card" ref={addToFeatureRefs}>
                  <Typography variant="h6">{feature.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </div>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Testimonials Section */}
        <Box sx={{ mt: 10, mb: 6 }}>
          <Typography variant="h4" component="h2" align="center" gutterBottom fontWeight="bold">
            What Our Users Say
          </Typography>

          <Grid container spacing={4} sx={{ mt: 2 }}>
            {testimonials.map((testimonial, index) => (
              <Grid item xs={12} md={4} key={index}>
                <div className="testimonial-card" ref={addToTestimonialRefs}>
                  <Typography variant="body1" gutterBottom>
                    {testimonial.text}
                  </Typography>
                  <Typography variant="subtitle2" color="text.secondary">
                    {testimonial.author}
                  </Typography>
                </div>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </div>
  );
};

export default Home;
