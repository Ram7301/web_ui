'use client';
import React from 'react';
import { Box, Container, Grid, Typography, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';

const highlights = [
  'EOT / Overhead Cranes',
  'Gantry Cranes',
  'Jib Cranes',
  'Wire Rope Hoists',
  'Custom Lifting Solutions',
  'Installation & Maintenance',
];

export default function AboutSection() {
  return (
    <Box id="about" sx={{ py: { xs: 8, md: 12 }, bgcolor: '#fff' }}>
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 6, md: 10 }} sx={{ alignItems: 'center' }}>
          {/* Video side */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ position: 'relative' }}>
              <Box sx={{ overflow: 'hidden', width: '100%', height: { xs: 320, md: 480 } }}>
                <Box
                  component="video"
                  src="/assets/images/video/cranevideo.mp4"
                  poster="/assets/images/hero_section/hero_image_1.png"
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Crane manufacturing facility video"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    transform: 'scale(1.16)',
                    transformOrigin: '50% 8%',
                  }}
                />
              </Box>
              {/* Overlay badge */}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  bgcolor: 'rgba(0,0,0,0.85)',
                  px: 3,
                  py: 1.5,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                }}
              >
                <Box sx={{ width: 28, height: 28, bgcolor: '#FFC107', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 900 }}>
                  25
                </Box>
                <Box>
                  <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Industrial
                  </Typography>
                  <Typography sx={{ color: '#FFC107', fontWeight: 900, fontSize: '0.65rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    Engineering Legacy
                  </Typography>
                </Box>
              </Box>
              {/* Yellow accent bar */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: -16,
                  width: 6,
                  height: '60%',
                  bgcolor: '#FFC107',
                }}
              />
            </Box>
          </Grid>

          {/* Text side */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Box sx={{ width: 36, height: 3, bgcolor: '#FFC107' }} />
              <Typography
                sx={{ color: '#FFC107', fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}
              >
                About Our Company
              </Typography>
            </Box>

            <Typography
              variant="h2"
              sx={{
                fontWeight: 900,
                fontSize: { xs: '2.4rem', md: '3rem' },
                lineHeight: 1.05,
                textTransform: 'uppercase',
                mb: 3,
              }}
            >
              ENGINEERING
              <Box component="span" sx={{ color: '#FFC107', display: 'block' }}>
                EXCELLENCE.
              </Box>
              BUILT TO LIFT.
            </Typography>

            <Typography sx={{ color: '#555', fontSize: '0.95rem', lineHeight: 1.8, mb: 2 }}>
              <strong>S Four S Engineering</strong> is an established <strong>Crane Manufacturer in Coimbatore, Tamil Nadu</strong> with
              over 25 years of experience. We have helped businesses across India move materials around
              their facilities with crane systems planned for their day-to-day work and site requirements.
            </Typography>
            <Typography sx={{ color: '#555', fontSize: '0.95rem', lineHeight: 1.8, mb: 3 }}>
              Our range includes EOT cranes, overhead cranes, gantry cranes, jib cranes, wire rope hoists
              and customised lifting systems for different load capacities, spans and working conditions.
            </Typography>

            {/* Highlights */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
              {highlights.map((h) => (
                <Box key={h} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <CheckCircleOutlineIcon sx={{ color: '#FFC107', fontSize: '1rem' }} />
                  <Typography sx={{ fontSize: '0.82rem', fontWeight: 600, color: '#1a1a1a' }}>{h}</Typography>
                </Box>
              ))}
            </Box>

            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              href="#contact"
              sx={{ bgcolor: '#FFC107', color: '#000', fontWeight: 700, px: 3.5, py: 1.5, '&:hover': { bgcolor: '#FFB300' } }}
            >
              Enquire Now
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
