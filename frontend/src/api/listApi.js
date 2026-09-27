import api from './axios';

// Create a new list inside a board
export const createList = async (listData) => {
  const response = await api.post('/lists', listData);
  return response.data;
};

// Update a list (name or position)
export const updateList = async (listId, listData) => {
  const response = await api.put(`/lists/${listId}`, listData);
  return response.data;
};

// Delete a list (also deletes its cards on the backend)
export const deleteList = async (listId) => {
  const response = await api.delete(`/lists/${listId}`);
  return response.data;
};