import 'bootstrap/dist/css/bootstrap.min.css'
// import BookList from './components/BookList'
import scifiBooks from './data/scifi.json'
import romanceBooks from './data/romance.json'
import fantasyBooks from './data/fantasy.json'
import horrorBooks from './data/horror.json'
import historyBooks from './data/history.json'
import SingleBook from './components/SingleBook'
import BookList from './components/BookList'

function App() {
  return (
    <>
      {/* <BookList libri={historyBooks} />
      <BookList libri={fantasyBooks} />
      <BookList libri={horrorBooks} />
      <BookList libri={scifiBooks} />
      <BookList libri={romanceBooks} /> */}
      {/* <BookList
        libri={[
          ...scifiBooks,
          ...romanceBooks,
          ...fantasyBooks,
          ...horrorBooks,
          ...historyBooks,
        ]}
      /> */}

      {/* <SingleBook
        title={scifiBooks[10].title}
        image={scifiBooks[10].img}
        price={scifiBooks[10].price}
      /> */}

      <BookList libri={horrorBooks} />
    </>
  )
}

export default App
