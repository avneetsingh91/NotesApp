import { useState, useEffect } from "react";
import API from "../api/auth";
import { useAuth } from "../context/AuthContext";
import Spinner from "../components/Spinner";

export default function NotesPage() {
  const { token, user, logout } = useAuth();
  const [notes, setNotes] = useState([]);
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const res = await API.get("/notes");
      setNotes(res.data);
    } catch (err) {
      setMessage(err.response?.data?.message || err.message);
      if (err.response?.status === 401) logout();
    }
    setLoading(false);
  };

  const createNote = async () => {
    if (!content.trim()) return;
    setLoading(true);
    try {
      await API.post("/notes", { content });
      setContent("");
      fetchNotes();
    } catch (err) {
      setMessage(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  const deleteNote = async (id) => {
    setLoading(true);
    try {
      await API.delete(`/notes/${id}`);
      fetchNotes();
    } catch (err) {
      setMessage(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) return;
    fetchNotes();
  }, [token]);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Welcome, {user?.name}</h1>
          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

        {message && <p className="mb-4 text-red-500">{message}</p>}

        {loading && <Spinner />}

        {!loading && (
          <>
            <div className="flex mb-6 space-x-2">
              <input
                type="text"
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="New note"
                className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <button
                onClick={createNote}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                Add
              </button>
            </div>

            <ul className="space-y-2">
              {notes.map(n => (
                <li
                  key={n._id}
                  className="flex justify-between items-center bg-white px-4 py-2 rounded-lg shadow"
                >
                  {n.content}
                  <button
                    onClick={() => deleteNote(n._id)}
                    className="bg-red-500 text-white px-2 py-1 rounded-lg hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
