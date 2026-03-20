import React from 'react';
import { Link } from 'react-router-dom';

const ITEMS = [
  { img: 'clava.png', title: 'The north coat', price: '$260', oldPrice: '$360' },
  { img: 'clava.png', title: 'Gucci duffle bag', price: '$260', oldPrice: '$360' },
  { img: 'clava.png', title: 'RGB liquid CPU Cooler', price: '$260', oldPrice: '$360' },
  { img: 'clava.png', title: 'Small BookSelf', price: '$260', oldPrice: '$360' },
];

export function TwoPage() {
  return (
    <>
      <div className="main">
        <h2>Best Selling Products</h2>
        <a href="#">View All</a>
      </div>

      <div className="block">
        {ITEMS.map((item, i) => (
          <div key={i} className="rebenok">
            <img className="img" src={`/img/${item.img}`} alt="" />
            <Link className="btn" to="/product">Add to cart</Link>
            <h3>{item.title}</h3>
            <span className="one">{item.price}</span>
            <span className="two">{item.oldPrice}</span>
            <br />
            <br />
            <img src="/img/stars_gamepad.png" alt="" />
          </div>
        ))}
      </div>
    </>
  );
}
