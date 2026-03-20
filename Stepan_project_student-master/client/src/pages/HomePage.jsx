import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

function useFlashSlider() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const slides = container.querySelectorAll('.content_item_slide');
    if (!slides.length) return;
    const count = slides.length;
    let widthSlide = slides[0].offsetWidth + 10;
    let step = 0;

    const update = () => {
      slides.forEach((el) => {
        el.style.transform = `translateX(${step}px)`;
      });
    };

    const handleLeft = () => {
      if (step >= 0) return;
      step += widthSlide;
      update();
    };
    const handleRight = () => {
      const visible = Math.floor(container.offsetWidth / widthSlide);
      const hidden = count - visible + step / widthSlide;
      if (hidden <= 1) return;
      step -= widthSlide;
      update();
    };

    const twoMain = container.closest('.two_main');
    const left = twoMain?.querySelector('.slide_left');
    const right = twoMain?.querySelector('.slide_right');
    left?.addEventListener('click', handleLeft);
    right?.addEventListener('click', handleRight);

    const onResize = () => {
      widthSlide = slides[0].offsetWidth + 10;
      update();
    };
    window.addEventListener('resize', onResize);

    return () => {
      left?.removeEventListener('click', handleLeft);
      right?.removeEventListener('click', handleRight);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return containerRef;
}

const FLASH_ITEMS = [
  { discount: '-40%', img: 'gamepad.png', title: 'HAVIT HV-G92 Gamepad', price: '$120', oldPrice: '$160' },
  { discount: '-35%', img: 'clava.png', title: 'AK-900 Wired Keyboard', price: '$720', oldPrice: '$160' },
  { discount: '-35%', img: 'clava.png', title: 'AK-900 Wired Keyboard', price: '$720', oldPrice: '$160' },
  { discount: '-35%', img: 'clava.png', title: 'AK-900 Wired Keyboard', price: '$720', oldPrice: '$160' },
  { discount: '-30%', img: 'monik.png', title: 'IPS LCD Gaming', price: '$130', oldPrice: '$160' },
  { discount: '-25%', img: 'stul.png', title: 'S-Series Comfort Chair', price: '$320', oldPrice: '$160' },
  { discount: '-25%', img: 'stul.png', title: 'S-Series Comfort Chair', price: '$320', oldPrice: '$160' },
  { discount: '-25%', img: 'stul.png', title: 'S-Series Comfort Chair', price: '$320', oldPrice: '$160' },
];

const CATEGORIES = [
  { img: 'cat_phone.png', name: 'Phones' },
  { img: 'cat_pc.png', name: 'Computers' },
  { img: 'cat_watch.png', name: 'SmartWatch' },
  { img: 'cat_cam.png', name: 'Camera' },
  { img: 'cat_head.png', name: 'HeadPhones' },
  { img: 'cat_game.png', name: 'Gaming' },
];

const BEST_SELLING = [
  { img: 'coat.png', title: 'The north coat', price: '$260', oldPrice: '$360' },
  { img: 'bag.png', title: 'Gucci duffle bag', price: '$960', oldPrice: '$1160' },
  { img: 'cooler.png', title: 'RGB liquid CPU Cooler', price: '$160', oldPrice: '$170' },
  { img: 'bookself.png', title: 'Small BookSelf', price: '$320', oldPrice: null },
];

export function HomePage() {
  const sliderRef = useFlashSlider();
  return (
    <>
      <div className="block_one">
        <div className="container">
          <div className="one_content_all">
            <div className="one_content_left">
              <div className="one_content_left_btn">
                <a className="left_btn_active" href="#">Woman's Fashion <img src="/img/right.png" alt="" /></a>
                <a className="left_btn_active" href="#">Men's Fashion <img src="/img/right.png" alt="" /></a>
                <a href="#">Electronics</a>
                <a href="#">Home & Lifestyle</a>
                <a href="#">Medicine</a>
                <a href="#">Sports & Outdoor</a>
                <a href="#">Baby's & Toys</a>
                <a href="#">Groceries & Pets</a>
                <a href="#">Health & Beauty</a>
              </div>
            </div>
            <div className="one_content_right">
              <div className="one_right_block">
                <div className="one_right_block_left">
                  <img className="iphone" src="/img/iphone_14.png" alt="" />
                  <h2>Up to 10% <br /> off Voucher</h2>
                  <a href="#"><span>Shop Now</span> <img src="/img/right_white.png" alt="" /></a>
                </div>
                <div className="one_right_block_right">
                  <img src="/img/iphone.png" alt="" />
                </div>
              </div>
              <div className="iphone_slide_block">
                <img className="iphone_slide" src="/img/iphone_slide.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="block_two">
        <div className="container">
          <div className="after_item">
            <div className="item_all">
              <div className="item"></div>
              <h3>Today's</h3>
            </div>
            <div className="title_item">
              <h2>Flash Sales</h2>
              <div className="time_all">
                <div className="time_item">
                  <p>Days</p>
                  <h2>03</h2>
                </div>
                <span>:</span>
                <div className="time_item">
                  <p>Hours</p>
                  <h2>23</h2>
                </div>
                <span>:</span>
                <div className="time_item">
                  <p>Minutes</p>
                  <h2>19</h2>
                </div>
                <span>:</span>
                <div className="time_item">
                  <p>Seconds</p>
                  <h2>56</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="two_main">
            <div className="btns_slide">
              <img className="slide_left" src="/img/btn_slide.png" alt="" />
              <img className="slide_right" src="/img/btn_slide.png" alt="" />
            </div>

            <div ref={sliderRef} className="block_two_content_slide">
              {FLASH_ITEMS.map((item, i) => (
                <div key={i} className="content_item_slide">
                  <div className="con_discount_slide">{item.discount}</div>
                  <div className="con_icons_slide">
                    <a href="#"><img src="/img/icon_love.png" alt="" /></a><br />
                    <a href="#"><img src="/img/eye.png" alt="" /></a>
                  </div>
                  <img className="con_img_slide" src={`/img/${item.img}`} alt="" />
                  <div className="item_btn_slide">
                    <Link to="/product">Add To Cart</Link>
                  </div>
                  <h2>{item.title}</h2>
                  <div className="con_price_slide">
                    <span className="price_one_slide">{item.price}</span>
                    <span className="price_two_slide">{item.oldPrice}</span>
                  </div>
                  <img src="/img/stars_gamepad.png" alt="" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="one_btn">
          <Link to="/category">View All Products</Link>
        </div>
      </div>

      <div className="block_three">
        <div className="container">
          <div className="line"></div>
          <div className="after_item item_ab">
            <div className="item_all">
              <div className="item"></div>
              <h3>Categories</h3>
            </div>
            <div className="title_item">
              <h2>Browse By Category</h2>
            </div>
            <div className="after_item_btn">
              <a href="#"><img src="/img/left.png" alt="" /></a>
              <a href="#"><img src="/img/right.png" alt="" /></a>
            </div>
          </div>

          <div className="three_all">
            {CATEGORIES.map((cat, i) => (
              <div key={i} className="three_item">
                <img src={`/img/${cat.img}`} alt="" />
                <p>{cat.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="line"></div>
        <div className="block_products">
          <div className="after_item flex">
            <div>
              <div className="item_all">
                <div className="item"></div>
                <h3>This Month</h3>
              </div>
              <div className="title_item">
                <h2>Best Selling Products</h2>
              </div>
            </div>
            <div className="product_btn">
              <a href="#">View All</a>
            </div>
          </div>

          <div className="block_two_content">
            {BEST_SELLING.map((item, i) => (
              <div key={i} className="content_item">
                <div className="con_icons">
                  <a href="#"><img src="/img/icon_love.png" alt="" /></a><br />
                  <a href="#"><img src="/img/eye.png" alt="" /></a>
                </div>
                <img className="con_img" src={`/img/${item.img}`} alt="" />
                <div className="item_btn">
                  <Link to="/product">Add To Cart</Link>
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

      <div className="block_four">
        <div className="container">
          <div className="four_all">
            <div className="four_item">
              <p>Categories</p>
              <h2>Enhance Your <br /> Music Experience</h2>
              <img src="/img/four_items.png" alt="" /><br /><br /><br /><br />
              <a href="#">Buy Now!</a>
            </div>
            <div className="four_item">
              <img className="boombox" src="/img/four_boombox.png" alt="" />
            </div>
          </div>
        </div>
      </div>

      <div className="block_five">
        <div className="container">
          <div className="after_item item_ab">
            <div className="item_all">
              <div className="item"></div>
              <h3>Featured</h3>
            </div>
            <div className="title_item">
              <h2>New Arrival</h2>
            </div>
            <div className="after_item_btn"></div>
          </div>

          <div className="five_all">
            <div className="five_left">
              <h2>PlayStation 5</h2>
              <p>Black and White version of the PS5 <br /> coming out on sale.</p>
              <a href="#">Shop Now</a>
            </div>
            <div className="five_right">
              <div className="five_r_one">
                <h2>Women's Collections</h2>
                <p>Featured woman collections that <br /> give you another vibe.</p>
                <a href="#">Shop Now</a>
              </div>
              <div className="five_r_all">
                <div className="five_r_two">
                  <h2>Speakers</h2>
                  <p>Amazon wireless speakers</p>
                  <a href="#">Shop Now</a>
                </div>
                <div className="five_r_three">
                  <h2>Perfume</h2>
                  <p>GUCCI INTENSE OUD EDP</p>
                  <a href="#">Shop Now</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="block-six">
        <div className="container">
          <div className="six_all">
            <div className="six_item">
              <img src="/img/Services.png" alt="" />
              <h2>FREE AND FAST DELIVERY</h2>
              <p>Free delivery for all orders over $140</p>
            </div>
            <div className="six_item">
              <img src="/img/icon_audio.png" alt="" />
              <h2>24/7 CUSTOMER SERVICE</h2>
              <p>Friendly 24/7 customer support</p>
            </div>
            <div className="six_item">
              <img src="/img/securiti.png" alt="" />
              <h2>MONEY BACK GUARANTEE</h2>
              <p>We reurn money within 30 days</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
