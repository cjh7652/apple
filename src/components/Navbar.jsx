import React from 'react';
import { Link } from 'react-router-dom';
/* import './Navbar.scss';  */// 선택사항: 스타일 작성 시

const Navbar = ({menuOpen}) => {
  return (
    <nav className={`navbar mobile-navbar ${menuOpen ? 'show' : ''}`}>
      <ul>
        <li><Link to="/store">Store</Link>
            <div className="width100">
                <ul>
                    <li>
                        <a href="#">Shop</a>
                        <ul className='bold'>
                            <li><a href="#">Shop the Latest</a></li>
                            <li><a href="#">Mac</a></li>
                            <li><a href="#">iPad</a></li>
                            <li><a href="#">iPhone</a></li>
                            <li><a href="#">Apple Watch</a></li>
                            <li><a href="#">Apple Vision Pro</a></li>
                            <li><a href="#">Accessories</a></li>
                        </ul>
                    </li>
                    <li><a href="#">Quick Links</a>
                        <ul>
                            <li><a href="#">Find a Store</a></li>
                            <li><a href="#">Order Status</a></li>
                            <li><a href="#">Apple Trade In</a></li>
                            <li><a href="#">Financing</a></li>
                            <li><a href="#">Personal Setup</a></li>
                            <li><a href="#">College Sturdent Offer</a></li>
                        </ul>
                    </li>
                    <li><a href="#">Shop Special Stores</a>
                        <ul>
                            <li><a href="#">Certified Refurbished</a></li>
                            <li><a href="#">Education</a></li>
                            <li><a href="#">Business</a></li>
                            <li><a href="#">Veterans and Military</a></li>
                            <li><a href="#">Government</a></li>
                        </ul>
                    </li>
                </ul>
            </div>
        </li>
        <li><Link to="/mac">Mac</Link>
             <div className="width100">
                <ul>
                    <li>
                        <a href="#">Shop</a>
                        <ul className='bold'>
                            <li><a href="#">Shop the Latest</a></li>
                            <li><a href="#">Mac</a></li>
                            <li><a href="#">iPad</a></li>
                            <li><a href="#">iPhone</a></li>
                            <li><a href="#">Apple Watch</a></li>
                            <li><a href="#">Apple Vision Pro</a></li>
                            <li><a href="#">Accessories</a></li>
                        </ul>
                    </li>
                    <li><a href="#">Quick Links</a>
                        <ul>
                            <li><a href="#">Find a Store</a></li>
                            <li><a href="#">Order Status</a></li>
                            <li><a href="#">Apple Trade In</a></li>
                            <li><a href="#">Financing</a></li>
                            <li><a href="#">Personal Setup</a></li>
                            <li><a href="#">College Sturdent Offer</a></li>
                        </ul>
                    </li>
                    <li><a href="#">Shop Special Stores</a>
                        <ul>
                            <li><a href="#">Certified Refurbished</a></li>
                            <li><a href="#">Education</a></li>
                            <li><a href="#">Business</a></li>
                            <li><a href="#">Veterans and Military</a></li>
                            <li><a href="#">Government</a></li>
                        </ul>
                    </li>
                </ul>
            </div>
        </li>
        <li><Link to="/ipad">iPad</Link>
             <div className="width100">
                <ul>
                    <li>
                        <a href="#">Shop</a>
                        <ul className='bold'>
                            <li><a href="#">Shop the Latest</a></li>
                            <li><a href="#">Mac</a></li>
                            <li><a href="#">iPad</a></li>
                            <li><a href="#">iPhone</a></li>
                            <li><a href="#">Apple Watch</a></li>
                            <li><a href="#">Apple Vision Pro</a></li>
                            <li><a href="#">Accessories</a></li>
                        </ul>
                    </li>
                    <li><a href="#">Quick Links</a>
                        <ul>
                            <li><a href="#">Find a Store</a></li>
                            <li><a href="#">Order Status</a></li>
                            <li><a href="#">Apple Trade In</a></li>
                            <li><a href="#">Financing</a></li>
                            <li><a href="#">Personal Setup</a></li>
                            <li><a href="#">College Sturdent Offer</a></li>
                        </ul>
                    </li>
                    <li><a href="#">Shop Special Stores</a>
                        <ul>
                            <li><a href="#">Certified Refurbished</a></li>
                            <li><a href="#">Education</a></li>
                            <li><a href="#">Business</a></li>
                            <li><a href="#">Veterans and Military</a></li>
                            <li><a href="#">Government</a></li>
                        </ul>
                    </li>
                </ul>
            </div>
        </li>
        <li><Link to="/iphone">iPhone</Link></li>
        <li><Link to="/watch">Watch</Link></li>
        <li><Link to="/vision">Vision</Link></li>
        <li><Link to="/airpods">AirPods</Link></li>
        <li><Link to="/tv">TV 및 홈</Link></li>
        <li><Link to="/ent">엔터테인먼트</Link></li>
        <li><Link to="/acc">액세서리</Link></li>
        <li><Link to="/cs">고객지원</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
