'use client';
import React from 'react';
import { Box, Container, Grid, Typography } from '@mui/material';

const stats = [
  { number: '25+', label: 'Years Experience' },
  { number: '100+', label: 'Projects Delivered' },
  { number: '25+', label: 'Ton Capacity' },
  { number: 'All', label: 'Over Tamilnadu' },
];

export default function StatsBar() {
  return (
    <Box sx={{ bgcolor: '#FFC107', py: { xs: 3, md: 2 } }}>
      <Container maxWidth="xl">
        <Grid container spacing={0}>
          {stats.map((stat, i) => (
            <Grid key={i} size={{ xs: 6, md: 3 }}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: { xs: 0.5, sm: 1.5 },
                  py: { xs: 2, md: 1.5 },
                  borderRight: i < stats.length - 1 ? '1px solid rgba(0,0,0,0.15)' : 'none',
                  textAlign: 'center',
                }}
              >
                <Typography
                  sx={{ fontWeight: 900, fontSize: { xs: '2rem', md: '2.2rem' }, lineHeight: 1, color: '#000' }}
                >
                  {stat.number}
                </Typography>
                <Typography
                  sx={{ fontWeight: 600, fontSize: '0.75rem', color: '#1a1a1a', letterSpacing: '0.08em', textTransform: 'uppercase' }}
                >
                  {stat.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
