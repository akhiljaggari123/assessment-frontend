import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import './PatientList.css';
import { apiService } from '../../services/apiService';
import Button from '../common/Button/Button';

const PatientList = ({ onSelectPatient }) => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  // TODO: Implement the fetchPatients function
  // This function should:
  // 1. Call apiService.getPatients with appropriate parameters (page, limit, search)
  // 2. Update the patients state with the response data
  // 3. Update the pagination state
  // 4. Handle loading and error states
  const fetchPatients = async () => {
    setLoading(true);
    try {
      const data = await apiService.getPatients(currentPage, 10, searchTerm);
      setPatients(data.patients);
      setPagination(data.pagination);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch patients');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, [currentPage, searchTerm]);

  // TODO: Implement search functionality
  // Add a debounce or handle search input changes
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page on search
  };

  if (loading) {
    return (
      <div className="patient-list-container">
        <div className="loading">Loading patients...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="patient-list-container">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="patient-list-container">
      <div className="patient-list-header">
        <h2>Patients</h2>
        {/* TODO: Add search input field */}
        <input
          type="text"
          placeholder="Search patients..."
          className="search-input"
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>

      {/* TODO: Implement patient list display */}
      {/* Map through patients and display them */}
      {/* Each patient should be clickable and call onSelectPatient with patient.id */}
      <div className="patient-list">
        {patients.length === 0 ? (
          <div className="placeholder">
            <p>No patients found.</p>
          </div>
        ) : (
          patients.map((patient) => (
            <div
              key={patient.id}
              className="patient-card"
              onClick={() => onSelectPatient(patient.id)}
            >
              <div className="patient-card-header">
                <div>
                  <div className="patient-name">{patient.firstName} {patient.lastName}</div>
                  <div className="patient-id">ID: {patient.id}</div>
                </div>
              </div>

              <div className="patient-info">
                <div className="patient-info-item">
                  <strong>DOB:</strong> {new Date(patient.dateOfBirth).toLocaleDateString()}
                </div>
                <div className="patient-info-item">
                  <strong>Gender:</strong> {patient.gender}
                </div>
                <div className="patient-info-item">
                  <strong>Phone:</strong> {patient.phoneNumber}
                </div>
              </div>

              <div className="patient-wallet">
                {patient.walletAddress}
              </div>
            </div>
          ))
        )}
      </div>

      {/* TODO: Implement pagination controls */}
      {/* Show pagination buttons if pagination data is available */}
      {pagination && (
        <div className="pagination">
          <Button
            variant="outline"
            disabled={pagination.page <= 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
          >
            Previous
          </Button>
          <span className="pagination-info">
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <Button
            variant="outline"
            disabled={pagination.page >= pagination.totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
};

PatientList.propTypes = {
  onSelectPatient: PropTypes.func.isRequired,
};

export default PatientList;


