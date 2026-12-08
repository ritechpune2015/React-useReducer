export function CounterReducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
      break;
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      console.log("Invalid Action!");
      break;
  }
}
