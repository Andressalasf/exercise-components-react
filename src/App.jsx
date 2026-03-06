import './App.css'
//importamos los componentes
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import HookUseState from './playground/HookUseState'
import HomeHooks from './playground/HomeHooks'
import HookUserNavigate from './playground/HookUserNavigate'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeHooks/>}></Route>
        <Route path="/useState" element={<HookUseState />} />
        <Route path="/usernavigate" element={<HookUserNavigate />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App      
