import axiosClient from './axiosClient.js';

export const getMyKycStatusRequest = () => axiosClient.get('/kyc/me');

export const submitKycRequest = (formData) =>
  axiosClient.post('/kyc', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
