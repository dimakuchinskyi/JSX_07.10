import './App.css';
import BookCard from './components/Books';
import StudentCard from './components/Books';

function App() {
  return (
    <div className="App">
      <BookCard title="1984" author="George Orwell" year={1949} />
      <BookCard title="To Kill a Mockingbird" author="Harper Lee" year={1960} />
      <BookCard title="The Great Gatsby" author="F. Scott Fitzgerald" year={1925} />
    </div>
  );
}
export default App;
