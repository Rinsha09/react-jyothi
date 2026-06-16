import React from 'react'

const Counter = () => {
    const[count,setCount]=React.useState(0)
    const increment=()=>
    {
        if(count<10){
        setCount(count+1)}
    }
    const dec=()=>
    {
        if(count>0){
        setCount(count -1)}
    }

  return (
    <>
    <h1>Count App</h1>  
    <h2>Count:{count}</h2>
    <button onClick={increment}>Increment</button>
    <button onClick={dec}>Decrement</button>
    <button onClick={res}>Reset</button>
    
    </>
  )
}

export default Counter