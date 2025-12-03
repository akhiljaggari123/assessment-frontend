import React from 'react';
import PropTypes from 'prop-types';
import './WalletConnection.css';
import Button from '../common/Button/Button';

const WalletConnection = ({ account, isConnected, onConnect, onDisconnect }) => {
  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="wallet-connection">
      {isConnected ? (
        <div className="wallet-info">
          <div className="wallet-address">
            <span className="wallet-icon">🔗</span>
            <span className="address-text">{formatAddress(account)}</span>
          </div>
          <Button onClick={onDisconnect} variant="outline" size="small">
            Disconnect
          </Button>
        </div>
      ) : (
        <Button onClick={onConnect} variant="primary">
          Connect MetaMask
        </Button>
      )}
    </div>
  );
};

WalletConnection.propTypes = {
  account: PropTypes.string,
  isConnected: PropTypes.bool.isRequired,
  onConnect: PropTypes.func.isRequired,
  onDisconnect: PropTypes.func.isRequired,
};

export default WalletConnection;


