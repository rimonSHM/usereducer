// import React, {useState} from 'react';

// const booksData = [
//   { id: 1, name: "pather Panchal" },
//   { id: 2, name: "Padma Nadir Majhi" },
//   { id: 3, name: " Srikanta" },
// ]

// const UseReducer = () => {
//   const [books, setBooks] = useState(booksData);
//   const [bookName, setBookName] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert(bookName);
//   }
//   return (
//     <div><h2>I am Rimon</h2>

//     <from onSubmit={handleSubmit}>
//       <input type='text' value={bookName} onChange={(e) => {
//         setBookName(e.target.value); 
//       }}/>
//       <button type="submit">Add Book </button>
//     </from>

//     {books.map((book) => {
//       const {id,name} = book;
//       return <li key={id}>
//          {name}
//       </li>
//     })}
//     </div>
//   )
// }

// export default UseReducer;



import React, { useState } from 'react';

const booksData = [
  { id: 1, name: "Pather Panchali" },
  { id: 2, name: "Padma Nadir Majhi" },
  { id: 3, name: "Srikanta" },
];

const Modal = ({modalText}) => {
   return <p>{modalText}</p>
}

const UseReducer = () => {
  const [books, setBooks] = useState(booksData);
  const [modalText, setModlText] = useState("");
  const [bookName, setBookName] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
     setBooks((prevState) => {
      const newBook = {id: new Date().getTime().toString(), name:bookName}
      return [...prevState, newBook]
     })
     setIsModalOpen(true);
     setModlText("book is added")

    const newBook = {
      id: books.length + 1,
      name: bookName,
    };

    setBooks([...books, newBook]);
    setBookName(""); // clear input
  };

  return (
    <div>
      <h2>I am Rimon</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={bookName}
          onChange={(e) => setBookName(e.target.value)}
          placeholder="Enter book name"
        />
        <button type="submit">Add Book</button>
      </form>

      {isModalOpen && <Modal modalText={modalText} />}

      <ul>
        {books.map((book) => (
          <li key={book.id}>{book.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default UseReducer;






