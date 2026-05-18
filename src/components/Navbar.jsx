import { NavLink } from "react-router-dom";

function Navbar() {
  return (
<nav className="bg-neutral-primary fixed w-full z-20 top-0 border-b border-default">
      <div className="flex flex-wrap items-center justify-between mx-auto p-4">
            <ul className="flex text-sm text-body font-medium" aria-labelledby="user-menu-button">
              {/* <li>
                <a className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded"><NavLink className={({ isActive }) =>
      `inline-flex items-center w-full p-2 rounded hover:bg-neutral-tertiary-medium hover:text-heading ${
        isActive ? "text-red-500" : "text-white"
      }`
    } to={'/home'}>Dashboard</NavLink></a>
              </li>
              <li>
                <a className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded"><NavLink className={({ isActive }) =>
      `inline-flex items-center w-full p-2 rounded hover:bg-neutral-tertiary-medium hover:text-heading ${
        isActive ? "text-red-500" : "text-white"
      }`
    } to={'/registration'}>Form</NavLink></a>
              </li>
              <li>
                <a className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded"><NavLink className={({ isActive }) =>
      `inline-flex items-center w-full p-2 rounded hover:bg-neutral-tertiary-medium hover:text-heading ${
        isActive ? "text-red-500" : "text-white"
      }`
    } to={'/products'}>Products</NavLink></a>
              </li>
              <li>
                  <NavLink className={({ isActive }) =>
      `inline-flex items-center w-full p-2 mt-2 rounded hover:bg-neutral-tertiary-medium hover:text-heading ${
        isActive ? "text-red-500" : "text-white"
      }`
    } to={'/blogs'}>Blogs</NavLink>
              </li>
              <li>
                <NavLink to={'/'} className={({isActive}) => `inline-flex items-center w-full p-2 mt-2 rounded hover:bg-neutral-tertiary-medium hover:text-heading ${
        isActive ? "text-red-500" : "text-white"
      }`}>
        Permission

                </NavLink>
              </li> */}
              <li><NavLink className='inline-flex items-center w-full p-2 mt-2 rounded hover:bg-neutral-tertiary-medium hover:text-heading' to={'/profile'}>Profile</NavLink></li>
              <li><NavLink className='inline-flex items-center w-full p-2 mt-2 rounded hover:bg-neutral-tertiary-medium hover:text-heading' to={'/Login'}>Login</NavLink></li>
            </ul>
      </div>
    </nav>
  );
}

export default Navbar;