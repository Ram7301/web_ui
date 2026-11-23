'use client';
import React from 'react';
import { Box, Container, Grid, Typography } from '@mui/material';
import EngineeringIcon from '@mui/icons-material/Engineering';
import VerifiedIcon from '@mui/icons-material/Verified';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import SpeedIcon from '@mui/icons-material/Speed';
import HandshakeIcon from '@mui/icons-material/Handshake';
import ConstructionIcon from '@mui/icons-material/Construction';

const reasons = [
  {
    icon: <EngineeringIcon sx={{ fontSize: '2.5rem', color: '#FFC107' }} />,
    title: 'Expert Engineering',
    description: 'Our team of qualified engineers designs every crane system to exact specifications and safety standards.',
  },
  {
    icon: <VerifiedIcon sx={{ fontSize: '2.5rem', color: '#FFC107' }} />,
    title: 'Quality Certified',
    description: 'All products are manufactured under strict quality protocols and comply with IS/ISO standards.',
  },
  {
    icon: <SupportAgentIcon sx={{ fontSize: '2.5rem', color: '#FFC107' }} />,
    title: '24×7 Support',
    description: 'Round-the-clock technical support and rapid breakdown response anywhere in India.',
  },
  {
    icon: <SpeedIcon sx={{ fontSize: '2.5rem', color: '#FFC107' }} />,
    title: 'On-Time Delivery',
    description: 'We commit to project timelines and deliver on schedule without compromising quality.',
  },
  {
    icon: <HandshakeIcon sx={{ fontSize: '2.5rem', color: '#FFC107' }} />,
    title: 'End-to-End Service',
    description: 'From concept to commissioning — design, manufacturing, installation, and maintenance under one roof.',
  },
  {
    icon: <ConstructionIcon sx={{ fontSize: '2.5rem', color: '#FFC107' }} />,
    title: 'Custom Solutions',
    description: 'Every crane is engineered for your specific application, load, span, and operating environment.',
  },
];

export default function WhyUsSection() {
  return (
    <Box
      id="industries"
      sx={{
        py: { xs: 8, md: 12 },
        position: 'relative',
        overflow: 'hidden',
        bgcolor: '#1a1a1a',
      }}
    >
      {/* BG image with overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/assets/images/bg9.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.08,
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <Box sx={{ mb: 7, textAlign: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 2 }}>
            <Box sx={{ width: 36, height: 3, bgcolor: '#FFC107' }} />
            <Typography
              sx={{ color: '#FFC107', fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}
            >
              Why Choose Us
            </Typography>
            <Box sx={{ width: 36, height: 3, bgcolor: '#FFC107' }} />
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 900,
              fontSize: { xs: '2.4rem', md: '3rem' },
              lineHeight: 1.05,
              textTransform: 'uppercase',
              color: '#fff',
            }}
          >
            THE{' '}
            <Box component="span" sx={{ color: '#FFC107' }}>
              CRANE
            </Box>{' '}
            EXPERTS
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {reasons.map((reason, i) => (
            <Grid key={i} size={{ xs: 12, sm: 6, md: 4 }}>
              <Box
                sx={{
                  p: 4,
                  border: '1px solid rgba(255,255,255,0.08)',
                  height: '100%',
                  transition: 'border-color 0.3s, background 0.3s',
                  '&:hover': {
                    borderColor: '#FFC107',
                    bgcolor: 'rgba(255,193,7,0.05)',
                  },
                }}
              >
                <Box sx={{ mb: 2 }}>{reason.icon}</Box>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, color: '#fff', mb: 1.5, textTransform: 'uppercase', fontSize: '0.95rem', letterSpacing: '0.05em' }}
                >
                  {reason.title}
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', lineHeight: 1.7 }}>
                  {reason.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
