import axiosClient from './axiosClient.js';

export const getTransactionsRequest = (params = {}) =>
  axiosClient.get('/transactions', { params });

export const createDepositRequest = (payload) => axiosClient.post('/deposits', payload);

export const createWithdrawalRequest = (payload) => axiosClient.post('/withdrawals', payload);
