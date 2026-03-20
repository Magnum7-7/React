import React, { useState } from 'react';

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="container" style={{ margin: '60px auto 140px' }}>
      <div className="product_nav" style={{ marginTop: 0, marginBottom: 40 }}>
        <a className="product_grey" href="/">Home</a>
        <span className="product_grey"> / </span>
        <span className="product_black">Contact</span>
      </div>

      <div style={{ display: 'flex', gap: 30, flexWrap: 'wrap' }}>
        {/* Левая панель */}
        <div style={{
          width: 270,
          border: '1px solid #ddd',
          borderRadius: 8,
          padding: '40px 32px',
          flexShrink: 0,
        }}>
          <div style={{ marginBottom: 32 }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: '#DB4444', display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginRight: 12,
              }}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="#fff" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
                </svg>
              </div>
              <strong>Call To Us</strong>
            </div>
            <p style={{ color: '#444', marginBottom: 8 }}>We are available 24/7, 7 days a week.</p>
            <p style={{ color: '#444' }}>Phone: +88015-88888-9999</p>
          </div>

          <hr style={{ borderColor: '#eee', marginBottom: 32 }} />

          <div>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: '#DB4444', display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginRight: 12,
              }}>
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="#fff" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <strong>Write To Us</strong>
            </div>
            <p style={{ color: '#444', marginBottom: 8 }}>Fill out our form and we will contact you within 24 hours.</p>
            <p style={{ color: '#444', marginBottom: 4 }}>Emails: customer@exclusive.com</p>
            <p style={{ color: '#444' }}>Emails: support@exclusive.com</p>
          </div>
        </div>

        {/* Правая панель — форма */}
        <div style={{
          flex: 1,
          minWidth: 280,
          border: '1px solid #ddd',
          borderRadius: 8,
          padding: '40px 32px',
          boxShadow: '0 2px 16px rgba(0,0,0,.06)',
        }}>
          {sent ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <h2 style={{ color: '#DB4444', marginBottom: 16 }}>Сообщение отправлено!</h2>
              <p style={{ color: '#555' }}>Мы свяжемся с вами в течение 24 часов.</p>
              <button
                onClick={() => setSent(false)}
                style={{
                  marginTop: 24, padding: '12px 36px',
                  background: '#DB4444', color: '#fff',
                  border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 15,
                }}
              >
                Отправить ещё
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'flex', gap: 16, marginBottom: 16, flexWrap: 'wrap' }}>
                <input
                  name="name"
                  type="text"
                  placeholder="Your Name *"
                  required
                  value={form.name}
                  onChange={handleChange}
                  style={inputStyle}
                />
                <input
                  name="email"
                  type="email"
                  placeholder="Your Email *"
                  required
                  value={form.email}
                  onChange={handleChange}
                  style={inputStyle}
                />
                <input
                  name="phone"
                  type="tel"
                  placeholder="Your Phone *"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  style={inputStyle}
                />
              </div>

              <textarea
                name="message"
                placeholder="Your Message"
                rows={8}
                value={form.message}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  background: '#f5f5f5',
                  border: 'none',
                  borderRadius: 4,
                  fontSize: 14,
                  fontFamily: 'inherit',
                  resize: 'vertical',
                  marginBottom: 24,
                  outline: 'none',
                }}
              />

              <div style={{ textAlign: 'right' }}>
                <button
                  type="submit"
                  style={{
                    padding: '16px 48px',
                    background: '#DB4444',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 4,
                    fontSize: 16,
                    cursor: 'pointer',
                    transition: 'background .3s',
                    fontFamily: 'inherit',
                  }}
                >
                  Send Message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  flex: '1 1 180px',
  padding: '14px 16px',
  background: '#f5f5f5',
  border: 'none',
  borderRadius: 4,
  fontSize: 14,
  fontFamily: 'inherit',
  outline: 'none',
};
