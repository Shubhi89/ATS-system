import React from 'react';
import { Link } from 'react-router';

export default function Navbar() {
  return (
    <nav className='navbar'>
        <Link to="/">
        <p className='text-3xl font-bold text-gradient'>Screenify</p>
        </Link>
        <Link to="/upload" className='primary-button w-fit'>
          Upload Resume
        </Link>
    </nav>
  )
}
