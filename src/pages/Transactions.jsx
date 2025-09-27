import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Box,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Alert,
  CircularProgress,
  Chip,
} from '@mui/material';
import Header from '../components/common/Header';
import useAuth from '../hooks/useAuth';
import { getTransactions } from '../services/api';

// Simple anomaly scoring
const calculateAnomalyScore = (transaction) => {
  let score = 0;
  if (transaction.amount > 1000) score += 0.5;
  if (['Luxury', 'Gadgets', 'Entertainment'].includes(transaction.category)) score += 0.3;

  const day = new Date(transaction.date).getDay();
  if (day === 0 || day === 6) score += 0.2;

  return Math.min(score, 1);
};

const Transactions = () => {
  const { isAuthenticated, loading } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchTransactions = async () => {
      try {
        const data = await getTransactions();

        // Ensure array
        if (!Array.isArray(data)) {
          console.warn('getTransactions did not return an array:', data);
          setTransactions([]);
        } else {
          setTransactions(data);
        }
      } catch (err) {
        console.error(err);
        setError('Failed to fetch transactions. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTransactions();
  }, [isAuthenticated]);

  const getConfidenceColor = (score) => {
    if (score > 0.8) return 'error';
    if (score > 0.6) return 'warning';
    return 'default';
  };

  if (loading || isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <>
        <Header />
        <Container maxWidth="lg" sx={{ mt: 4 }}>
          <Alert severity="error">{error}</Alert>
        </Container>
      </>
    );
  }

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Header />
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Transactions
        </Typography>

        <TableContainer component={Paper} sx={{ mt: 3 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Description</TableCell>
                <TableCell align="right">Amount</TableCell>
                <TableCell align="right">Category</TableCell>
                <TableCell align="center">Anomaly Score</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {transactions.map((transaction) => {
                const score = calculateAnomalyScore(transaction);
                return (
                  <TableRow key={transaction._id}>
                    <TableCell>{new Date(transaction.date).toLocaleDateString()}</TableCell>
                    <TableCell>{transaction.description}</TableCell>
                    <TableCell align="right">₹{transaction.amount.toFixed(2)}</TableCell>
                    <TableCell align="right">{transaction.category}</TableCell>
                    <TableCell align="center">
                      <Chip
                        label={`${(score * 100).toFixed(0)}%`}
                        color={getConfidenceColor(score)}
                        size="small"
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </Box>
  );
};

export default Transactions;
