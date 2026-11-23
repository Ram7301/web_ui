'use client';
import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useScrollTrigger,
  Container,
  Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Industries', href: '#industries' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 50 });

  return (
    <>
      <AppBar
        position="fixed"
        elevation={trigger ? 4 : 0}
        sx={{
          backgroundColor: trigger ? '#ffffff' : 'rgba(255,255,255,0.97)',
          borderBottom: '1px solid #e0e0e0',
          transition: 'all 0.3s ease',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', py: 0.5 }}>
            {/* Logo */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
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
                <Box sx={{ fontWeight: 900, fontSize: '1.1rem', lineHeight: 1, color: '#1a1a1a', letterSpacing: '0.05em' }}>
                  CRANE
                </Box>
                <Box sx={{ fontWeight: 400, fontSize: '0.6rem', color: '#888', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                  LIFTING SOLUTIONS
                </Box>
              </Box>
            </Box>

            {/* Desktop nav */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5 }}>
              {navLinks.map((link) => (
                <Button
                  key={link.label}
                  href={link.href}
                  sx={{
                    color: '#1a1a1a',
                    fontWeight: 600,
                    fontSize: '0.82rem',
                    letterSpacing: '0.04em',
                    px: 1.5,
                    py: 1,
                    borderRadius: 0,
                    '&:hover': { color: '#FFC107', backgroundColor: 'transparent' },
                  }}
                >
                  {link.label}
                </Button>
              ))}
              <Button
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                href="#contact"
                sx={{
                  ml: 2,
                  bgcolor: '#FFC107',
                  color: '#000',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  px: 2.5,
                  py: 1,
                  '&:hover': { bgcolor: '#FFB300' },
                }}
              >
                Get a Quote
              </Button>
            </Box>

            {/* Mobile menu */}
            <IconButton
              sx={{ display: { xs: 'flex', md: 'none' }, color: '#1a1a1a' }}
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 280, pt: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', px: 2 }}>
            <IconButton onClick={() => setDrawerOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Divider />
          <List>
            {navLinks.map((link) => (
              <ListItem key={link.label} component="a" href={link.href} onClick={() => setDrawerOpen(false)}>
                <ListItemText
                  primary={link.label}
                  sx={{ '& .MuiListItemText-primary': { fontWeight: 600, fontSize: '1rem' } }}
                />
              </ListItem>
            ))}
          </List>
          <Box sx={{ px: 2, mt: 2 }}>
            <Button fullWidth variant="contained" href="#contact" sx={{ bgcolor: '#FFC107', color: '#000', fontWeight: 700 }}>
              Get a Quote
            </Button>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
