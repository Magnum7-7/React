import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export function ProductCard({ images, title, price, oldPrice, withSlider = false }) {
  const [step, setStep] = useState(0);
  const count = images?.length || 1;

  const goLeft = (e) => {
    e.stopPropagation();
    setStep((s) => (s > 0 ? s - 1 : s));
  };
  const goRight = (e) => {
    e.stopPropagation();
    setStep((s) => (s < count - 1 ? s + 1 : s));
  };

  const transform = -step * 100;

  return (
    <div className="content_item" data-step={step + 1} data-transform={transform}>
      {withSlider && (
        <div className="btn_slide_product">
          <img className="prod_btn_slide_left" src="/img/btn_slide.png" alt="" onClick={goLeft} role="button" />
          <img className="prod_btn_slide_right" src="/img/btn_slide.png" alt="" onClick={goRight} role="button" />
        </div>
      )}
      <div className="con_icons">
        <a href="#"><img src="/img/icon_love.png" alt="" /></a><br />
        <a href="#"><img src="/img/eye.png" alt="" /></a>
      </div>
      <div className="con_i_imgs">
        {(images || ['/img/gucci.png']).map((img, i) => (
          <div key={i} style={{ transform: `translateX(${transform}%)` }}>
            <img className="con_img" src={img.startsWith('/') ? img : `/img/${img}`} alt="" />
          </div>
        ))}
      </div>
      <div className="item_btn">
        <Link to="/product">Add To Cart</Link>
      </div>
      <h2>{title}</h2>
      <div className="con_price">
        <span className="price_one">{price}</span>
        {oldPrice && <span className="price_two">{oldPrice}</span>}
      </div>
      <img src="/img/stars_gamepad.png" alt="" />
    </div>
  );
}
