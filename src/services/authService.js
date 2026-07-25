import apiClient from './apiClient';
import { jwtDecode } from 'jwt-decode';
import { TOKEN_NAME } from '../config';

const authService = {
  registerUser(data) {
    return apiClient.post('/users/register', data);
  },

  getUserDetails() {
    return apiClient.get('/dashboard/user');
  },

  updateUserProfile(payload) {
    return apiClient.post('/users/update', payload);
  },

  generateOTP(identifier) {
    return apiClient.post('/users/generate-otp', { identifier });
  },

  verifyOTP(otpVerificationRequest) {
    return apiClient.post('/users/verify-otp', otpVerificationRequest);
  },

  login(identifier, password) {
    return apiClient.post('/users/login', { identifier, password });
  },

  isLoggedIn() {
    const token = localStorage.getItem(TOKEN_NAME);
    if (!token) return false;
    try {
      const decoded = jwtDecode(token);
      return decoded && decoded.exp && decoded.exp * 1000 > Date.now();
    } catch (e) {
      console.error('Error decoding JWT token:', e);
      return false;
    }
  },

  logOutUser() {
    return apiClient.get('/users/logout');
  },

  sendOtpForPasswordReset(identifier) {
    return apiClient.post('/auth/password-reset/send-otp', { identifier });
  },

  verifyOtpForPasswordReset(identifier, otp) {
    return apiClient.post('/auth/password-reset/verify-otp', { identifier, otp });
  },

  resetPassword(identifier, resetToken, newPassword) {
    return apiClient.post('/auth/password-reset', { identifier, resetToken, newPassword });
  }
};

export default authService;
