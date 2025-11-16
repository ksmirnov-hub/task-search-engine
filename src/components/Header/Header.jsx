
import { Outlet } from "react-router";
import './Header.css'

function Header() {


  return (
    <>
        <div className='header'>
            Tasks search engine
        </div>
        <Outlet />
    </>
  )
}

export default Header