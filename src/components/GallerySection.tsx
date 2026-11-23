'use client';
import React from 'react';
import { Box, Container, Grid, Typography } from '@mui/material';

const images = [
  { src: '/assets/images/bg1.jpeg', label: 'EOT Crane' },
  { src: '/assets/images/bg2.jpeg', label: 'Overhead Crane' },
  { src: '/assets/images/bg3.jpeg', label: 'Gantry Crane' },
  { src: '/assets/images/bg5.jpeg', label: 'Industrial Hoist' },
  { src: '/assets/images/bg6.jpeg', label: 'Jib Crane' },
  { src: '/assets/images/bg10.jpeg', label: 'Installation' },
];

export default function GallerySection() {
  return (
    <Box id="products" sx={{ py: { xs: 8, md: 12 }, bgcolor: '#fff' }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 7, textAlign: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 2 }}>
            <Box sx={{ width: 36, height: 3, bgcolor: '#FFC107' }} />
            <Typography
              sx={{ color: '#FFC107', fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}
            >
              Our Projects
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
            }}
          >
            PROJECT{' '}
            <Box component="span" sx={{ color: '#FFC107' }}>
              GALLERY
            </Box>
          </Typography>
        </Box>

        <Grid container spacing={2}>
          {images.map((img, i) => (
            <Grid key={i} size={{ xs: 12, sm: 6, md: i === 0 ? 6 : 3 }}>
              <Box
                sx={{
                  position: 'relative',
                  height: i === 0 ? { xs: 240, md: 400 } : { xs: 200, md: 195 },
                  overflow: 'hidden',
                  cursor: 'pointer',
                  '&:hover img': { transform: 'scale(1.07)' },
                  '&:hover .gallery-label': { opacity: 1 },
                }}
              >
                <Box
                  component="img"
                  src={img.src}
                  alt={img.label}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease',
                  }}
                />
                <Box
                  className="gallery-label"
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    bgcolor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'flex-end',
                    p: 2,
                    opacity: 0,
                    transition: 'opacity 0.3s',
                  }}
                >
                  <Typography
                    sx={{ color: '#fff', fontWeight: 700, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}
                  >
                    {img.label}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
