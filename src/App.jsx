import './App.css'
import Main from './components/Main'
import Categories from './components/Categories'
import Navbar from './components/Navbar'

import Homepage from './pages/Homepage'
import Category from './pages/Category'
import Productdetail from './pages/Productdetail'
import Error from './pages/Error'

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
 
function App() {

  return (
    <div>
      <Router>
        <Navbar />
        <Routes>
          <Route path='/' element={<Homepage />} />
          <Route path='/category' element={<Category />} />
          <Route path='/product/:productId' element={<Productdetail />} />
          <Route path='*' element={<Error />} />
        </Routes>
      </Router>
     
    </div>
  )
}

export default App
