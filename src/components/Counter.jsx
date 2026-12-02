import React, { useReducer } from 'react'

const reducer=(state, action)=>{
    switch(action.type){
        case "increment":
            return {count:state.count+1}
        case "decrement":
            return {count:state.count-1}
        case "reset":
            return {count:0}
    }
}

const Counter = () => {

    const initailState={count:0}
    const [state, dipath]=useReducer(useReducer, initailState)

  return (
    <div>
        <p>{initailState.count}</p>
        <button onClick={()=>dispath({type:'decrement'})}>-</button>
        <button onClick={()=>dispath({type:'reset'})}>reset</button>
        <button onClick={()=>dispath({type:'increment'})}>+</button>
    </div>
  )
}

export default Counter