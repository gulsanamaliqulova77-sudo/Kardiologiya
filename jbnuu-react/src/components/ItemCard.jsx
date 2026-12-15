export default function ItemCard({ nomi, turi, narx }) {
  return (
    <div className="karta">
      <h3>{nomi}</h3>
      <p>Turi: {turi}</p>
      <p>Narxi: {narx} so'm</p>
    </div>
  );
}