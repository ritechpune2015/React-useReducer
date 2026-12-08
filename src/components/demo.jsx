import { useReducer } from "react";
import { CounterReducer } from "./reducerdemo";
export function DemoComponent() {
  const [state, dispatch] = useReducer(CounterReducer, { count: 0 });
  return (
    <>
      <h2> Demo Component </h2>
      <h3> Count : {state.count} </h3>
      <br />
      <input
        type="button"
        value="Increment"
        onClick={() => dispatch({ type: "increment" })}
      />
      <input
        type="button"
        value="Decrement"
        onClick={() => dispatch({ type: "decrement" })}
      />
      <input
        type="button"
        value="Reset"
        onClick={() => dispatch({ type: "reset" })}
      />
    </>
  );
}
