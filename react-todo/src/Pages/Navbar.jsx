import React, { useContext } from 'react'
import { counterContext } from './CreateContext'

const Navbar = () => {
    const {count, setCount} = useContext(counterContext);
  return (
    <div>Navbar
        <button onClick={() => setCount(count + 1)}>change count</button>
    </div>
  )
}

export default Navbar