import { useState, useTransition } from "react";

const TransitionHook = () => {
  const [message, setMessage] = useState("");
  const [lists, setLists] = useState([]);
  const [isPending, startTransition] = useTransition();

  const ChangeEventHandler = (e) => {
    let value = e.target.value;
    setMessage(value);

    let items = [];
    for (let i = 0; i < 50000; i++) {
      items[i] = value;
    }

    startTransition(() => setLists(items));
  };

  return (
    <div>
      <input
        className="border px-3 py-2 w-lg m-10"
        type="text"
        name="message"
        id="message"
        value={message}
        onChange={ChangeEventHandler}
      />

      {isPending ? (
        "Loading..."
      ) : (
        <ul className="m-4 flex flex-wrap">
          {lists.map((list, index) => (
            <li
              className="bg-blue-500 text-white font-semibold p-3 m-3 w-20"
              key={index}
            >
              {list}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TransitionHook;
