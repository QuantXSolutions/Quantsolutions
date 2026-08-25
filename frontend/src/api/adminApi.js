import axiosClient from './axiosClient.js';

export const getAllDepositsRequest = () => axiosClient.get('/admin/deposits');

export const getAllWithdrawalsRequest = () => axiosClient.get('/admin/withdrawals');

export const updateDepositStatusRequest = (id, status) =>
  axiosClient.put(`/admin/deposits/${id}/status`, { status });

export const updateWithdrawalStatusRequest = (id, status) =>
  axiosClient.put(`/admin/withdrawals/${id}/status`, { status });

export const getAllPlanSelectionsRequest = () => axiosClient.get('/admin/plan-selections');

export const approvePlanSelectionRequest = (id) =>
  axiosClient.put(`/admin/plan-selections/${id}/approve`);

export const rejectPlanSelectionRequest = (id) =>
  axiosClient.put(`/admin/plan-selections/${id}/reject`);

export const updatePlanSelectionValueRequest = (id, currentValue, notes) =>
  axiosClient.put(`/admin/plan-selections/${id}/value`, { currentValue, notes });

export const getAllPlanPerformanceRequest = () => axiosClient.get('/admin/plan-performance');

export const applyPlanPerformanceRequest = (payload) =>
  axiosClient.post('/admin/plan-performance', payload);

export const getAllUsersRequest = () => axiosClient.get('/admin/users');

export const updateUserBriefingRequest = (userId, text) =>
  axiosClient.put(`/admin/users/${userId}/briefing`, { text });

export const getClientAllocationRequest = (userId) =>
  axiosClient.get(`/admin/users/${userId}/allocation`);

export const updateClientAllocationRequest = (userId, allocations) =>
  axiosClient.put(`/admin/users/${userId}/allocation`, { allocations });

export const clearClientAllocationRequest = (userId) =>
  axiosClient.delete(`/admin/users/${userId}/allocation`);

export const getAdminTokenizedAssetsRequest = () => axiosClient.get('/admin/tokenized-assets');

export const createTokenizedAssetRequest = (formData) =>
  axiosClient.post('/admin/tokenized-assets', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

export const updateTokenizedAssetRequest = (id, formData) =>
  axiosClient.put(`/admin/tokenized-assets/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

export const deleteTokenizedAssetRequest = (id) =>
  axiosClient.delete(`/admin/tokenized-assets/${id}`);

export const getAdminTokenizedPurchasesRequest = () =>
  axiosClient.get('/admin/tokenized-asset-purchases');

export const approveTokenizedPurchaseRequest = (id) =>
  axiosClient.put(`/admin/tokenized-asset-purchases/${id}/approve`);

export const rejectTokenizedPurchaseRequest = (id) =>
  axiosClient.put(`/admin/tokenized-asset-purchases/${id}/reject`);

export const getAdminKycListRequest = () => axiosClient.get('/admin/kyc');

export const getAdminKycDetailRequest = (id) => axiosClient.get(`/admin/kyc/${id}`);

export const approveKycRequest = (id, notes) =>
  axiosClient.put(`/admin/kyc/${id}/approve`, { notes });

export const rejectKycRequest = (id, notes) =>
  axiosClient.put(`/admin/kyc/${id}/reject`, { notes });
