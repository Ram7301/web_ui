'use client';
import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Container, Chip } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const slides = [
  {
    image: '/assets/images/hero_section/hero_image_1.png',
    tag: 'EOT Crane Solutions — India',
    headline1: 'EOT CRANES',
    headline2: 'BUILT TO PERFORM.',
    sub: 'Looking for a crane manufacturer? We provide EOT and overhead crane solutions for manufacturing plants, workshops, warehouses and industrial material handling applications.',
  },
  {
    image: '/assets/images/hero_section/hero_image_2.png',
    tag: 'Overhead Crane — Manufacturing',
    headline1: 'ENGINEERING',
    headline2: 'EXCELLENCE.',
    sub: 'Precision-engineered lifting solutions designed for heavy-duty industrial applications. Reliable, safe, and built to last.',
  },
  {
    image: '/assets/images/hero_section/hero_image_3.png',
    tag: 'Industrial Lifting — Nationwide',
    headline1: 'HEAVY LIFTING',
    headline2: 'MADE SIMPLE.',
    sub: 'From design to installation, we deliver end-to-end crane solutions tailored to your site and load requirements.',
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const slide = slides[current];

  return (
    <Box
      id="home"
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background images */}
      {slides.map((s, i) => (
        <Box
          key={i}
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${s.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transition: 'opacity 1.2s ease',
            opacity: i === current ? 1 : 0,
            '&::after': {
              content: '""',
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.1) 100%)',
            },
          }}
        />
      ))}

      {/* Content */}
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2, pt: 12 }}>
        <Box sx={{ maxWidth: 600 }}>
          {/* Tag */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Box sx={{ width: 36, height: 2, bgcolor: '#FFC107' }} />
            <Typography
              variant="caption"
              sx={{ color: '#FFC107', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', fontSize: '0.7rem' }}
            >
              {slide.tag}
            </Typography>
          </Box>

          {/* Headline */}
          <Typography
            variant="h1"
            sx={{
              color: '#ffffff',
              fontSize: { xs: '2.8rem', sm: '3.5rem', md: '4.5rem', lg: '5rem' },
              lineHeight: 1.05,
              fontWeight: 900,
              textTransform: 'uppercase',
              mb: 0.5,
            }}
          >
            {slide.headline1}
          </Typography>
          <Typography
            variant="h1"
            sx={{
              color: '#FFC107',
              fontSize: { xs: '2.8rem', sm: '3.5rem', md: '4.5rem', lg: '5rem' },
              lineHeight: 1.05,
              fontWeight: 900,
              textTransform: 'uppercase',
              mb: 3,
            }}
          >
            {slide.headline2}
          </Typography>

          {/* Sub */}
          <Typography
            sx={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.95rem', lineHeight: 1.7, mb: 4, maxWidth: 480 }}
          >
            {slide.sub}
          </Typography>

          {/* CTAs */}
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              href="#contact"
              sx={{
                bgcolor: '#FFC107',
                color: '#000',
                fontWeight: 700,
                px: 3.5,
                py: 1.5,
                fontSize: '0.85rem',
                letterSpacing: '0.08em',
                '&:hover': { bgcolor: '#FFB300' },
              }}
            >
              Enquire Now
            </Button>
            <Button
              variant="outlined"
              size="large"
              endIcon={<ArrowForwardIcon />}
              href="#products"
              sx={{
                borderColor: 'rgba(255,255,255,0.6)',
                color: '#fff',
                fontWeight: 700,
                px: 3.5,
                py: 1.5,
                fontSize: '0.85rem',
                letterSpacing: '0.08em',
                '&:hover': { borderColor: '#FFC107', color: '#FFC107', bgcolor: 'transparent' },
              }}
            >
              Explore Our Cranes
            </Button>
          </Box>
        </Box>
      </Container>

      {/* Slide indicators */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 32,
          right: 48,
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
      >
        {slides.map((_, i) => (
          <Box
            key={i}
            onClick={() => setCurrent(i)}
            sx={{
              width: i === current ? 28 : 8,
              height: 3,
              bgcolor: i === current ? '#FFC107' : 'rgba(255,255,255,0.4)',
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
          />
        ))}
        <Typography sx={{ color: '#fff', ml: 1, fontSize: '0.75rem', fontWeight: 600 }}>
          {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </Typography>
      </Box>

      {/* Scroll down */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 24,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 0.5,
          animation: 'bounce 2s infinite',
          '@keyframes bounce': {
            '0%, 100%': { transform: 'translateX(-50%) translateY(0)' },
            '50%': { transform: 'translateX(-50%) translateY(8px)' },
          },
        }}
      >
        <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          Explore Our Solutions
        </Typography>
        <KeyboardArrowDownIcon sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.2rem' }} />
      </Box>
    </Box>
  );
}
