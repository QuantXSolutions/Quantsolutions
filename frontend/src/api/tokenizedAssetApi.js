import axiosClient from './axiosClient.js';

export const getTokenizedAssetsRequest = () => axiosClient.get('/tokenized-assets');

export const getTokenizedAssetBySlugRequest = (slug) =>
  axiosClient.get(`/tokenized-assets/${slug}`);

export const createTokenizedPurchaseRequest = (payload) =>
  axiosClient.post('/tokenized-assets/purchases', payload);

export const getMyTokenizedPurchasesRequest = () =>
  axiosClient.get('/tokenized-assets/purchases/mine');
