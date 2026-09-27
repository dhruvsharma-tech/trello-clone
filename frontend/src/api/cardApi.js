import api from './axios';

// Create a new card inside a list
export const createCard = async (cardData) => {
  const response = await api.post('/cards', cardData);
  return response.data;
};

// Get one card by ID
export const getCardById = async (cardId) => {
  const response = await api.get(`/cards/${cardId}`);
  return response.data;
};

// Update a card (title, description, or position)
export const updateCard = async (cardId, cardData) => {
  const response = await api.put(`/cards/${cardId}`, cardData);
  return response.data;
};

// Delete a card
export const deleteCard = async (cardId) => {
  const response = await api.delete(`/cards/${cardId}`);
  return response.data;
};