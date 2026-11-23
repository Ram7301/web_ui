'use client';
import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  MenuItem,
  Paper,
  Snackbar,
  Alert,
} from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const craneTypes = [
  'EOT Crane',
  'Overhead Crane',
  'Gantry Crane',
  'Jib Crane',
  'Wire Rope Hoist',
  'Custom Solution',
  'Maintenance / AMC',
  'Other',
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', craneType: '', message: '' });
  const [snack, setSnack] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSnack(true);
    setForm({ name: '', company: '', phone: '', email: '', craneType: '', message: '' });
  };

  const inputSx = {
    '& .MuiOutlinedInput-root': {
      borderRadius: 0,
      '& fieldset': { borderColor: '#e0e0e0' },
      '&:hover fieldset': { borderColor: '#FFC107' },
      '&.Mui-focused fieldset': { borderColor: '#FFC107' },
    },
    '& .MuiInputLabel-root.Mui-focused': { color: '#FFC107' },
  };

  return (
    <Box id="contact" sx={{ py: { xs: 8, md: 12 }, bgcolor: '#f5f5f5' }}>
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 6, md: 10 }}>
          {/* Info side */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Box sx={{ width: 36, height: 3, bgcolor: '#FFC107' }} />
              <Typography
                sx={{ color: '#FFC107', fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}
              >
                Get In Touch
              </Typography>
            </Box>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 900,
                fontSize: { xs: '2.2rem', md: '2.8rem' },
                lineHeight: 1.1,
                textTransform: 'uppercase',
                mb: 3,
              }}
            >
              LET&apos;S BUILD{' '}
              <Box component="span" sx={{ color: '#FFC107' }}>
                TOGETHER.
              </Box>
            </Typography>

            <Typography sx={{ color: '#666', fontSize: '0.95rem', lineHeight: 1.8, mb: 5 }}>
              Share your crane capacity, span, lift height, and site location with our team.
              We&apos;ll get back within 24 hours with a detailed proposal.
            </Typography>

            {/* Contact details */}
            {[
              { icon: <PhoneIcon />, label: 'Call Us', value: '+91 98182 18650' },
              { icon: <EmailIcon />, label: 'Email', value: 'info@cranelifting.in' },
              {
                icon: <LocationOnIcon />,
                label: 'Our Office',
                value: 'Industrial Area, Ghaziabad, Uttar Pradesh, India',
              },
            ].map((item, i) => (
              <Box key={i} sx={{ display: 'flex', gap: 2, mb: 3 }}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    bgcolor: '#FFC107',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    '& svg': { fontSize: '1.3rem', color: '#000' },
                  }}
                >
                  {item.icon}
                </Box>
                <Box>
                  <Typography sx={{ fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#888', mb: 0.3 }}>
                    {item.label}
                  </Typography>
                  <Typography sx={{ fontWeight: 600, fontSize: '0.95rem', color: '#1a1a1a' }}>
                    {item.value}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Grid>

          {/* Form side */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Paper
              elevation={0}
              component="form"
              onSubmit={handleSubmit}
              sx={{ p: { xs: 3, md: 5 }, borderRadius: 0, border: '1px solid #e0e0e0', bgcolor: '#fff' }}
            >
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 4, textTransform: 'uppercase', fontSize: '1.1rem', letterSpacing: '0.05em' }}>
                Request a Free Quote
              </Typography>
              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Your Name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    sx={inputSx}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Company Name"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    sx={inputSx}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    sx={inputSx}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    sx={inputSx}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    select
                    label="Crane Type Required"
                    name="craneType"
                    value={form.craneType}
                    onChange={handleChange}
                    sx={inputSx}
                  >
                    {craneTypes.map((type) => (
                      <MenuItem key={type} value={type}>{type}</MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Describe your requirement (capacity, span, height…)"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    sx={inputSx}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      bgcolor: '#FFC107',
                      color: '#000',
                      fontWeight: 700,
                      py: 1.8,
                      fontSize: '0.9rem',
                      letterSpacing: '0.08em',
                      '&:hover': { bgcolor: '#FFB300' },
                    }}
                  >
                    Submit Enquiry
                  </Button>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      <Snackbar open={snack} autoHideDuration={4000} onClose={() => setSnack(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert onClose={() => setSnack(false)} severity="success" sx={{ borderRadius: 0 }}>
          Thank you! We'll get back to you within 24 hours.
        </Alert>
      </Snackbar>
    </Box>
  );
}
