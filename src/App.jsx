import { useState } from 'react'
import './App.css'
import Buttons from './components/Buttons';
import Form from './components/Form';

function App() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => {
    if(count > 0){
      setCount(count - 1);
    }
  }
  const handleReset = () => setCount(0);

  return (
    <>
      <h1>Counter Form Demo</h1>
      <p>Count: {count}</p>
      <Buttons inc={handleIncrement} dec={handleDecrement} res={handleReset} />
      <Form />
    </>
  )
}

export default App
