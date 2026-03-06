
import { Link } from "react-router-dom";
function HookUserNavigate(){
    return(
        <div>
            <h1>Bienvenido a HookUserNavigate</h1>
            <a href = "/userState">Ir a HookUseState</a>
            <br/>
            <a href = "/">Ir a HomeHoks</a>
            <br/>
            <Link to = "/">Ir a HomeHooks</Link>
        </div>
    )
}
export default HookUserNavigate;