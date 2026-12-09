'use client';
import React, { useState, useEffect, useMemo, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AppBar,
  Toolbar,
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Grid,
  TextField,
  Chip,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Tooltip,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  Tabs,
  Tab,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import LogoutIcon from '@mui/icons-material/Logout';
import HomeIcon from '@mui/icons-material/Home';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { getAuthSession, logoutLocal } from '@/lib/auth';
import {
  QuoteRecord,
  QuoteDocType,
  calculateQuoteTotals,
  deleteQuote,
  duplicateQuote,
  formatCurrency,
  getNextBillNo,
  getQuotes,
  restoreSampleQuotes,
  saveQuote,
} from '@/lib/quotes';
import { downloadQuotePdf } from '@/lib/generateQuotePdf';
import QuoteFormDialog from '@/components/QuoteFormDialog';
import PdfPreviewDialog from '@/components/PdfPreviewDialog';

const emptySubscribe = () => () => { };

export default function QuotesPage() {
  const router = useRouter();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const session = mounted ? getAuthSession() : null;
  const [quotesOverride, setQuotesOverride] = useState<QuoteRecord[] | null>(null);
  const quotes = useMemo(
    () => quotesOverride ?? (mounted && session ? getQuotes() : []),
    [quotesOverride, mounted, session]
  );

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'ALL' | QuoteDocType>('ALL');
  const [formOpen, setFormOpen] = useState(false);
  const [editingQuote, setEditingQuote] = useState<QuoteRecord | null>(null);
  const [previewQuote, setPreviewQuote] = useState<QuoteRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<QuoteRecord | null>(null);
  const [toast, setToast] = useState<string>('');

  useEffect(() => {
    if (mounted && !session) {
      router.replace('/login');
    }
  }, [mounted, session, router]);

  const filteredQuotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return quotes.filter((item) => {
      if (typeFilter !== 'ALL' && item.docType !== typeFilter) return false;
      if (!q) return true;
      return (
        item.billNo.toLowerCase().includes(q) ||
        item.customerName.toLowerCase().includes(q) ||
        item.customerGstin.toLowerCase().includes(q) ||
        item.items.some((line) => line.itemName.toLowerCase().includes(q))
      );
    });
  }, [quotes, search, typeFilter]);

  const summary = useMemo(() => {
    let totalAmount = 0;
    let invoiceCount = 0;
    let quotationCount = 0;
    quotes.forEach((item) => {
      totalAmount += calculateQuoteTotals(item).grandTotal;
      if (item.docType === 'Tax Invoice') invoiceCount += 1;
      else quotationCount += 1;
    });
    return {
      totalCount: quotes.length,
      invoiceCount,
      quotationCount,
      totalAmount,
    };
  }, [quotes]);

  const handleLogout = () => {
    logoutLocal();
    router.push('/login');
  };

  const handleOpenNew = () => {
    setEditingQuote(null);
    setFormOpen(true);
  };

  const handleEdit = (quote: QuoteRecord) => {
    setEditingQuote(quote);
    setFormOpen(true);
  };

  const handleSave = async (quote: QuoteRecord, downloadAfterSave: boolean) => {
    const nextList = saveQuote(quote);
    setQuotesOverride(nextList);
    setFormOpen(false);
    setEditingQuote(null);
    setToast(`${quote.docType} #${quote.billNo} saved locally.`);
    if (downloadAfterSave) {
      await downloadQuotePdf(quote);
    }
  };

  const handleDuplicate = (quote: QuoteRecord) => {
    const nextList = duplicateQuote(quote);
    setQuotesOverride(nextList);
    setToast(`Duplicated as #${nextList[0]?.billNo}.`);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const nextList = deleteQuote(deleteTarget.id);
    setQuotesOverride(nextList);
    setToast(`Deleted ${deleteTarget.docType} #${deleteTarget.billNo}.`);
    setDeleteTarget(null);
  };

  const handleLoadSamples = () => {
    const nextList = restoreSampleQuotes();
    setQuotesOverride(nextList);
    setToast('Sample invoice & quotation loaded.');
  };

  if (!mounted || !session) {
    return null;
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f6f8', pb: 8 }}>
      {/* Top Admin Bar */}
      <AppBar position="sticky" elevation={1} sx={{ bgcolor: '#fff', borderBottom: '1px solid #e0e0e0' }}>
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', py: 0.5, gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box component={Link} href="/" sx={{ display: 'flex', alignItems: 'center' }}>
                <Box
                  component="img"
                  src="/assets/logo/logo.svg"
                  alt="S4S Engineering Logo"
                  sx={{ height: { xs: 36, md: 42 }, width: 'auto', display: 'block' }}
                />
              </Box>
              <Chip
                label="Quote & Invoice Portal"
                size="small"
                sx={{
                  display: { xs: 'none', sm: 'inline-flex' },
                  bgcolor: '#0A4B8F',
                  color: '#fff',
                  fontWeight: 700,
                  borderRadius: 0,
                }}
              />
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography
                sx={{
                  display: { xs: 'none', md: 'block' },
                  color: '#555',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  mr: 1,
                }}
              >
                {session.email}
              </Typography>
              <Button
                component={Link}
                href="/"
                size="small"
                startIcon={<HomeIcon />}
                sx={{ color: '#1a1a1a', fontWeight: 700 }}
              >
                Website
              </Button>
              <Button
                size="small"
                variant="outlined"
                startIcon={<LogoutIcon />}
                onClick={handleLogout}
                sx={{ borderColor: '#d32f2f', color: '#d32f2f', fontWeight: 700 }}
              >
                Logout
              </Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Container maxWidth="xl" sx={{ pt: 4 }}>
        {/* Page Header */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            gap: 2,
            mb: 4,
          }}
        >
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 900, textTransform: 'uppercase', color: '#1a1a1a' }}>
              Quotes &amp; Tax Invoices
            </Typography>
            <Typography sx={{ color: '#666', fontSize: '0.9rem', mt: 0.5 }}>
              Create, edit, duplicate, and export S4S Engineering PDF bills.
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
            <Button
              variant="outlined"
              size="large"
              startIcon={<RestartAltIcon />}
              onClick={handleLoadSamples}
              sx={{
                borderColor: '#0A4B8F',
                color: '#0A4B8F',
                fontWeight: 700,
                px: 2.5,
                py: 1.3,
              }}
            >
              Load Sample Data
            </Button>
            <Button
              variant="contained"
              size="large"
              startIcon={<AddIcon />}
              onClick={handleOpenNew}
              sx={{
                bgcolor: '#FFC107',
                color: '#000',
                fontWeight: 800,
                px: 3,
                py: 1.3,
                '&:hover': { bgcolor: '#FFB300' },
              }}
            >
              New Quote / Invoice
            </Button>
          </Box>
        </Box>

        {/* KPI Summary Cards */}
        <Grid container spacing={2.5} sx={{ mb: 4 }}>
          {[
            { label: 'Total Records', value: String(summary.totalCount), accent: '#0A4B8F' },
            { label: 'Tax Invoices', value: String(summary.invoiceCount), accent: '#1a1a1a' },
            { label: 'Quotations', value: String(summary.quotationCount), accent: '#ed6c02' },
            { label: 'Total Value', value: `₹ ${formatCurrency(summary.totalAmount)}`, accent: '#FFC107' },
          ].map((stat) => (
            <Grid key={stat.label} size={{ xs: 6, md: 3 }}>
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  borderRadius: 0,
                  border: '1px solid #e0e0e0',
                  borderLeft: `4px solid ${stat.accent}`,
                  bgcolor: '#fff',
                }}
              >
                <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {stat.label}
                </Typography>
                <Typography sx={{ fontSize: { xs: '1.3rem', md: '1.6rem' }, fontWeight: 900, color: '#1a1a1a', mt: 0.5 }}>
                  {stat.value}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Filter & Search Bar */}
        <Paper
          elevation={0}
          sx={{
            p: 2,
            mb: 3,
            borderRadius: 0,
            border: '1px solid #e0e0e0',
            bgcolor: '#fff',
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'stretch', md: 'center' },
            gap: 2,
          }}
        >
          <Tabs
            value={typeFilter}
            onChange={(_, val) => setTypeFilter(val)}
            sx={{
              '& .MuiTab-root': { fontWeight: 700, fontSize: '0.82rem' },
              '& .MuiTabs-indicator': { bgcolor: '#0A4B8F' },
            }}
          >
            <Tab label={`All (${quotes.length})`} value="ALL" />
            <Tab label={`Tax Invoices (${summary.invoiceCount})`} value="Tax Invoice" />
            <Tab label={`Quotations (${summary.quotationCount})`} value="Quotation" />
          </Tabs>

          <TextField
            size="small"
            placeholder="Search by Bill No, Customer, GSTIN, or Item..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ minWidth: { xs: '100%', md: 340 } }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Paper>

        {/* Quotes Table */}
        <Paper elevation={0} sx={{ borderRadius: 0, border: '1px solid #e0e0e0', bgcolor: '#fff', overflowX: 'auto' }}>
          <Table sx={{ minWidth: 860 }}>
            <TableHead sx={{ bgcolor: '#0A4B8F' }}>
              <TableRow>
                {['Bill / Quote No', 'Type', 'Date', 'Customer Details', 'Items', 'Total Amount', 'Actions'].map(
                  (col) => (
                    <TableCell
                      key={col}
                      align={col === 'Actions' ? 'right' : 'left'}
                      sx={{ color: '#fff', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase' }}
                    >
                      {col}
                    </TableCell>
                  )
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredQuotes.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                    <Typography sx={{ color: '#666', fontWeight: 600, mb: 1.5 }}>
                      No quotes or invoices match your filter.
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                      <Button
                        variant="outlined"
                        startIcon={<RestartAltIcon />}
                        onClick={handleLoadSamples}
                        sx={{ borderColor: '#0A4B8F', color: '#0A4B8F', fontWeight: 700 }}
                      >
                        Load Sample Data
                      </Button>
                      <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={handleOpenNew}
                        sx={{ bgcolor: '#FFC107', color: '#000', fontWeight: 700 }}
                      >
                        Create First Quote
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : (
                filteredQuotes.map((item) => {
                  const totals = calculateQuoteTotals(item);
                  return (
                    <TableRow key={item.id} hover>
                      <TableCell sx={{ fontWeight: 800, color: '#0A4B8F' }}>
                        #{item.billNo}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={item.docType}
                          size="small"
                          sx={{
                            borderRadius: 0,
                            fontWeight: 700,
                            fontSize: '0.72rem',
                            bgcolor: item.docType === 'Tax Invoice' ? '#e3f2fd' : '#fff8e1',
                            color: item.docType === 'Tax Invoice' ? '#0A4B8F' : '#8d6e00',
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ fontSize: '0.85rem', whiteSpace: 'nowrap' }}>{item.date}</TableCell>
                      <TableCell>
                        <Typography sx={{ fontWeight: 700, fontSize: '0.9rem', color: '#1a1a1a' }}>
                          {item.customerName || '-'}
                        </Typography>
                        {item.customerGstin && (
                          <Typography sx={{ fontSize: '0.75rem', color: '#666' }}>
                            GSTIN: {item.customerGstin}
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell sx={{ fontSize: '0.85rem' }}>
                        {item.items.length} {item.items.length === 1 ? 'item' : 'items'}
                      </TableCell>
                      <TableCell sx={{ fontWeight: 800, fontSize: '0.95rem', whiteSpace: 'nowrap' }}>
                        ₹ {formatCurrency(totals.grandTotal)}
                      </TableCell>
                      <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                        <Tooltip title="Preview PDF">
                          <IconButton size="small" color="primary" onClick={() => setPreviewQuote(item)}>
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Download PDF">
                          <IconButton
                            size="small"
                            sx={{ color: '#0A4B8F' }}
                            onClick={() => downloadQuotePdf(item)}
                          >
                            <PictureAsPdfIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit">
                          <IconButton size="small" onClick={() => handleEdit(item)}>
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Duplicate">
                          <IconButton size="small" onClick={() => handleDuplicate(item)}>
                            <ContentCopyIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton size="small" color="error" onClick={() => setDeleteTarget(item)}>
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </Paper>
      </Container>

      <QuoteFormDialog
        open={formOpen}
        initialQuote={editingQuote}
        nextBillNo={getNextBillNo(quotes)}
        onClose={() => {
          setFormOpen(false);
          setEditingQuote(null);
        }}
        onSave={handleSave}
      />

      <PdfPreviewDialog
        open={Boolean(previewQuote)}
        quote={previewQuote}
        onClose={() => setPreviewQuote(null)}
      />

      <Dialog open={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)}>
        <DialogTitle sx={{ fontWeight: 800 }}>Delete {deleteTarget?.docType}?</DialogTitle>
        <DialogContent>
          <Typography sx={{ fontSize: '0.92rem', color: '#444' }}>
            Are you sure you want to delete{' '}
            <strong>
              {deleteTarget?.docType} #{deleteTarget?.billNo}
            </strong>{' '}
            for <strong>{deleteTarget?.customerName}</strong>? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button variant="contained" color="error" onClick={handleConfirmDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={3500}
        onClose={() => setToast('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setToast('')} severity="success" sx={{ borderRadius: 0 }}>
          {toast}
        </Alert>
      </Snackbar>
    </Box>
  );
}
