import { useState } from "react";

export default function Form({ onAddItems }) {
  //controlled Elements ---> basicamente criamos um state que se atualiza a cada mudança no input , ficando com o ultimo input
  const [description, setDescription] = useState("");
  const [optionValue, setOptionValue] = useState(1);

  //variable to use in order to render the ui using the new item/description set in the input
  //to pass the new values to the PackingList component data must come from the parent(APP) not his simblings.
  //const [items, setItems] = useState([]);
  /* this function will be received as a props now
  function handleAddItems(item) {
    setItems((items) => [...items, item]); //we cant do push (change an state variable, we must set it by creating new value)
  }
*/

  function handleSubmit(e) {
    e.preventDefault(); //previne a pagina de recarregar a cada submite, para funcionar como uma single page application

    //garantir que na altura do submit temos os dados preenchidos
    if (!description) return;

    //set a new object with the values set in the input
    const newItem = { description, optionValue, packed: false, id: Date.now() };
    //get values from the form:
    console.log(newItem);

    //add new item
    onAddItems(newItem);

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
