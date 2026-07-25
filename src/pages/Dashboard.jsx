import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import apiService from '../services/apiService';
import UserProfileCard from '../components/UserProfileCard';
import AccountDetailCard from '../components/AccountDetailCard';
import TransactionHistory from './TransactionHistory';
import PinCreationModal from '../components/PinCreationModal';

const Dashboard = () => {
  const navigate = useNavigate();
  const [showPinModal, setShowPinModal] = useState(false);

  useEffect(() => {
    // Check if user has created a PIN
    apiService.checkPinCreated()
      .then((res) => {
        if (res.data && res.data.hasPIN === false) {
          setShowPinModal(true);
        }
      })
      .catch((err) => {
        console.error('Error checking PIN status:', err);
      });
  }, []);

  const handlePinModalRedirect = () => {
    setShowPinModal(false);
    navigate('/account/pin');
  };

  return (
    <div className="w-full space-y-6">
      {/* Cards wrapper */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
        <UserProfileCard />
        <AccountDetailCard />
      </div>

      {/* Transaction History Section */}
      <div className="w-full">
        <TransactionHistory isDashboard={true} />
      </div>

      {/* PIN creation modal */}
      {showPinModal && <PinCreationModal onRedirect={handlePinModalRedirect} />}
    </div>
  );
};

export default Dashboard;
