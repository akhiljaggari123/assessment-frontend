import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import './PatientDetail.css';
import { apiService } from '../../services/apiService';
import Button from '../common/Button/Button';

const PatientDetail = ({ patientId, onBack }) => {
  const [patient, setPatient] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // TODO: Implement fetchPatientData function
  // This should fetch both patient details and their records
  useEffect(() => {
    const fetchPatientData = async () => {
      setLoading(true);
      try {
        const patientData = await apiService.getPatient(patientId);
        setPatient(patientData);
        const recordsData = await apiService.getPatientRecords(patientId);
        setRecords(recordsData.records);
      } catch (err) {
        setError(err.message || 'Failed to fetch patient details');
      } finally {
        setLoading(false);
      }
    };

    if (patientId) {
      fetchPatientData();
    }
  }, [patientId]);

  if (loading) {
    return (
      <div className="patient-detail-container">
        <div className="loading">Loading patient details...</div>
      </div>
    );
  }

  if (error || !patient) {
    return (
      <div className="patient-detail-container">
        <div className="error">Error loading patient: {error || 'Patient not found'}</div>
        <Button onClick={onBack} variant="primary">Back to List</Button>
      </div>
    );
  }

  return (
    <div className="patient-detail-container">
      <div className="patient-detail-header">
        <Button onClick={onBack} variant="primary">← Back to List</Button>
      </div>

      <div className="patient-detail-content">
        {/* TODO: Display patient information */}
        {/* Show: name, email, dateOfBirth, gender, phone, address, walletAddress */}
        <div className="patient-info-section">
          <h2>Patient Information</h2>
          <div className="patient-info-grid">
            <div className="info-item">
              <span className="info-label">Full Name</span>
              <span className="info-value">{patient.name}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Patient ID</span>
              <span className="info-value">{patient.patientId}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Date of Birth</span>
              <span className="info-value">{new Date(patient.dateOfBirth).toLocaleDateString()}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Gender</span>
              <span className="info-value">{patient.gender}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Phone</span>
              <span className="info-value">{patient.phone}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Email</span>
              <span className="info-value">{patient.email}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Address</span>
              <span className="info-value">{patient.address}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Wallet Address</span>
              <span className="info-value wallet">{patient.walletAddress}</span>
            </div>
          </div>
        </div>

        {/* TODO: Display patient records */}
        {/* Show list of medical records with: type, title, date, doctor, hospital, status */}
        <div className="patient-records-section">
          <h2>Medical Records ({records.length})</h2>
          <div className="records-list">
            {records.length === 0 ? (
              <div className="placeholder">No records found for this patient.</div>
            ) : (
              records.map((record) => (
                <div key={record.id} className="record-card">
                  <div className="record-header">
                    <div className="record-title">{record.title}</div>
                    <span className={`record-type ${record.type.toLowerCase().split(' ')[0]}`}>
                      {record.type}
                    </span>
                  </div>

                  <div className="record-description">
                    {record.description}
                  </div>

                  <div className="record-meta">
                    <div className="record-meta-item">
                      <strong>Date:</strong> {new Date(record.date).toLocaleDateString()}
                    </div>
                    <div className="record-meta-item">
                      <strong>Doctor:</strong> {record.doctor}
                    </div>
                    <div className="record-meta-item">
                      <strong>Hospital:</strong> {record.hospital}
                    </div>
                    <div className="record-status verified">
                      {record.status}
                    </div>
                  </div>

                  {record.blockchainHash && (
                    <div className="patient-wallet" style={{ marginTop: '1rem' }}>
                      <strong>Blockchain Hash:</strong> {record.blockchainHash}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

PatientDetail.propTypes = {
  patientId: PropTypes.string.isRequired,
  onBack: PropTypes.func.isRequired,
};

export default PatientDetail;


