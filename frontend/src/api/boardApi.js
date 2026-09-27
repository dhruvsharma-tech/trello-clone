import api from './axios';

// Get all boards
export const getAllBoards = async () => {
  const response = await api.get('/boards');
  return response.data;
};

// Get one board with its lists and cards
export const getBoardById = async (boardId) => {
  const response = await api.get(`/boards/${boardId}`);
  return response.data;
};

// Create a new board
export const createBoard = async (boardData) => {
  const response = await api.post('/boards', boardData);
  return response.data;
};

// Update a board
export const updateBoard = async (boardId, boardData) => {
  const response = await api.put(`/boards/${boardId}`, boardData);
  return response.data;
};

// Delete a board
export const deleteBoard = async (boardId) => {
  const response = await api.delete(`/boards/${boardId}`);
  return response.data;
};