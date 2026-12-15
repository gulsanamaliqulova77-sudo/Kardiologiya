export default function FilterPanel({ setTur, matn, setMatn }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Qidirish..."
        value={matn}
        onChange={(e) => setMatn(e.target.value)}
      />
      <br /><br />
      <button onClick={() => setTur('Hammasi')}>Hammasi</button>
      <button onClick={() => setTur('Diagnostika')}>Diagnostika</button>
      <button onClick={() => setTur('Konsultatsiya')}>Konsultatsiya</button>
      <button onClick={() => setTur('Laboratoriya')}>Laboratoriya</button>
    </div>
  );
}