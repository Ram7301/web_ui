'use client';
import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function CTABanner() {
  return (
    <Box
      sx={{
        position: 'relative',
        py: { xs: 6, md: 7 },
        bgcolor: '#FFC107',
        overflow: 'hidden',
      }}
    >
      {/* Diagonal accent */}
      <Box
        sx={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: { xs: '30%', md: '40%' },
          bgcolor: 'rgba(0,0,0,0.06)',
          clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)',
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'flex-start', md: 'center' },
            justifyContent: 'space-between',
            gap: 3,
          }}
        >
          <Box>
            <Typography sx={{ fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', mb: 1 }}>
              Have a Project in Mind?
            </Typography>
            <Typography
              variant="h3"
              sx={{ fontWeight: 900, fontSize: { xs: '1.8rem', md: '2.4rem' }, textTransform: 'uppercase', lineHeight: 1.1 }}
            >
              LET&apos;S DISCUSS YOUR
              <br />
              LIFTING REQUIREMENTS.
            </Typography>
          </Box>
          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
            href="#contact"
            sx={{
              bgcolor: '#000',
              color: '#FFC107',
              fontWeight: 700,
              px: 4,
              py: 1.8,
              fontSize: '0.9rem',
              letterSpacing: '0.08em',
              flexShrink: 0,
              '&:hover': { bgcolor: '#1a1a1a' },
            }}
          >
            Enquire Now
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
