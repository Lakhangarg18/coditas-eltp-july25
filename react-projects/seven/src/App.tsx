import { useState } from "react";


const App = () => {

  let countState = useState(0);
  // [value, updateValueFn]
  // value can be the initial value or the updated value
  // updateValueFn(updatedValue);
  // calling updateValueFn updates the value and asks react to rerender (call) the component

  const handleCountClick = () => {
    countState[1](countState[0] + 1);

    // console.log(countState[0]);
  }

  return (
    <div>
      <span onClick={handleCountClick}>{countState[0]}</span>
    </div>
  )
}

export default App;