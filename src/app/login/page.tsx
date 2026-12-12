'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  InputAdornment,
  IconButton,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import LoginIcon from '@mui/icons-material/Login';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { isAuthenticated, loginLocal } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace('/quotes');
    }
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (loginLocal(email, password)) {
      router.push('/quotes');
    } else {
      setError('Invalid email or password. Please check your credentials and try again.');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#f5f6f8',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        py: 6,
      }}
    >
      <Container maxWidth="sm">
        <Box sx={{ mb: 3 }}>
          <Button
            component={Link}
            href="/"
            startIcon={<ArrowBackIcon />}
            sx={{ color: '#1a1a1a', fontWeight: 700, fontSize: '0.8rem' }}
          >
            Back to Website
          </Button>
        </Box>

        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 0,
            border: '1px solid #e0e0e0',
            borderTop: '4px solid #FFC107',
            bgcolor: '#fff',
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
            <Box
              component="img"
              src="/assets/logo/logo.svg"
              alt="S Four S Engineering Logo"
              sx={{ height: 52, width: 'auto', display: 'block' }}
            />
          </Box>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 900,
              fontSize: '1.6rem',
              textAlign: 'center',
              textTransform: 'uppercase',
              mb: 1,
            }}
          >
            Admin Login
          </Typography>
          <Typography
            sx={{
              color: '#666',
              fontSize: '0.9rem',
              textAlign: 'center',
              mb: 4,
            }}
          >
            Sign in to manage quotations, tax invoices, and generate PDFs.
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 0 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField
              fullWidth
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
            <TextField
              fullWidth
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="Toggle password visibility"
                        onClick={() => setShowPassword((prev) => !prev)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              startIcon={<LoginIcon />}
              sx={{
                mt: 1,
                py: 1.6,
                bgcolor: '#FFC107',
                color: '#000',
                fontWeight: 800,
                fontSize: '0.9rem',
                '&:hover': { bgcolor: '#FFB300' },
              }}
            >
              Sign In
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
