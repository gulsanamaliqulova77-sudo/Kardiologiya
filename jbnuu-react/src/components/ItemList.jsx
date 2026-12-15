import ItemCard from './ItemCard';

export default function ItemList({ royxat }) {
  return (
    <div>
      {royxat.map(x => (
        <ItemCard key={x.id} nomi={x.nomi} turi={x.turi} narx={x.narx} />
      ))}
    </div>
  );
}