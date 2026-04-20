import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Home() {
  const { state, dispatch } = useContext(AppContext);

  if (!state.data.length) return <h2>Loading...</h2>;

  return (
    <div>
      {state.data.map((item) => (
        <div key={item.id} data-testid="item">
          {item.name}

          <button onClick={() => dispatch({ type: "DELETE", payload: item.id })}>
            Delete
          </button>

          <button onClick={() => dispatch({ type: "TOGGLE", payload: item.id })}>
            Toggle
          </button>
        </div>
      ))}
    </div>
  );
}