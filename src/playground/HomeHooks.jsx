import { Link } from "react-router-dom";
function HomeHooks(){
    return(
        <div>
            <h1>Bienvenido a HomeHooks</h1>
            <Link to = "/useState">Ir a HookUseState</Link>
            <Link to = "/usernavigate">Ir a HookUserNavigate</Link>
        </div>

    )
}
export default HomeHooks;