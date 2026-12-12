'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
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
import LoginIcon from '@mui/icons-material/Login';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import { AUTH_CHANGE_EVENT, isAuthenticated } from '@/lib/auth';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  // { label: 'Products', href: '#products' },
  { label: 'Industries', href: '#industries' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 50 });

  useEffect(() => {
    const syncAuth = () => setLoggedIn(isAuthenticated());
    syncAuth();
    window.addEventListener(AUTH_CHANGE_EVENT, syncAuth);
    window.addEventListener('storage', syncAuth);
    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, []);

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
            <Box
              component="a"
              href="#home"
              sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}
            >
              <Box
                component="img"
                src="/assets/logo/logo.svg"
                alt="S Four S Engineering Logo"
                sx={{
                  height: { xs: 40, md: 48 },
                  width: 'auto',
                  display: 'block',
                }}
              />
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
              <Button
                component={Link}
                href={loggedIn ? '/quotes' : '/login'}
                variant="outlined"
                startIcon={loggedIn ? <ReceiptLongIcon /> : <LoginIcon />}
                sx={{
                  ml: 1,
                  borderColor: '#1a1a1a',
                  color: '#1a1a1a',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  px: 2,
                  py: 0.9,
                  '&:hover': {
                    borderColor: '#0A4B8F',
                    bgcolor: '#0A4B8F',
                    color: '#fff',
                  },
                }}
              >
                {loggedIn ? 'Quote List' : 'Login'}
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
          <Box sx={{ px: 2, mt: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Button
              fullWidth
              variant="contained"
              href="#contact"
              onClick={() => setDrawerOpen(false)}
              sx={{ bgcolor: '#FFC107', color: '#000', fontWeight: 700 }}
            >
              Get a Quote
            </Button>
            <Button
              fullWidth
              component={Link}
              href={loggedIn ? '/quotes' : '/login'}
              variant="outlined"
              startIcon={loggedIn ? <ReceiptLongIcon /> : <LoginIcon />}
              onClick={() => setDrawerOpen(false)}
              sx={{ borderColor: '#1a1a1a', color: '#1a1a1a', fontWeight: 700 }}
            >
              {loggedIn ? 'Quote List' : 'Login'}
            </Button>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
