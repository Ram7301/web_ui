'use client';
import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
  Button,
} from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

// Update this with your exact office coordinates (e.g. '11.0698,76.9560')
const OFFICE_LOCATION_QUERY =
  '43/4, Vadugan Thottam, Donbosco Puram, Vellakinaru, Coimbatore - 641 029';

const GOOGLE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  OFFICE_LOCATION_QUERY
)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

const GOOGLE_MAPS_LINK_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  OFFICE_LOCATION_QUERY
)}`;

/* Form imports & config (uncomment if re-enabling the enquiry form)
import { useState } from 'react';
import { TextField, MenuItem, Snackbar, Alert } from '@mui/material';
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
*/

export default function ContactSection() {
  /* Form state & handlers (uncomment if re-enabling the enquiry form)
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
  */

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
              { icon: <PhoneIcon />, label: 'Call Us', value: '+91 99448 24727' },
              { icon: <EmailIcon />, label: 'Email', value: 'info@cranelifting.in' },
              {
                icon: <LocationOnIcon />,
                label: 'Our Office',
                value: '43/4, Vadugan Thottam, Donbosco Puram, Vellakinaru, Coimbatore - 641 029.',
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

          {/* Google Map side (same dimensions as the previous form card) */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 0,
                border: '1px solid #e0e0e0',
                bgcolor: '#fff',
                height: '100%',
                minHeight: { xs: 420, md: 520 },
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
              }}
            >
              <Box
                component="iframe"
                title="Office Location Map"
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                sx={{
                  width: '100%',
                  flex: 1,
                  minHeight: { xs: 340, md: 440 },
                  border: 0,
                  display: 'block',
                }}
              />
              <Box
                sx={{
                  bgcolor: '#1a1a1a',
                  color: '#fff',
                  px: { xs: 2.5, md: 3 },
                  py: 2,
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  alignItems: { xs: 'flex-start', sm: 'center' },
                  justifyContent: 'space-between',
                  gap: 2,
                }}
              >
                <Box>
                  <Typography sx={{ fontWeight: 800, fontSize: '0.9rem', color: '#FFC107', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    S Four S Engineering — Office
                  </Typography>
                  <Typography sx={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.8rem', mt: 0.3 }}>
                    43/4, Vadugan Thottam, Donbosco Puram, Vellakinaru, Coimbatore - 641 029.
                  </Typography>
                </Box>
                <Button
                  component="a"
                  href={GOOGLE_MAPS_LINK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="contained"
                  size="small"
                  endIcon={<OpenInNewIcon sx={{ fontSize: '0.95rem' }} />}
                  sx={{
                    bgcolor: '#FFC107',
                    color: '#000',
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    px: 2,
                    py: 1,
                    flexShrink: 0,
                    '&:hover': { bgcolor: '#FFB300' },
                  }}
                >
                  Open in Maps
                </Button>
              </Box>
            </Paper>
          </Grid>

          {/* Form side (commented out — replaced with Google Map)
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
          */}
        </Grid>
      </Container>

      {/* Form submission snackbar (commented out)
      <Snackbar open={snack} autoHideDuration={4000} onClose={() => setSnack(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert onClose={() => setSnack(false)} severity="success" sx={{ borderRadius: 0 }}>
          Thank you! We&apos;ll get back to you within 24 hours.
        </Alert>
      </Snackbar>
      */}
    </Box>
  );
}
