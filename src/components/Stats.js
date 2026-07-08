export default function Stats({ items }) {
  if (!items.length)
    return (
      <p className="stats">
        {" "}
        <em>Start adding some items to your list 🧭</em>
      </p>
    );

  const numItems = items.length;
  const numPacked = items.filter((item) => item.packed).length;

  const percentage = ((numPacked / numItems) * 100).toFixed(2);
  return (
    <footer className="stats">
      <em>
        {percentage / 100 === 1
          ? "You have everything ready to go 🐬"
          : `👜You have ${numItems} item on your list, and you already packed${" "}
        ${numPacked} (${percentage}%)`}
      </em>
    </footer>
  );
}
