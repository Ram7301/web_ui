'use client';
import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Grid,
  TextField,
  MenuItem,
  Typography,
  IconButton,
  Divider,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Paper,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SaveIcon from '@mui/icons-material/Save';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import {
  QuoteRecord,
  QuoteLineItem,
  QuoteDocType,
  calculateQuoteTotals,
  createEmptyQuote,
  createId,
  formatCurrency,
} from '@/lib/quotes';

interface QuoteFormDialogProps {
  open: boolean;
  initialQuote: QuoteRecord | null;
  nextBillNo: string;
  onClose: () => void;
  onSave: (quote: QuoteRecord, downloadAfterSave: boolean) => void;
}

function buildInitialForm(initialQuote: QuoteRecord | null, nextBillNo: string): QuoteRecord {
  if (initialQuote) {
    return {
      ...initialQuote,
      items: initialQuote.items.map((item) => ({ ...item })),
      terms: [...initialQuote.terms],
    };
  }
  return createEmptyQuote(nextBillNo);
}

function QuoteFormInner({
  initialQuote,
  nextBillNo,
  onClose,
  onSave,
}: Omit<QuoteFormDialogProps, 'open'>) {
  const [form, setForm] = useState<QuoteRecord>(() =>
    buildInitialForm(initialQuote, nextBillNo)
  );
  const [error, setError] = useState('');

  const totals = calculateQuoteTotals(form);

  const updateField = <K extends keyof QuoteRecord>(field: K, value: QuoteRecord[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const updateItem = (id: string, field: keyof QuoteLineItem, value: string | number) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const addItem = () => {
    setForm((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: createId(),
          itemName: '',
          hsnSac: '',
          quantity: 1,
          unit: 'Nos',
          pricePerUnit: 0,
          cgstRate: 9,
          sgstRate: 9,
        },
      ],
    }));
  };

  const removeItem = (id: string) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.length > 1 ? prev.items.filter((i) => i.id !== id) : prev.items,
    }));
  };

  const handleSubmit = (downloadAfterSave: boolean) => {
    if (!form.billNo.trim()) {
      setError('Please enter a Bill / Quote Number.');
      return;
    }
    if (!form.customerName.trim()) {
      setError('Please enter the Customer / Company Name.');
      return;
    }
    const validItems = form.items.filter((i) => i.itemName.trim().length > 0);
    if (validItems.length === 0) {
      setError('Please enter at least one line item.');
      return;
    }
    onSave({ ...form, items: validItems }, downloadAfterSave);
  };

  return (
    <>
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
        <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          {initialQuote ? `Edit ${form.docType} #${form.billNo}` : 'Create New Quote / Tax Invoice'}
        </Typography>
        <IconButton onClick={onClose} sx={{ color: '#fff' }} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ bgcolor: '#f8f9fb', p: { xs: 2, md: 3 } }}>
        {error && (
          <Paper
            elevation={0}
            sx={{ p: 1.5, mb: 2.5, bgcolor: '#ffebee', border: '1px solid #ef9a9a', color: '#c62828', borderRadius: 0 }}
          >
            <Typography sx={{ fontSize: '0.88rem', fontWeight: 600 }}>{error}</Typography>
          </Paper>
        )}

        {/* Document Header Details */}
        <Typography sx={{ fontWeight: 800, fontSize: '0.8rem', color: '#0A4B8F', textTransform: 'uppercase', letterSpacing: '0.08em', mb: 1.5 }}>
          Document Details
        </Typography>
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
            <TextField
              select
              fullWidth
              size="small"
              label="Document Type"
              value={form.docType}
              onChange={(e) => updateField('docType', e.target.value as QuoteDocType)}
            >
              <MenuItem value="Tax Invoice">Tax Invoice</MenuItem>
              <MenuItem value="Quotation">Quotation</MenuItem>
            </TextField>
          </Grid>
          <Grid size={{ xs: 6, sm: 3, md: 2 }}>
            <TextField
              fullWidth
              size="small"
              label={form.docType === 'Quotation' ? 'Quote No' : 'Bill No'}
              value={form.billNo}
              onChange={(e) => updateField('billNo', e.target.value)}
              required
            />
          </Grid>
          <Grid size={{ xs: 6, sm: 3, md: 2.5 }}>
            <TextField
              fullWidth
              size="small"
              label="Date"
              value={form.date}
              onChange={(e) => updateField('date', e.target.value)}
              placeholder="DD.MM.YYYY"
            />
          </Grid>
          <Grid size={{ xs: 6, sm: 4, md: 2 }}>
            <TextField
              fullWidth
              size="small"
              label="Time"
              value={form.time}
              onChange={(e) => updateField('time', e.target.value)}
              placeholder="e.g. 10:30 AM"
            />
          </Grid>
          <Grid size={{ xs: 6, sm: 8, md: 3 }}>
            <TextField
              fullWidth
              size="small"
              label="Copy Label"
              value={form.copyLabel}
              onChange={(e) => updateField('copyLabel', e.target.value)}
            />
          </Grid>
        </Grid>

        {/* Customer & Transportation */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={0} sx={{ p: 2.5, border: '1px solid #e0e0e0', borderRadius: 0, height: '100%' }}>
              <Typography sx={{ fontWeight: 800, fontSize: '0.8rem', color: '#0A4B8F', textTransform: 'uppercase', letterSpacing: '0.08em', mb: 2 }}>
                Customer (To) Details
              </Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Customer / Company Name"
                    value={form.customerName}
                    onChange={(e) => updateField('customerName', e.target.value)}
                    required
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    size="small"
                    multiline
                    rows={2}
                    label="Customer Address"
                    value={form.customerAddress}
                    onChange={(e) => updateField('customerAddress', e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Customer Mobile"
                    value={form.customerMobile}
                    onChange={(e) => updateField('customerMobile', e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Customer GSTIN"
                    value={form.customerGstin}
                    onChange={(e) => updateField('customerGstin', e.target.value)}
                  />
                </Grid>
              </Grid>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={0} sx={{ p: 2.5, border: '1px solid #e0e0e0', borderRadius: 0, height: '100%' }}>
              <Typography sx={{ fontWeight: 800, fontSize: '0.8rem', color: '#0A4B8F', textTransform: 'uppercase', letterSpacing: '0.08em', mb: 2 }}>
                Transportation Details
              </Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Transport Name"
                    value={form.transportName}
                    onChange={(e) => updateField('transportName', e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Vehicle Number"
                    value={form.vehicleNumber}
                    onChange={(e) => updateField('vehicleNumber', e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Delivery Date"
                    value={form.deliveryDate}
                    onChange={(e) => updateField('deliveryDate', e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Delivery Location"
                    value={form.deliveryLocation}
                    onChange={(e) => updateField('deliveryLocation', e.target.value)}
                  />
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>

        {/* Line Items Table */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
          <Typography sx={{ fontWeight: 800, fontSize: '0.8rem', color: '#0A4B8F', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Items &amp; Tax Breakdown
          </Typography>
          <Button
            size="small"
            variant="contained"
            startIcon={<AddIcon />}
            onClick={addItem}
            sx={{ bgcolor: '#0A4B8F', color: '#fff', fontWeight: 700, '&:hover': { bgcolor: '#083a6f' } }}
          >
            Add Item
          </Button>
        </Box>

        <Paper elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 0, overflowX: 'auto', mb: 3 }}>
          <Table
            size="small"
            sx={{
              minWidth: 1140,
              '& .MuiTableCell-root': { px: 1, py: 1 },
            }}
          >
            <TableHead sx={{ bgcolor: '#0A4B8F' }}>
              <TableRow>
                {['#', 'Item Name', 'HSN / SAC', 'Qty', 'Unit', 'Price / Unit', 'CGST %', 'SGST %', 'Taxable', 'Amount', ''].map(
                  (head) => (
                    <TableCell key={head} sx={{ color: '#fff', fontWeight: 700, fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                      {head}
                    </TableCell>
                  )
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {totals.items.map((item, idx) => (
                <TableRow key={item.id}>
                  <TableCell sx={{ width: 38, fontWeight: 700, textAlign: 'center' }}>{idx + 1}</TableCell>
                  <TableCell sx={{ minWidth: 240 }}>
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="Item or service description"
                      value={item.itemName}
                      onChange={(e) => updateItem(item.id, 'itemName', e.target.value)}
                    />
                  </TableCell>
                  <TableCell sx={{ minWidth: 130 }}>
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="85365090"
                      value={item.hsnSac}
                      onChange={(e) => updateItem(item.id, 'hsnSac', e.target.value)}
                    />
                  </TableCell>
                  <TableCell sx={{ minWidth: 95 }}>
                    <TextField
                      fullWidth
                      size="small"
                      type="number"
                      slotProps={{ htmlInput: { min: 0, step: 'any' } }}
                      value={item.quantity}
                      onChange={(e) => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                    />
                  </TableCell>
                  <TableCell sx={{ minWidth: 105 }}>
                    <TextField
                      fullWidth
                      size="small"
                      value={item.unit}
                      onChange={(e) => updateItem(item.id, 'unit', e.target.value)}
                    />
                  </TableCell>
                  <TableCell sx={{ minWidth: 135 }}>
                    <TextField
                      fullWidth
                      size="small"
                      type="number"
                      slotProps={{ htmlInput: { min: 0, step: 'any' } }}
                      value={item.pricePerUnit}
                      onChange={(e) => updateItem(item.id, 'pricePerUnit', parseFloat(e.target.value) || 0)}
                    />
                  </TableCell>
                  <TableCell sx={{ minWidth: 92 }}>
                    <TextField
                      fullWidth
                      size="small"
                      type="number"
                      slotProps={{ htmlInput: { min: 0, max: 50, step: 'any' } }}
                      value={item.cgstRate}
                      onChange={(e) => updateItem(item.id, 'cgstRate', parseFloat(e.target.value) || 0)}
                    />
                  </TableCell>
                  <TableCell sx={{ minWidth: 92 }}>
                    <TextField
                      fullWidth
                      size="small"
                      type="number"
                      slotProps={{ htmlInput: { min: 0, max: 50, step: 'any' } }}
                      value={item.sgstRate}
                      onChange={(e) => updateItem(item.id, 'sgstRate', parseFloat(e.target.value) || 0)}
                    />
                  </TableCell>
                  <TableCell sx={{ minWidth: 115, fontWeight: 600, whiteSpace: 'nowrap' }}>
                    ₹ {formatCurrency(item.taxableAmount)}
                  </TableCell>
                  <TableCell sx={{ minWidth: 120, fontWeight: 700, whiteSpace: 'nowrap', color: '#0A4B8F' }}>
                    ₹ {formatCurrency(item.amount)}
                  </TableCell>
                  <TableCell sx={{ width: 46, textAlign: 'center' }}>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => removeItem(item.id)}
                      disabled={form.items.length === 1}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>

        {/* Payment & Summary */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={0} sx={{ p: 2.5, border: '1px solid #e0e0e0', borderRadius: 0 }}>
              <Typography sx={{ fontWeight: 800, fontSize: '0.8rem', color: '#0A4B8F', textTransform: 'uppercase', letterSpacing: '0.08em', mb: 2 }}>
                Payment &amp; Balances
              </Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    label="Advance (₹)"
                    slotProps={{ htmlInput: { min: 0, step: 'any' } }}
                    value={form.advance}
                    onChange={(e) => updateField('advance', parseFloat(e.target.value) || 0)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    label="Previous Balance (₹)"
                    slotProps={{ htmlInput: { min: 0, step: 'any' } }}
                    value={form.previousBalance}
                    onChange={(e) => updateField('previousBalance', parseFloat(e.target.value) || 0)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Payment Mode"
                    value={form.paymentMode}
                    onChange={(e) => updateField('paymentMode', e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <Box sx={{ bgcolor: '#eef4fb', p: 1.5, borderLeft: '4px solid #0A4B8F' }}>
                    <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#0A4B8F', textTransform: 'uppercase' }}>
                      Amount in Words
                    </Typography>
                    <Typography sx={{ fontSize: '0.88rem', fontWeight: 700, color: '#1a1a1a', mt: 0.3 }}>
                      {totals.amountInWords}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={0} sx={{ p: 2.5, border: '1px solid #e0e0e0', borderRadius: 0 }}>
              <Typography sx={{ fontWeight: 800, fontSize: '0.8rem', color: '#0A4B8F', textTransform: 'uppercase', letterSpacing: '0.08em', mb: 1.5 }}>
                Totals Summary
              </Typography>
              {[
                ['Taxable Amount', `₹ ${formatCurrency(totals.totalTaxable)}`, false],
                ['Total CGST', `₹ ${formatCurrency(totals.totalCgst)}`, false],
                ['Total SGST', `₹ ${formatCurrency(totals.totalSgst)}`, false],
                ['Grand Total', `₹ ${formatCurrency(totals.grandTotal)}`, true],
                ['Balance (after Advance)', `₹ ${formatCurrency(totals.balance)}`, false],
                ['Current Balance', `₹ ${formatCurrency(totals.currentBalance)}`, true],
              ].map(([label, val, bold]) => (
                <Box
                  key={String(label)}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    py: 0.6,
                    borderBottom: '1px dashed #e5e5e5',
                  }}
                >
                  <Typography sx={{ fontSize: '0.85rem', fontWeight: bold ? 800 : 500, color: '#333' }}>
                    {label}
                  </Typography>
                  <Typography sx={{ fontSize: '0.9rem', fontWeight: bold ? 900 : 600, color: bold ? '#0A4B8F' : '#1a1a1a' }}>
                    {val}
                  </Typography>
                </Box>
              ))}
            </Paper>
          </Grid>
        </Grid>

        {/* Company, Bank & Terms Accordion */}
        <Accordion elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: '0 !important' }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography sx={{ fontWeight: 700, fontSize: '0.85rem', color: '#0A4B8F', textTransform: 'uppercase' }}>
              Company Header, Bank Details &amp; Terms (Pre-filled)
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <TextField fullWidth size="small" label="Company Name" value={form.companyName} onChange={(e) => updateField('companyName', e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <TextField fullWidth size="small" label="Company GSTIN" value={form.companyGstin} onChange={(e) => updateField('companyGstin', e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <TextField fullWidth size="small" label="Company Phone" value={form.companyPhone} onChange={(e) => updateField('companyPhone', e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth size="small" label="Company Email" value={form.companyEmail} onChange={(e) => updateField('companyEmail', e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth size="small" label="Company Address" value={form.companyAddress} onChange={(e) => updateField('companyAddress', e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Divider sx={{ my: 1 }} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth size="small" label="Bank Name" value={form.bankName} onChange={(e) => updateField('bankName', e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth size="small" label="Account Number" value={form.accountNo} onChange={(e) => updateField('accountNo', e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth size="small" label="Account Holder Name" value={form.accountHolderName} onChange={(e) => updateField('accountHolderName', e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth size="small" label="IFSC Code" value={form.ifscCode} onChange={(e) => updateField('ifscCode', e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth size="small" label="Branch" value={form.branch} onChange={(e) => updateField('branch', e.target.value)} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  size="small"
                  multiline
                  rows={4}
                  label="Terms and Conditions (one per line)"
                  value={form.terms.join('\n')}
                  onChange={(e) =>
                    updateField(
                      'terms',
                      e.target.value
                        .split('\n')
                        .map((line) => line.trim())
                        .filter(Boolean)
                    )
                  }
                />
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2, bgcolor: '#fff', gap: 1 }}>
        <Button onClick={onClose} sx={{ color: '#555' }}>
          Cancel
        </Button>
        <Button
          variant="outlined"
          startIcon={<SaveIcon />}
          onClick={() => handleSubmit(false)}
          sx={{ borderColor: '#0A4B8F', color: '#0A4B8F', fontWeight: 700 }}
        >
          Save Only
        </Button>
        <Button
          variant="contained"
          startIcon={<PictureAsPdfIcon />}
          onClick={() => handleSubmit(true)}
          sx={{ bgcolor: '#FFC107', color: '#000', fontWeight: 700, '&:hover': { bgcolor: '#FFB300' } }}
        >
          Save &amp; Download PDF
        </Button>
      </DialogActions>
    </>
  );
}

export default function QuoteFormDialog({
  open,
  initialQuote,
  nextBillNo,
  onClose,
  onSave,
}: QuoteFormDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth={false}
      slotProps={{
        paper: {
          sx: {
            width: '98vw',
            maxWidth: 'none',
            maxHeight: '95vh',
            m: { xs: 1, sm: 2 },
            borderRadius: 0,
          },
        },
      }}
    >
      {open ? (
        <QuoteFormInner
          key={initialQuote ? `${initialQuote.id}_${initialQuote.updatedAt}` : `new_${nextBillNo}`}
          initialQuote={initialQuote}
          nextBillNo={nextBillNo}
          onClose={onClose}
          onSave={onSave}
        />
      ) : null}
    </Dialog>
  );
}
