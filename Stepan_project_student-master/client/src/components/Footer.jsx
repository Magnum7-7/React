import React from 'react';

export function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer_all">
          <div className="footer_item">
            <h2>Exclusive</h2>
            <h3>Subscribe</h3>
            <p>Get 10% off your first order</p>
            <input type="text" placeholder="Enter your email" />
            <a href="#"><img className="f_send" src="/img/icon-send.png" alt="" /></a>
          </div>

          <div className="footer_item">
            <h2>Support</h2>
            <p>111 Bijoy sarani, Dhaka, <br /> DH 1515, Bangladesh.</p>
            <a href="mailto:exclusive@gmail.com">exclusive@gmail.com</a> <br /> <br />
            <a href="tel:+88015-88888-9999">+88015-88888-9999</a>
          </div>

          <div className="footer_item">
            <h2>Account</h2>
            <a href="#">My Account</a> <br /> <br />
            <a href="#">Login / Register</a> <br /> <br />
            <a href="#">Cart</a> <br /> <br />
            <a href="#">Wishlist</a> <br /> <br />
            <a href="#">Shop</a> <br /> <br />
          </div>

          <div className="footer_item">
            <h2>Quick Link</h2>
            <a href="#">Privacy Policy</a> <br /> <br />
            <a href="#">Terms Of Use</a> <br /> <br />
            <a href="#">FAQ</a> <br /> <br />
            <a href="#">Contact</a> <br /> <br />
          </div>

          <div className="footer_item">
            <h2>Download App</h2>
            <span>Save $3 with App New User Only</span> <br /> <br />
            <img src="/img/qr.png" alt="" /> <br /> <br />
            <img src="/img/f_contact.png" alt="" />
          </div>
        </div>
      </div>

      <div className="footer_opir">
        <p>Ⓒ Copyright Rimel 2022. All right reserved</p>
      </div>
    </footer>
  );
}
