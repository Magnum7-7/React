import React from 'react';
import { ProductCard } from '../components/ProductCard.jsx';

const WISHLIST_ITEMS = [
  { images: ['gucci.png', 'bag_2.jpg', 'bag_3.png'], title: 'Gucci duffle bag', price: '$260', oldPrice: '$360' },
  { images: ['rgb.png', 'rgb_2.png', 'rgb_3.png'], title: 'RGB liquid CPU Cooler', price: '$960', oldPrice: '$1160' },
  { images: ['gamepad.png', 'gamepad_2.png', 'gamepad_3.png'], title: 'GP11 Shooter USB', price: '$160', oldPrice: '$170' },
  { images: ['jacket.png', 'jacket_2.png', 'jacket_3.png'], title: 'Quilted Satin Jacket', price: '$320', oldPrice: null },
];

const JUST_FOR_YOU_ITEMS = [
  { images: ['assus.png', 'assus_2.png', 'assus_3.png'], title: 'ASUS FHD Gaming Laptop', price: '$260', oldPrice: '$360' },
  { images: ['monik.png', 'monik_2.png', 'monik_3.png'], title: 'IPS LCD Gaming Monitor', price: '$960', oldPrice: '$1160' },
  { images: ['gamepad_new_1.png', 'gamepad_new_2.png', 'gamepad_new_3.png'], title: 'HAVIT HV-G92 Gamepad', price: '$160', oldPrice: '$170' },
  { images: ['clava.png', 'clava_2.png', 'clava_3.png'], title: 'AK-900 Wired Keyboard', price: '$320', oldPrice: null },
];

export function CategoryPage() {
  return (
    <div className="container">
      <div className="block_products product_mar">
        <div className="after_item flex">
          <div>
            <div className="title_item">
              <h2>Wishlist (4)</h2>
            </div>
          </div>
          <div className="product_btn_cat">
            <a href="#">Move All To Bag</a>
          </div>
        </div>

        <div className="block_two_content">
          {WISHLIST_ITEMS.map((item, i) => (
            <ProductCard
              key={i}
              images={item.images.map((img) => `/img/${img}`)}
              title={item.title}
              price={item.price}
              oldPrice={item.oldPrice}
              withSlider
            />
          ))}
        </div>
      </div>

      <div className="block_products product_mar">
        <div className="after_item flex">
          <div>
            <div className="title_item">
              <h2>Just For You</h2>
            </div>
          </div>
          <div className="product_btn_cat">
            <a href="#">See All</a>
          </div>
        </div>

        <div className="block_two_content">
          {JUST_FOR_YOU_ITEMS.map((item, i) => (
            <ProductCard
              key={i}
              images={item.images.map((img) => `/img/${img}`)}
              title={item.title}
              price={item.price}
              oldPrice={item.oldPrice}
              withSlider
            />
          ))}
        </div>
      </div>
    </div>
  );
}
