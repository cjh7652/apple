import React, {useState} from 'react';
import { Link } from 'react-router-dom';
import { FaApple } from 'react-icons/fa';
import { AiOutlineSearch, AiOutlineShopping } from 'react-icons/ai';
import { IoIosMenu,IoMdClose} from "react-icons/io";
import Navbar from './Navbar';
import './Header.scss';

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => setMenuOpen(!menuOpen);
    return (
         <div className={`header ${menuOpen ? 'menu-open' : ''}`}>
            <div className='header-inner'>
                <h1><Link to="/"><FaApple size={20} /></Link></h1>
                <Navbar  menuOpen={menuOpen} />
                <div className="searchCart">
                    <div className="search"><Link to="/search"><AiOutlineSearch size={20} /></Link></div>
                    <div className="cart"><Link to="/cart"><AiOutlineShopping size={20} /></Link></div>
                    <div className="mobileMenu" onClick={toggleMenu}>
                        {menuOpen ? <IoMdClose size={24} /> : <IoIosMenu size={24} />}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;