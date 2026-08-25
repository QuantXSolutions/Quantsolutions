import axiosClient from './axiosClient.js';

export const registerRequest = (payload) => axiosClient.post('/auth/register', payload);

export const verifyEmailRequest = (payload) => axiosClient.post('/auth/verify-email', payload);

export const resendOtpRequest = (payload) => axiosClient.post('/auth/resend-otp', payload);

export const loginRequest = (payload) => axiosClient.post('/auth/login', payload);

export const changePasswordRequest = (payload) =>
  axiosClient.put('/users/me/password', payload);
