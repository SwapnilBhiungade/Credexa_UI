import apiClient from './apiClient';

const apiService = {
  checkPinCreated() {
    return apiClient.get('/account/pin/check');
  },

  createPin(pin, password) {
    return apiClient.post('/account/pin/create', { pin, password });
  },

  updatePin(oldPin, newPin, password) {
    return apiClient.post('/account/pin/update', { oldPin, newPin, password });
  },

  withdraw(amount, pin) {
    return apiClient.post('/account/withdraw', { amount, pin });
  },

  deposit(amount, pin) {
    return apiClient.post('/account/deposit', { amount, pin });
  },

  fundTransfer(amount, pin, targetAccountNumber) {
    return apiClient.post('/account/fund-transfer', { amount, pin, targetAccountNumber });
  },

  getTransactions() {
    return apiClient.get('/account/transactions');
  },

  getAccountDetails() {
    return apiClient.get('/dashboard/account');
  }
};

export default apiService;
