import Navbar from './components/Navbar.jsx';
import Travel from './components/Travel.jsx';
import data from './data';

function App() {
  const myData = data.map((item) => {
    return <Travel key={item.id} {...item} />;
  });

  return (
    <div className="App">
      <Navbar />
      <main className="container">{myData}</main>
    </div>
  );
}

export default App;
