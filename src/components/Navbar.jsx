import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
<nav className="bg-neutral-primary fixed w-full z-20 top-0 border-b border-default">
      <div className="flex flex-wrap items-center justify-between mx-auto p-4">
        <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <img src="https://flowbite.com/docs/images/logo.svg" className="h-7" alt="Flowbite Logo" />
          <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">Flowbite</span>
        </a>
            <ul className="flex p-1 text-sm text-body font-medium" aria-labelledby="user-menu-button">
              <li>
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
            </ul>
      </div>
    </nav>
  );
}

export default Navbar;