import { NavLink } from 'react-router-dom'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className='bg-[#0b5ed7] relative'>
      <div className='max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6 h-16 md:h-20'>
        {/* Logo bên trái */}
        <NavLink to='/' className='flex items-center z-20' onClick={closeMenu}>
          <img
            src='/logo.png'
            alt='Trường Đại học Văn Hiến'
            className='h-12 md:h-16 lg:h-20 object-contain cursor-pointer'
          />
        </NavLink>

        {/* Hamburger Menu Button - Mobile Only */}
        <button
          onClick={toggleMenu}
          className='md:hidden z-20 text-white focus:outline-none focus:ring-2 focus:ring-orange-400 rounded p-2'
          aria-label='Toggle menu'
          aria-expanded={isMenuOpen}
        >
          <svg
            className='w-6 h-6'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
            xmlns='http://www.w3.org/2000/svg'
          >
            {isMenuOpen ? (
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M6 18L18 6M6 6l12 12'
              />
            ) : (
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M4 6h16M4 12h16M4 18h16'
              />
            )}
          </svg>
        </button>

        {/* Desktop Menu */}
        <nav className='hidden md:flex space-x-6 lg:space-x-12 text-white text-sm lg:text-md font-medium'>
          <NavLink
            to='/'
            className={({ isActive }) =>
              `hover:text-orange-400 transition-colors duration-200 ${isActive ? 'text-orange-400' : ''}`
            }
          >
            TRANG CHỦ
          </NavLink>
          <NavLink
            to='/tracuuthongtin'
            className={({ isActive }) =>
              `hover:text-orange-400 transition-colors duration-200 ${isActive ? 'text-orange-400' : ''}`
            }
          >
            TRA CỨU
          </NavLink>
          <NavLink
            to='/contact'
            className={({ isActive }) =>
              `hover:text-orange-400 transition-colors duration-200 ${isActive ? 'text-orange-400' : ''}`
            }
          >
            LIÊN HỆ
          </NavLink>
        </nav>

        {/* Mobile Menu */}
        <nav
          className={`
            md:hidden fixed top-16 left-0 right-0 bg-[#0b5ed7] 
            transition-all duration-300 ease-in-out z-10
            ${isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}
          `}
        >
          <div className='flex flex-col space-y-1 px-4 py-4 border-t border-blue-600'>
            <NavLink
              to='/'
              onClick={closeMenu}
              className={({ isActive }) =>
                `text-white hover:text-orange-400 hover:bg-blue-600 px-4 py-3 rounded transition-all duration-200 ${isActive ? 'text-orange-400 bg-blue-600' : ''
                }`
              }
            >
              TRANG CHỦ
            </NavLink>
            <NavLink
              to='/tracuuthongtin'
              onClick={closeMenu}
              className={({ isActive }) =>
                `text-white hover:text-orange-400 hover:bg-blue-600 px-4 py-3 rounded transition-all duration-200 ${isActive ? 'text-orange-400 bg-blue-600' : ''
                }`
              }
            >
              TRA CỨU
            </NavLink>
            <NavLink
              to='/contact'
              onClick={closeMenu}
              className={({ isActive }) =>
                `text-white hover:text-orange-400 hover:bg-blue-600 px-4 py-3 rounded transition-all duration-200 ${isActive ? 'text-orange-400 bg-blue-600' : ''
                }`
              }
            >
              LIÊN HỆ
            </NavLink>
          </div>
        </nav>
      </div>
    </header>
  )
}
