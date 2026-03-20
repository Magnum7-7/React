import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header>
      <div className="hed_block_one">
        <div className="container">
          <div className="hed_block_one_flex">
            <div>
              <input
                id="menu__toggle"
                type="checkbox"
                checked={menuOpen}
                onChange={() => setMenuOpen(!menuOpen)}
              />
              <label className="menu__btn" htmlFor="menu__toggle">
                <span></span>
              </label>

              <ul className="menu__box" style={{ left: menuOpen ? 0 : '-100%' }}>
                <li><Link className="menu__item" to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
                <li><Link className="menu__item" to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
                <li><Link className="menu__item" to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
                <li><a className="menu__item" href="#">Sign Up</a></li>
              </ul>
            </div>
            <p>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! <a href="#">ShopNow</a></p>
            <a className="eng" href="#">English <img src="/img/bootom.png" alt="" /></a>
          </div>
        </div>
      </div>
      <div className="hed_block_two">
        <div className="container">
          <nav>
            <h1><Link to="/">Exclusive</Link></h1>

            <div className="nav_btn">
              <Link to="/">Home</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/about">About</Link>
              <a href="#">Sign Up</a>
            </div>

            <div className="nav_search">
              <input type="text" placeholder="What are you looking for?" />
              <a className="search" href="#"><img src="/img/icon_search.png" alt="" /></a>
              <a className="love" href="#"><img src="/img/icon_love.png" alt="" /></a>
              <a className="nav_seacrh_btn_r" href="#"><img src="/img/icon_shop.png" alt="" /></a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
