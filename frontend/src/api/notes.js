import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

export const getNotes = (token) =>
  API.get("/notes", { headers: { Authorization: `Bearer ${token}` } });

export const createNote = (token, text) =>
  API.post("/notes", { text }, { headers: { Authorization: `Bearer ${token}` } });

export const deleteNote = (token, id) =>
  API.delete(`/notes/${id}`, { headers: { Authorization: `Bearer ${token}` } });
