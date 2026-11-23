'use client';
import React from 'react';
import { Box, Container, Grid, Typography, Divider, IconButton } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const footerLinks = {
  Company: ['Home', 'About Us', 'Services', 'Products', 'Blogs', 'Contact Us', 'Industries'],
  'Quick Links': ['Clients', 'Testimonials', 'FAQs', 'Certifications', 'Company Profile'],
};

export default function Footer() {
  return (
    <Box sx={{ bgcolor: '#0d0d0d', color: '#fff', pt: { xs: 8, md: 10 }, pb: 4 }}>
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 5, md: 8 }}>
          {/* Brand */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  background: 'linear-gradient(135deg, #FFC107 0%, #FF8F00 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: '1.4rem',
                  color: '#000',
                  borderRadius: '4px',
                }}
              >
                C
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 900, fontSize: '1.1rem', lineHeight: 1, letterSpacing: '0.05em' }}>CRANE</Typography>
                <Typography sx={{ fontWeight: 400, fontSize: '0.6rem', color: '#888', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                  LIFTING SOLUTIONS
                </Typography>
              </Box>
            </Box>
            <Typography sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', lineHeight: 1.8, mb: 3, maxWidth: 280 }}>
              Industrial crane manufacturing and material handling solutions backed by 25+ years of engineering experience, designed for serious lifting performance across India and international markets.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {[LinkedInIcon, WhatsAppIcon, EmailIcon].map((Icon, i) => (
                <IconButton
                  key={i}
                  sx={{
                    width: 36,
                    height: 36,
                    bgcolor: 'rgba(255,255,255,0.08)',
                    color: '#fff',
                    borderRadius: 0,
                    '&:hover': { bgcolor: '#FFC107', color: '#000' },
                    transition: 'all 0.2s',
                  }}
                >
                  <Icon sx={{ fontSize: '1.1rem' }} />
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <Grid key={heading} size={{ xs: 6, md: 2 }}>
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  mb: 2.5,
                  color: '#fff',
                }}
              >
                {heading}
              </Typography>
              {links.map((link) => (
                <Typography
                  key={link}
                  component="a"
                  href="#"
                  sx={{
                    display: 'block',
                    color: 'rgba(255,255,255,0.5)',
                    fontSize: '0.85rem',
                    mb: 1.2,
                    textDecoration: 'none',
                    '&:hover': { color: '#FFC107' },
                    transition: 'color 0.2s',
                  }}
                >
                  {link}
                </Typography>
              ))}
            </Grid>
          ))}

          {/* Contact */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Typography
              sx={{ fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', mb: 2.5 }}
            >
              Get In Touch
            </Typography>
            {[
              { icon: <PhoneIcon sx={{ fontSize: '0.9rem' }} />, text: '+91 98182 18650' },
              { icon: <EmailIcon sx={{ fontSize: '0.9rem' }} />, text: 'info@cranelifting.in' },
              { icon: <LocationOnIcon sx={{ fontSize: '0.9rem' }} />, text: 'Industrial Area, Ghaziabad, Uttar Pradesh 201002, India' },
            ].map((item, i) => (
              <Box key={i} sx={{ display: 'flex', gap: 1.5, mb: 2, alignItems: 'flex-start' }}>
                <Box sx={{ color: '#FFC107', flexShrink: 0, mt: 0.2 }}>{item.icon}</Box>
                <Typography sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', lineHeight: 1.6 }}>
                  {item.text}
                </Typography>
              </Box>
            ))}
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', my: 5 }} />

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', gap: 2 }}>
          <Typography sx={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>
            © 2024 Crane Lifting Solutions. All Rights Reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            {['Privacy Policy', 'Contact'].map((link) => (
              <Typography
                key={link}
                component="a"
                href="#"
                sx={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', textDecoration: 'none', '&:hover': { color: '#FFC107' } }}
              >
                {link}
              </Typography>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
