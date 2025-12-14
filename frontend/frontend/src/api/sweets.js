import request from './api';

export const listSweets = () => request('/sweets');

export const searchSweets = (params) =>
  request(`/sweets/search?${new URLSearchParams(params)}`);

export const createSweet = (data) =>
  request('/sweets', { method: 'POST', body: JSON.stringify(data) });

export const updateSweet = (id, data) =>
  request(`/sweets/${id}`, { method: 'PUT', body: JSON.stringify(data) });

export const deleteSweet = (id) =>
  request(`/sweets/${id}`, { method: 'DELETE' });

export const purchaseSweet = (id, quantity) =>
  request(`/sweets/${id}/purchase`, {
    method: 'POST',
    body: JSON.stringify({ quantity }),
  });

export const restockSweet = (id, quantity) =>
  request(`/sweets/${id}/restock`, {
    method: 'POST',
    body: JSON.stringify({ quantity }),
  });
