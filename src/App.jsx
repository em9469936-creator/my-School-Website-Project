import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './Pages/home'
import Navbar from './Components/Navbar'
import About from './Pages/about'
import Admission from './Pages/admissions'
import Academics from './Pages/academics'
import News from './Pages/news'
import Resources from './Pages/resources'
import Staff from './Pages/staff'
import Privacy from './Pages/privacy'
import Login from './Pages/login'
import Register from './Pages/register'
import Logout from './Pages/logout'
import Nemis from './Pages/nemis'
import RequireAuth from './Components/RequireAuth'
import { AuthProvider } from './auth/AuthContext'
import { Navigate } from 'react-router-dom'
import './App.css'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <AuthProvider>
      <Navbar/>
      <Routes>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route element={<RequireAuth/>}>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/admission' element={<Admission/>}/>
          <Route path='/admissions' element={<Admission/>}/>
          <Route path='/academics' element={<Academics/>}/>
          <Route path='/news' element={<News/>}/>
          <Route path='/resources' element={<Resources/>}/>
          <Route path='/staff' element={<Staff/>}/>
          <Route path='/privacy' element={<Privacy/>}/>
          <Route path='/logout' element={<Logout/>}/>
          <Route path='/nemis' element={<Nemis/>}/>
          <Route path='*' element={<Navigate to='/' replace/>}/>
        </Route>
      </Routes>
      </AuthProvider>
      </BrowserRouter>
    </div>
  )
}

export default App
