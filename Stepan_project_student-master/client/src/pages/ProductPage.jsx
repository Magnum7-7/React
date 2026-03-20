import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const RELATED_ITEMS = [
  { img: 'gucci.png', title: 'Gucci duffle bag', price: '$260', oldPrice: '$360' },
  { img: 'rgb.png', title: 'RGB liquid CPU Cooler', price: '$960', oldPrice: '$1160' },
  { img: 'gp11.png', title: 'GP11 Shooter USB', price: '$160', oldPrice: '$170' },
  { img: 'jacket.png', title: 'Quilted Satin Jacket', price: '$320', oldPrice: null },
];

export function ProductPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [quantity, setQuantity] = useState(2);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const data = {
      full_name: form.full_name.value,
      phone: form.phone.value,
      email: form.email.value,
      address: form.address.value,
    };
    fetch('http://localhost:3000/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then(() => setModalOpen(false))
      .catch(console.error);
  };

  return (
    <>
      <div className="container">
        <div
          className="modal_form"
          style={{
            left: modalOpen ? '50%' : '-100%',
            transform: modalOpen ? 'translateX(-50%)' : 'translateX(0)',
          }}
        >
          <img
            className="btn_close_form"
            src="/img/close.png"
            alt=""
            onClick={() => setModalOpen(false)}
            role="button"
          />
          <h2>Форма оформления заказа</h2>
          <form action="http://localhost:3000/order" method="POST" className="form" id="form" onSubmit={handleSubmit}>
            <div className="form-control">
              <label htmlFor="username">ФИО:</label>
              <input name="full_name" type="text" id="username" placeholder="Напишите свое ФИО" />
            </div>
            <div className="form-control">
              <label htmlFor="phone">Телефон:</label>
              <input name="phone" type="tel" id="phone" placeholder="Напишите свой телефон" />
            </div>
            <div className="form-control">
              <label htmlFor="email">Email:</label>
              <input name="email" type="email" id="email" placeholder="Напишите свой Email" />
            </div>
            <div className="form-control">
              <label htmlFor="adres">Адрес:</label>
              <input name="address" type="text" id="adres" placeholder="Напишите свой адрес" />
            </div>
            <button type="submit">Отправить</button>
          </form>
        </div>

        <div className="product_nav">
          <a className="product_grey" href="#">acount</a>
          <span className="product_grey">\</span>
          <a className="product_grey" href="#">Gaming</a>
          <span className="product_grey">\</span>
          <a className="product_black" href="#">Havic HV G-92 Gamepad</a>
        </div>

        <div className="p_main">
          <div className="p_item_one">
            <img src="/img/p_one.png" alt="" /><br />
            <img src="/img/p_two.png" alt="" /><br />
            <img src="/img/p_three.png" alt="" /><br />
            <img src="/img/p_four.png" alt="" />
          </div>
          <div className="p_item_two">
            <img src="/img/p_main.png" alt="" />
          </div>
          <div className="p_item_three">
            <h2>Havic HV G-92 Gamepad</h2>
            <img className="p_star" src="/img/p_start.png" alt="" />
            <h3>$192.00</h3>
            <p>
              PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install &
              mess free removal Pressure sensitive.
            </p>
            <div className="p_line"></div>

            <div className="item_circle">
              <p>Colours:</p>
              <div className="circle_one"></div>
              <div className="circle_two"></div>
            </div>

            <div className="p_size">
              <p>Size:</p>
              <div className="p_size_item">XS</div>
              <div className="p_size_item">S</div>
              <div className="p_size_item_active">M</div>
              <div className="p_size_item">L</div>
              <div className="p_size_item">XL</div>
            </div>

            <div className="p_btn_buy">
              <div className="btn_buy_item">
                <div className="btn_minus" onClick={() => setQuantity((q) => Math.max(1, q - 1))} role="button">
                  <img src="/img/p_minus.png" alt="" />
                </div>
                <p>{quantity}</p>
                <div className="btn_plus" onClick={() => setQuantity((q) => q + 1)} role="button">
                  <img src="/img/p_plus.png" alt="" />
                </div>
              </div>
              <a className="btn_buy" href="#" onClick={(e) => { e.preventDefault(); setModalOpen(true); }}>
                Buy Now
              </a>
              <a className="btn_love" href="#">
                <img src="/img/p_love.png" alt="" />
              </a>
            </div>

            <div className="p_delif">
              <img src="/img/p_icon.png" alt="" />
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="block_products product_mar">
          <div className="after_item flex">
            <div className="item_all">
              <div className="item"></div>
              <h3>Related Item</h3>
            </div>
          </div>

          <div className="block_two_content">
            {RELATED_ITEMS.map((item, i) => (
              <div key={i} className="content_item">
                <div className="con_icons">
                  <a href="#"><img src="/img/icon_love.png" alt="" /></a><br />
                  <a href="#"><img src="/img/eye.png" alt="" /></a>
                </div>
                <img className="con_img" src={`/img/${item.img}`} alt="" />
                <div className="item_btn">
                  <a href="#">Add To Cart</a>
                </div>
                <h2>{item.title}</h2>
                <div className="con_price">
                  <span className="price_one">{item.price}</span>
                  {item.oldPrice && <span className="price_two">{item.oldPrice}</span>}
                </div>
                <img src="/img/stars_gamepad.png" alt="" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
