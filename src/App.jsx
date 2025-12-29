
import {BrowserRouter,Routes,Route} from 'react-router-dom';

import './App.css'

import Home from './Home/Home';
import Product from './Product/product';
import Login from  './Login/login';
import Register from './Register/register';

function App() {
//  const cardsContainerStyle = {
//     display: 'flex',
//     justifyContent: 'space-around',
//     gap: '10px',
//     flexWrap: 'wrap',
//     padding: '20px'
//   };
  return (
    <>

    <BrowserRouter>
      <Routes>
       <Route  path='/' element={<Home/>}/>
        <Route path='/product' element={<Product/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
      </Routes>
</BrowserRouter>
    </>
  )
}

export default App
