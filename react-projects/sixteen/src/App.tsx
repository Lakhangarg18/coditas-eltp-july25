import { useCustomReducer, AppReducer } from "./App.reducer";

const App = () => {

  const [{ count }, dispatch] = useCustomReducer(AppReducer, { count: 0 });

  const incrementBy = (offset: number) => dispatch({ type: "INCREMENT_BY", offset });
  const decrementBy = (offset: number) => dispatch({ type: "DECREMENT" });


  return <>
    <span>{count}</span>
    <button onClick={() => incrementBy(1)}>Increment</button>
    <button onClick={() => decrementBy(1)}>Decrement</button>
    <button onClick={() => incrementBy(5)}>Increment By 5</button>
    <button onClick={() => decrementBy(5)}>Decrement By 5</button>
  </>
}

export default App;