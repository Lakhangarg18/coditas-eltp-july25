import { useState } from "react";
import Counter from "./components/Counter/Counter";

type UpdateFn = React.Dispatch<React.SetStateAction<number>>;

const App = () => {
  // const [counts, setCounts] = useState([0, 0]);
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  const incrementCount = (updateFn: UpdateFn) => updateFn(prev => prev + 1);

  return (
    <>
      <Counter 
        count={count1} 
        incrementCount={() => incrementCount(setCount2)} 
      />

      <Counter 
        count={count2} 
        incrementCount={() => incrementCount(setCount1)} 
      />
    </>
  )
}

export default App;