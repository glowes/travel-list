import { useState } from "react";

const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: false },
  { id: 2, description: "Socks", quantity: 12, packed: false },
  { id: 3, description: "Charger", quantity: 12, packed: true },
];

export default function App() {
  return (
    <div>
      <Logo />
      <Form />
      <PackingList />
      <Stats />
    </div>
  );
}

function Logo() {
  return <h1>🌴Far Away👜</h1>;
}

function Form() {
  //controlled Elements ---> basicamente criamos um state que se atualiza a cada mudança no input , ficando com o ultimo input
  const [description, setDescription] = useState("");
  const [optionValue, setOptionValue] = useState(1);

  function handleSubmit(e) {
    e.preventDefault(); //previne a pagina de recarregar a cada submite, para funcionar como uma single page application

    //garantir que na altura do submit temos os dados preenchidos
    if (!description) return;

    //set a new object with the values set in the input
    const newItem = { description, optionValue, packed: false, id: Date.now() };
    //get values from the form:
    console.log(newItem);

    //after the processing , make the input fields back to normal
    setDescription("");
    setOptionValue(1);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need for your 😍trip?</h3>
      <select
        value={optionValue}
        onChange={(e) => {
          console.log(e.target.value);
          setOptionValue(Number(e.target.value));
        }}
      >
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Item..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}

function PackingList() {
  return (
    <div className="list">
      <ul>
        {initialItems.map((item) => (
          <Item item={item} key={item.id} />
        ))}
      </ul>
    </div>
  );
}

function Item({ item }) {
  return (
    <li>
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.quantity} {item.description}
      </span>
      <button>🚫</button>
    </li>
  );
}

function Stats() {
  return (
    <footer className="stats">
      <em>👜You have X item on your list, and you already packed X (X%)</em>
    </footer>
  );
}
