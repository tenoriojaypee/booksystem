import React, { useEffect, useState } from 'react'

export default function Books(){
  const [books, setBooks] = useState([]);
  useEffect(()=>{
    fetch('http://localhost:5000/api/books')
      .then(r=>r.json())
      .then(setBooks);
  },[]);

  return (
    <div>
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>📚 Available Books</h2>
      <div className="books-container">
        {books.length > 0 ? (
          books.map(b=> (
            <div className="book-card" key={b._id}>
              <strong>{b.title}</strong> — <em>{b.author || "Unknown"}</em>
              <p>{b.description || "No description available."}</p>
            </div>
          ))
        ) : (
          <p className="empty">No books yet.</p>
        )}
      </div>
    </div>
  )
}
