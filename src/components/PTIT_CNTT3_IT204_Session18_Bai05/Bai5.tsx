import{ useReducer } from "react";

interface State {
  text: string;
}

type Action = { type: "change"; payload: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "change":
      return { text: action.payload };
    default:
      return state;
  }
}

export default function Bai5() {
  const [state, dispatch] = useReducer(reducer, { text: "" });

  return (
    <div style={{textAlign: "center"}}>
      <h2 style={{marginRight: "35px"}}>{state.text}</h2>
      <input
        type="text"
        value={state.text}
        onChange={(e) => dispatch({ type: "change", payload: e.target.value })}
       
      />
    </div>
  );
}