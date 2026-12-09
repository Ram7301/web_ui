'use client';
import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  CircularProgress,
  Typography,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DownloadIcon from '@mui/icons-material/Download';
import { QuoteRecord } from '@/lib/quotes';
import { downloadQuotePdf, getQuotePdfBlobUrl } from '@/lib/generateQuotePdf';

interface PdfPreviewDialogProps {
  open: boolean;
  quote: QuoteRecord | null;
  onClose: () => void;
}

function PdfPreviewFrame({ quote }: { quote: QuoteRecord }) {
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    let generatedUrl: string | null = null;

    getQuotePdfBlobUrl(quote)
      .then((url) => {
        if (!active) {
          URL.revokeObjectURL(url);
          return;
        }
        generatedUrl = url;
        setBlobUrl(url);
      })
      .catch(() => {
        if (active) setFailed(true);
      });

    return () => {
      active = false;
      if (generatedUrl) {
        URL.revokeObjectURL(generatedUrl);
      }
    };
  }, [quote]);

  if (failed) {
    return (
      <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography sx={{ color: '#fff' }}>Unable to render PDF preview.</Typography>
      </Box>
    );
  }

  if (!blobUrl) {
    return (
      <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 2 }}>
        <CircularProgress sx={{ color: '#FFC107' }} />
        <Typography sx={{ color: '#fff', fontSize: '0.9rem' }}>Generating PDF...</Typography>
      </Box>
    );
  }

  return (
    <Box
      component="iframe"
      src={blobUrl}
      title="PDF Preview"
      sx={{ width: '100%', height: '100%', border: 0, display: 'block' }}
    />
  );
}

export default function PdfPreviewDialog({ open, quote, onClose }: PdfPreviewDialogProps) {
  const handleDownload = async () => {
    if (!quote) return;
    await downloadQuotePdf(quote);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          bgcolor: '#0A4B8F',
          color: '#fff',
          py: 1.5,
        }}
      >
        <Typography sx={{ fontWeight: 700, fontSize: '1rem' }}>
          {quote ? `${quote.docType} #${quote.billNo} — ${quote.customerName || 'Preview'}` : 'PDF Preview'}
        </Typography>
        <IconButton onClick={onClose} sx={{ color: '#fff' }} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ p: 0, height: '78vh', bgcolor: '#2b2b2b' }}>
        {open && quote ? <PdfPreviewFrame key={`${quote.id}_${quote.updatedAt}`} quote={quote} /> : null}
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 1.5, bgcolor: '#f5f5f5' }}>
        <Button onClick={onClose} sx={{ color: '#555' }}>
          Close
        </Button>
        <Button
          variant="contained"
          startIcon={<DownloadIcon />}
          onClick={handleDownload}
          disabled={!quote}
          sx={{ bgcolor: '#FFC107', color: '#000', fontWeight: 700, '&:hover': { bgcolor: '#FFB300' } }}
        >
          Download PDF
        </Button>
      </DialogActions>
    </Dialog>
  );
}
