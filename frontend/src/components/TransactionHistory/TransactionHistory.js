import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import './TransactionHistory.css';
import { apiService } from '../../services/apiService';

const TransactionHistory = ({ account }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // TODO: Implement fetchTransactions function
  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      try {
        const data = await apiService.getTransactions(account, 20);
        setTransactions(data.transactions || []);
      } catch (err) {
        setError(err.message || 'Failed to fetch transactions');
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [account]);

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 8)}...${address.slice(-6)}`;
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  if (loading) {
    return (
      <div className="transaction-history-container">
        <div className="loading">Loading transactions...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="transaction-history-container">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="transaction-history-container">
      <div className="transaction-header">
        <h2>Transaction History</h2>
        {account && (
          <div className="wallet-filter">
            Filtering for: {formatAddress(account)}
          </div>
        )}
      </div>

      {/* TODO: Display transactions list */}
      {/* Show: type, from, to, amount, currency, status, timestamp, blockchainTxHash */}
      <div className="transactions-list">
        {transactions.length === 0 ? (
          <div className="placeholder">No transactions found.</div>
        ) : (
          transactions.map((tx) => (
            <div key={tx.id} className="transaction-card">
              <div className="transaction-header-info">
                <span className={`transaction-type ${tx.type.toLowerCase().replace(' ', '_')}`}>
                  {tx.type}
                </span>
                <span className={`transaction-status ${tx.status}`}>
                  {tx.status}
                </span>
              </div>

              <div className="transaction-details">
                <div className="transaction-detail-item">
                  <span className="transaction-detail-label">From</span>
                  <span className="transaction-detail-value address">{formatAddress(tx.from)}</span>
                </div>
                <div className="transaction-detail-item">
                  <span className="transaction-detail-label">To</span>
                  <span className="transaction-detail-value address">{formatAddress(tx.to)}</span>
                </div>
                <div className="transaction-detail-item">
                  <span className="transaction-detail-label">Amount</span>
                  <span className="transaction-amount">{tx.amount} {tx.currency}</span>
                </div>
                <div className="transaction-detail-item">
                  <span className="transaction-detail-label">Date</span>
                  <span className="transaction-timestamp">{formatDate(tx.timestamp)}</span>
                </div>
              </div>

              {tx.blockchainTxHash && (
                <div className="transaction-detail-item">
                  <span className="transaction-detail-label">Tx Hash</span>
                  <span className="transaction-detail-value hash">{tx.blockchainTxHash}</span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

TransactionHistory.propTypes = {
  account: PropTypes.string,
};

export default TransactionHistory;


