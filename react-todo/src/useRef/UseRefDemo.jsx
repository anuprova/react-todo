import { useRef, useState } from "react";

export default function UseRefDemo() {
  const [count, setCount] = useState(0);
  const refCount = useRef(0);

  console.log("Rendered");
  console.log("Count", count);
  console.log("RefCount", refCount.current);
  
  

  const handleClick = () => {
    setCount(count + 1);   // Causes re-render
    refCount.current += 1; // Does NOT cause re-render
  };

  return (
    <>
      <p>State count: {count}</p>
      <p>Ref count: {refCount.current}</p>
      <button onClick={handleClick}>Increase</button>
    </>
  );
}

