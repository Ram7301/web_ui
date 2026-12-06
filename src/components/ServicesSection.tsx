'use client';
import React from 'react';
import { Box, Container, Grid, Typography, Card, CardContent, CardMedia } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const services = [
  {
    title: 'EOT Cranes',
    description: 'Electric Overhead Travelling cranes for heavy-duty industrial lifting in factories and warehouses.',
    image: '/assets/images/solution_section/eot_crane.png',
  },
  {
    title: 'Overhead Cranes',
    description: 'Single and double girder overhead cranes engineered for precise load handling across your facility.',
    image: '/assets/images/solution_section/overhead_crane.png',
  },
  {
    title: 'Gantry Cranes',
    description: 'Freestanding gantry crane systems for outdoor yards, shipyards, and open workshop areas.',
    image: '/assets/images/solution_section/gantry_crane.png',
  },
  {
    title: 'Jib Cranes',
    description: 'Wall-mounted and pillar-mounted jib cranes for localised lifting in production cells.',
    image: '/assets/images/solution_section/jib_crane.png',
  },
  {
    title: 'Wire Rope Hoists',
    description: 'High-performance wire rope hoists with variable speed drives for smooth and safe material handling.',
    image: '/assets/images/solution_section/wire_rope_hoists.png',
  },
  {
    title: 'Maintenance & AMC',
    description: 'Comprehensive annual maintenance contracts and 24×7 breakdown support for all crane systems.',
    image: '/assets/images/solution_section/maintenance.png',
  },
];

export default function ServicesSection() {
  return (
    <Box id="services" sx={{ py: { xs: 8, md: 12 }, bgcolor: '#f5f5f5' }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 7, maxWidth: 600 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Box sx={{ width: 36, height: 3, bgcolor: '#FFC107' }} />
            <Typography
              sx={{ color: '#FFC107', fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}
            >
              What We Offer
            </Typography>
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 900,
              fontSize: { xs: '2.4rem', md: '3rem' },
              lineHeight: 1.05,
              textTransform: 'uppercase',
            }}
          >
            OUR{' '}
            <Box component="span" sx={{ color: '#FFC107' }}>
              CRANE
            </Box>{' '}
            SOLUTIONS
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {services.map((service, i) => (
            <Grid key={i} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card
                sx={{
                  height: '100%',
                  borderRadius: 0,
                  boxShadow: 'none',
                  overflow: 'hidden',
                  position: 'relative',
                  cursor: 'pointer',
                  '&:hover .card-overlay': { opacity: 1 },
                  '&:hover img': { transform: 'scale(1.05)' },
                }}
              >
                <Box sx={{ position: 'relative', overflow: 'hidden', height: 240 }}>
                  <Box
                    component="img"
                    src={service.image}
                    alt={service.title}
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.4s ease',
                    }}
                  />
                  {/* Number badge */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 16,
                      left: 16,
                      bgcolor: '#FFC107',
                      color: '#000',
                      fontWeight: 900,
                      fontSize: '0.7rem',
                      px: 1.5,
                      py: 0.5,
                      letterSpacing: '0.08em',
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </Box>
                </Box>
                <CardContent sx={{ bgcolor: '#fff', borderTop: '3px solid #FFC107', p: 3 }}>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 800, mb: 1.5, fontSize: '1.05rem', textTransform: 'uppercase' }}
                  >
                    {service.title}
                  </Typography>
                  <Typography sx={{ color: '#666', fontSize: '0.875rem', lineHeight: 1.7 }}>
                    {service.description}
                  </Typography>
                  {/* <Box
                    sx={{
                      mt: 2,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                      color: '#FFC107',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      '&:hover': { gap: 1 },
                      transition: 'gap 0.2s',
                    }}
                  >
                    Learn More <ArrowForwardIcon sx={{ fontSize: '0.9rem' }} />
                  </Box> */}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
