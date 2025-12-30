import { useState } from "react";
import Button from "./components/Button/Button";
import Input from "./components/Input/Input";


const App = () => {
  const [email, setEmail] = useState('')

  return (
    <>
      <Button secondary>Click</Button>
      <Input value={4} />

      <form>
        <div>
          <Input value={4}  />
          <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
      </form>
    </>
  )
}

export default App;