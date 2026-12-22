import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import { Login } from './Pages/Login/Login';
import { Register } from './Pages/Register/Register';
import { Context } from './Context/Context';
import { Taskview } from './Pages/Taskview/Taskview';
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css"
import { ButtonTheme } from './Components/ToggleThemeButton/Button';

function App() {

  return (
    <>
      <ToastContainer autoClose={3000} className="toast-container" />
      <Router>
        <Context>
          <Routes>
            <Route path='/' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route path='/taskview' element={<Taskview />} />
          </Routes>
          <ButtonTheme />
        </Context>
      </Router>
    </>
  );
}

export default App;
