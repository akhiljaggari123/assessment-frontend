import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import './ConsentManagement.css';
import { apiService } from '../../services/apiService';
import { useWeb3 } from '../../hooks/useWeb3';
import Button from '../common/Button/Button';

const ConsentManagement = ({ account }) => {
  const { signMessage } = useWeb3();
  const [consents, setConsents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    patientId: '',
    purpose: '',
  });

  // TODO: Implement fetchConsents function
  useEffect(() => {
    const fetchConsents = async () => {
      setLoading(true);
      try {
        const status = filterStatus !== 'all' ? filterStatus : null;
        const data = await apiService.getConsents(null, status);
        setConsents(data.consents || []);
      } catch (err) {
        setError(err.message || 'Failed to fetch consents');
      } finally {
        setLoading(false);
      }
    };

    fetchConsents();
  }, [filterStatus]);

  // TODO: Implement createConsent function
  // This should:
  // 1. Sign a message using signMessage from useWeb3 hook
  // 2. Call apiService.createConsent with the consent data and signature
  // 3. Refresh the consents list
  const handleCreateConsent = async (e) => {
    e.preventDefault();
    if (!account) {
      alert('Please connect your wallet first');
      return;
    }

    try {
      const message = `I consent to: ${formData.purpose} for patient: ${formData.patientId}`;
      const signature = await signMessage(message);

      await apiService.createConsent({
        patientId: formData.patientId,
        purpose: formData.purpose,
        walletAddress: account,
        signature
      });

      // Refresh consents
      const status = filterStatus !== 'all' ? filterStatus : null;
      const data = await apiService.getConsents(null, status);
      setConsents(data.consents || []);

      // Reset form
      setFormData({ patientId: '', purpose: '' });
      setShowCreateForm(false);
    } catch (err) {
      alert('Failed to create consent: ' + err.message);
    }
  };

  // TODO: Implement updateConsentStatus function
  // This should update a consent's status (e.g., from pending to active)
  const handleUpdateStatus = async (consentId, newStatus) => {
    try {
      await apiService.updateConsent(consentId, { status: newStatus });

      // Refresh consents
      const status = filterStatus !== 'all' ? filterStatus : null;
      const data = await apiService.getConsents(null, status);
      setConsents(data.consents || []);
    } catch (err) {
      alert('Failed to update consent: ' + err.message);
    }
  };

  if (loading) {
    return (
      <div className="consent-management-container">
        <div className="loading">Loading consents...</div>
      </div>
    );
  }

  return (
    <div className="consent-management-container">
      <div className="consent-header">
        <h2>Consent Management</h2>
        <Button
          variant="primary"
          onClick={() => setShowCreateForm(!showCreateForm)}
          disabled={!account}
        >
          {showCreateForm ? 'Cancel' : 'Create New Consent'}
        </Button>
      </div>

      {!account && (
        <div className="warning">
          Please connect your MetaMask wallet to manage consents
        </div>
      )}

      {showCreateForm && account && (
        <div className="create-consent-form">
          <h3>Create New Consent</h3>
          <form onSubmit={handleCreateConsent}>
            <div className="form-group">
              <label>Patient ID</label>
              <input
                type="text"
                value={formData.patientId}
                onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                required
                placeholder="e.g., patient-001"
              />
            </div>
            <div className="form-group">
              <label>Purpose</label>
              <select
                value={formData.purpose}
                onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                required
              >
                <option value="">Select purpose...</option>
                <option value="Research Study Participation">Research Study Participation</option>
                <option value="Data Sharing with Research Institution">Data Sharing with Research Institution</option>
                <option value="Third-Party Analytics Access">Third-Party Analytics Access</option>
                <option value="Insurance Provider Access">Insurance Provider Access</option>
              </select>
            </div>
            <Button type="submit" variant="primary">
              Sign & Create Consent
            </Button>
          </form>
        </div>
      )}

      <div className="consent-filters">
        <Button
          variant={filterStatus === 'all' ? 'primary' : 'outline'}
          onClick={() => setFilterStatus('all')}
        >
          All
        </Button>
        <Button
          variant={filterStatus === 'active' ? 'primary' : 'outline'}
          onClick={() => setFilterStatus('active')}
        >
          Active
        </Button>
        <Button
          variant={filterStatus === 'pending' ? 'primary' : 'outline'}
          onClick={() => setFilterStatus('pending')}
        >
          Pending
        </Button>
      </div>

      {/* TODO: Display consents list */}
      <div className="consents-list">
        {consents.length === 0 ? (
          <div className="placeholder">No consents found.</div>
        ) : (
          consents.map((consent) => (
            <div key={consent.id} className="consent-card">
              <div className="consent-header-info">
                <div className="consent-purpose">{consent.purpose}</div>
                <span className={`consent-status ${consent.status}`}>
                  {consent.status}
                </span>
              </div>

              <div className="consent-details">
                <div className="consent-detail-item">
                  <strong>Patient ID:</strong> {consent.patientId}
                </div>
                <div className="consent-detail-item">
                  <strong>Created At:</strong> {new Date(consent.createdAt).toLocaleString()}
                </div>
                <div className="consent-detail-item">
                  <strong>Wallet:</strong>
                  <span className="consent-wallet">{consent.walletAddress}</span>
                </div>
                {consent.blockchainTxHash && (
                  <div className="consent-detail-item">
                    <strong>Tx Hash:</strong>
                    <span className="consent-tx-hash">{consent.blockchainTxHash}</span>
                  </div>
                )}
              </div>

              {consent.status === 'pending' && account && (
                <div className="consent-actions">
                  <Button
                    variant="primary"
                    onClick={() => handleUpdateStatus(consent.id, 'active')}
                  >
                    Activate Consent
                  </Button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

ConsentManagement.propTypes = {
  account: PropTypes.string,
};

export default ConsentManagement;


