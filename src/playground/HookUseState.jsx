import { Link } from 'react-router-dom'
import { useState } from 'react'
function HookUseState() {

    const [count, setCount] = useState(0)

    function aumentar(){
        setCount(count + 1)
    }
    function disminuir(){
        setCount(count - 1)
        if (count <= 0){
            setCount(0)
        }
    }
    return(
        <div>
            <h1>Bienvendio a HookUseState</h1>
            <h1>Contador = {count}</h1>
            <button onClick={aumentar}>Aumentar</button>
            <button onClick={disminuir}>Disminuir</button>
            <br />
            <Link to="/">Ir a HomeHooks</Link>
        </div>
        
    )
}
export default HookUseState;