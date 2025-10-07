import React from 'react';
function BookCard({ title, author, year }) {
return(
    <div style={{border: "1px solid black", margin: "10px", padding: "10px", borderRadius: "5px", boxShadow: "2px 2px 5px rgba(0,0,0,0.1)", maxWidth: "300px", fontFamily: "Arial, sans-serif", backgroundColor: "#f9f9f9", textAlign: "left", color: "#333"}}>
    <h2>Title: {title}</h2>
    <p>Author: {author}</p>
    <p>Year: {year}</p>
    </div>
    );
}

export default BookCard;