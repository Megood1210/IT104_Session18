import { useReducer } from "react";
type State = {
  count: number;
}
type action = { type: `increase` };
function reduce(state: State, action: action) {
  switch (action.type) {
    case "increase":
      return { count: state.count + 1 };
    default:
      return state;
  }
}
export default function Bai1() {
  const [state, dispatch] = useReducer(reduce, { count: 0 });

  return (
    <div style={{textAlign: "center"}}>
      <h2>{state.count}</h2>
      <button onClick={() => dispatch({ type: "increase" })}>Increase</button>
    </div>
  );
}