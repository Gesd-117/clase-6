import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Personajes from './pages/Personajes'
import Transformaciones from './pages/Transformaciones'
import Planetas from './pages/Planetas'
import Error404 from './pages/Error404'
import Personajes2 from './pages/Personajes2'
import Personajes3 from './pages/Personajes3'

const App = () => {
  return (
    <BrowserRouter>
    <div className='app'>
      <Header/>
      <Routes>
          <Route path='/' element={<Personajes />}/>
          <Route path='/personajes' element={<Personajes />}/>
          <Route path='/personajes3' element={<Personajes3 />}/>
          <Route path='/personajes2' element={<Personajes2 />}/>
          <Route path='/transformaciones' element={<Transformaciones />}/>
          <Route path='/planetas' element={<Planetas />}/>
          <Route path='*' element={<Error404 />}/>
      </Routes>
      <Footer/>
      </div>
    </BrowserRouter>
  )
}

export default App
