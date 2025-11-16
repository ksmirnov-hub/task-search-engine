import { NavLink } from "react-router";
import { Route, Routes } from "react-router";
import Home from '../src/components/Home/Home'
import Details from './components/Details/Details';
import Header from './components/Header/Header';
import './App.css'

function App() {

  return (
    <>
        <Routes>
          <Route path="/" element={<><Header/></>}>
            <Route index element={<Home />} />
            <Route path="details" element={<Details />} />
          </Route>
        </Routes>
    </>
  )
}

export default App

