import { BrowserRouter,  Route, Routes } from 'react-router-dom';
import './App.css';
import { Form } from './Form';
import { Students } from './Students';
function App() {
  return (
   <>
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<Form/>}/>
    <Route path='/Students' element={<Students/>}/>
   </Routes>
   </BrowserRouter>
   </>
  )
}
export default App;