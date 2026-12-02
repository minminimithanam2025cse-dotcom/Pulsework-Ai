import './App.css'
import Header from './components/Header'
import Home from './components/Home'
import Products from './components/Products'
import Recipes from './components/Recipes'
import{BrowserRouter, Routes, Route} from "react-router-dom"
import Register from './components/Register'
import Login from './components/Login'
import Gallery from './components/Gallery'
import Photos from './components/Photos'
import Profiles from './components/Profiles'

function App() {
  return(
    <>
    
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/recipes' element={<Recipes/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/gallery' element={<Gallery/>}/>
        <Route path='/photos' element={<Photos/>}/>
        <Route path='/profiles' element={<Profiles/>}/>

      </Routes>
      </BrowserRouter>
    
    </>
  )
}

export default App
