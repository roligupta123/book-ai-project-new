import React, { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [books, setBooks] = useState([]);
  const [selectedSummary, setSelectedSummary] = useState("");
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/books/")
      .then((res) => setBooks(res.data))
      .catch((err) => console.log(err));
  }, []);

  const getSummary = async (id) => {
    const res = await axios.get(`http://127.0.0.1:8000/api/books/${id}/summary/`);
    setSelectedSummary(res.data.summary);
  };

  const getRecommendation = async (id) => {
    const res = await axios.get(`http://127.0.0.1:8000/api/books/${id}/recommend/`);
    setRecommendations(res.data.recommendations);
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>Book Explorer</h1>

      {/* TABLE DESIGN */}
      <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff" }}>
        <thead>
          <tr style={{ backgroundColor: "#4CAF50", color: "white" }}>
            <th style={thStyle}>Title</th>
            <th style={thStyle}>Author</th>
            <th style={thStyle}>Description</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id} style={{ textAlign: "center", borderBottom: "1px solid #ddd" }}>
              <td style={tdStyle}>{book.title}</td>
              <td style={tdStyle}>{book.author}</td>
              <td style={tdStyle}>{book.description}</td>
              <td style={tdStyle}>
                <button
                  onClick={() => getSummary(book.id)}
                  style={{ ...btnStyle, backgroundColor: "#2196F3" }}
                >
                  Summary
                </button>

                <button
                  onClick={() => getRecommendation(book.id)}
                  style={{ ...btnStyle, backgroundColor: "#ff9800" }}
                >
                  Recommend
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Summary Section */}
      {selectedSummary && (
        <div style={boxStyle}>
          <h2>📄 Summary</h2>
          <p>{selectedSummary}</p>
        </div>
      )}

      {/* Recommendation Section */}
      {recommendations.length > 0 && (
        <div style={boxStyle}>
          <h2>🤝 Recommended Books</h2>
          <ul>
            {recommendations.map((b, index) => (
              <li key={index}>{b.title} by {b.author}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// 🔹 Styles
const thStyle = {
  padding: "12px",
  border: "1px solid #ddd"
};

const tdStyle = {
  padding: "10px",
  border: "1px solid #ddd"
};

const btnStyle = {
  color: "white",
  border: "none",
  padding: "6px 10px",
  margin: "5px",
  borderRadius: "5px",
  cursor: "pointer"
};

const boxStyle = {
  marginTop: "30px",
  padding: "15px",
  backgroundColor: "#f9f9f9",
  border: "1px solid #ddd",
  borderRadius: "8px"
};