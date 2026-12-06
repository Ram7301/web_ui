'use client';
import React from 'react';
import { Box, Container, Grid, Typography, Divider, IconButton } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const footerLinks = {
  Company: ['Home', 'About Us', 'Services', 'Contact Us', 'Industries'],
  // 'Quick Links': ['Clients', 'Testimonials', 'FAQs', 'Certifications', 'Company Profile'],
};

export default function Footer() {
  return (
    <Box sx={{ bgcolor: '#0d0d0d', color: '#fff', pt: { xs: 8, md: 10 }, pb: 4 }}>
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 5, md: 8 }}>
          {/* Brand */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box
              component="a"
              href="#home"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                bgcolor: '#ffffff',
                px: 1.5,
                py: 1,
                borderRadius: '4px',
                mb: 3,
                textDecoration: 'none',
              }}
            >
              <Box
                component="img"
                src="/assets/logo/logo.svg"
                alt="S Four S Engineering Logo"
                sx={{
                  height: 44,
                  width: 'auto',
                  display: 'block',
                }}
              />
            </Box>
            <Typography sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', lineHeight: 1.8, mb: 3, maxWidth: 280 }}>
              Industrial crane manufacturing and material handling solutions backed by 25+ years of engineering experience, designed for serious lifting performance across India and international markets.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {[WhatsAppIcon, EmailIcon].map((Icon, i) => (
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
              { icon: <PhoneIcon sx={{ fontSize: '0.9rem' }} />, text: '+91 99448 24727' },
              { icon: <EmailIcon sx={{ fontSize: '0.9rem' }} />, text: 's4sengineeringsolution@gmail.com' },
              { icon: <LocationOnIcon sx={{ fontSize: '0.9rem' }} />, text: '43/4, Vadugan Thottam, Donbosco Puram, Vellakinaru, Coimbatore - 641 029.' },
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
            © 2026 S Four S Engineering. All Rights Reserved.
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
