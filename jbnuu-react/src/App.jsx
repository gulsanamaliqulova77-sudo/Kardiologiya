import { useState, useEffect } from 'react';
import Header from './components/Header';
import FilterPanel from './components/FilterPanel';
import ItemList from './components/ItemList';

function App() {
  const [royxat, setRoyxat] = useState([]);
  const [tur, setTur] = useState('Hammasi');
  const [matn, setMatn] = useState('');

  useEffect(() => {
    fetch('/xizmatlar.json')
      .then(res => res.json())
      .then(data => setRoyxat(data));
  }, []); //sahifa ochilganda malumot yuklaydi

  let natija = royxat;

  if (tur !== 'Hammasi') {
    natija = natija.filter(x => x.turi === tur);
  }

  if (matn !== '') {
    natija = natija.filter(x => x.nomi.toLowerCase().includes(matn.toLowerCase()));
  }

  return (
    <div style={{ padding: '20px' }}>
      <Header />
      <FilterPanel setTur={setTur} matn={matn} setMatn={setMatn} />
      <ItemList royxat={natija}/>
    </div>
  );
}

export default App;