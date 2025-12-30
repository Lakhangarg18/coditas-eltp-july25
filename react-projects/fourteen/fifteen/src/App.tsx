import { useForm } from 'react-hook-form';
import Input from './components/Input/Input';
import { useRef, useState } from 'react';
import Timer from './components/Timer/Timer';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';


const registerForm = z.object({
  name: z.string().min(5, "Name has to be at least 5 characters long"),
  // password: z.email("invalid email")
})

const App = () => {
  const [s, update] = useState(false);
  const one = useRef(1);
  let fiveOrSix = 5;
  const ref = useRef<HTMLInputElement>(null);
  const { register, handleSubmit, formState } = useForm<{ name: string, password: string }>({
    resolver: zodResolver(registerForm)
  });




  const input = register("name");

  const focus = () => ref.current?.focus();

  const changeOne = () => {
    update(true);
    // fiveOrSix = 6;
    // update('abcd');
  }

  console.log(one.current);
  console.log(fiveOrSix);

  return <>
    <form onSubmit={handleSubmit((data) => {
      console.log(data);
    })}>
      <Input {...input} />
      <span className='error'>{formState.errors.name?.message}</span>
      <input type="text" ref={ref} />
      <button>submut</button>
    </form>
    <button onClick={changeOne}>focus</button>
    <div>
      {!s && <Timer />}
    </div>
  </>
}

export default App;