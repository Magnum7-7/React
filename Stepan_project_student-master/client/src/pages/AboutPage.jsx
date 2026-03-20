import React from 'react';

const STATS = [
  { value: '10.5k', label: 'Sellers active our site' },
  { value: '33k', label: 'Monthly Product Sale' },
  { value: '45.5k', label: 'Customer active in our site' },
  { value: '25k', label: 'Annual gross sale in our site' },
];

const TEAM = [
  { name: 'Tom Cruise', role: 'Founder & Chairman', img: '/img/team_1.png' },
  { name: 'Emma Watson', role: 'Managing Director', img: '/img/team_2.png' },
  { name: 'Will Smith', role: 'Product Designer', img: '/img/team_3.png' },
];

const SERVICES = [
  {
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="#DB4444" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'FREE AND FAST DELIVERY',
    desc: 'Free delivery for all orders over $140',
  },
  {
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="#DB4444" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: '24/7 CUSTOMER SERVICE',
    desc: 'Friendly 24/7 customer support',
  },
  {
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="#DB4444" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'MONEY BACK GUARANTEE',
    desc: 'We return money within 30 days',
  },
];

export function AboutPage() {
  return (
    <div style={{ marginBottom: 140 }}>
      {/* Хлебные крошки */}
      <div className="container" style={{ paddingTop: 60, marginBottom: 80 }}>
        <div className="product_nav" style={{ marginTop: 0, marginBottom: 48 }}>
          <a className="product_grey" href="/">Home</a>
          <span className="product_grey"> / </span>
          <span className="product_black">About</span>
        </div>

        {/* Герой */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 280 }}>
            <h1 style={{ fontSize: 54, fontWeight: 700, lineHeight: 1.1, marginBottom: 32 }}>
              Our Story
            </h1>
            <p style={{ color: '#555', lineHeight: 1.8, marginBottom: 20 }}>
              Exclusive был основан в 2018 году с одной простой идеей — сделать шопинг удобным, честным
              и доступным для каждого. Начав как небольшой стартап в Дакке, мы выросли в одну из крупнейших
              онлайн-платформ Южной Азии с миллионами довольных покупателей.
            </p>
            <p style={{ color: '#555', lineHeight: 1.8, marginBottom: 20 }}>
              Мы верим, что качественные товары должны быть доступны без лишних наценок. Именно поэтому
              мы работаем напрямую с производителями и тысячами проверенных продавцов — чтобы вы всегда
              получали лучшую цену.
            </p>
            <p style={{ color: '#555', lineHeight: 1.8 }}>
              Сегодня Exclusive — это более 10 000 активных продавцов, 45 000 постоянных покупателей
              и команда из 200+ человек, которые каждый день работают ради вашего удобства.
            </p>
          </div>
          <div style={{ flex: 1, minWidth: 280 }}>
            <div style={{
              background: 'linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%)',
              borderRadius: 12,
              height: 400,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}>
              <img
                src="/img/five_left.jpg"
                alt="About Exclusive"
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 12 }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Статистика */}
      <div className="container">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 16,
          flexWrap: 'wrap',
          marginBottom: 100,
        }}>
          {STATS.map((stat, i) => (
            <div key={i} style={{
              flex: '1 1 180px',
              border: '1px solid #ddd',
              borderRadius: 8,
              padding: '32px 24px',
              textAlign: 'center',
              cursor: 'default',
              transition: 'background .3s, color .3s',
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#DB4444';
                e.currentTarget.querySelectorAll('*').forEach(el => el.style.color = '#fff');
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '';
                e.currentTarget.querySelectorAll('*').forEach(el => el.style.color = '');
              }}
            >
              <div style={{ fontSize: 36, fontWeight: 700, marginBottom: 8 }}>{stat.value}</div>
              <div style={{ color: '#555', fontSize: 14 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Команда */}
      <div className="container">
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 32,
          flexWrap: 'wrap',
          marginBottom: 100,
        }}>
          {TEAM.map((member, i) => (
            <div key={i} style={{ textAlign: 'center', width: 250 }}>
              <div style={{
                background: '#f5f5f5',
                borderRadius: 8,
                height: 280,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                marginBottom: 20,
                overflow: 'hidden',
              }}>
                <div style={{
                  width: 140,
                  height: 220,
                  background: 'linear-gradient(180deg, #ddd 0%, #bbb 100%)',
                  borderRadius: '50% 50% 0 0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <svg width="60" height="60" fill="#888" viewBox="0 0 24 24">
                    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                  </svg>
                </div>
              </div>
              <h3 style={{ fontWeight: 700, marginBottom: 4 }}>{member.name}</h3>
              <p style={{ color: '#777', fontSize: 14 }}>{member.role}</p>

              {/* Иконки соцсетей */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 12 }}>
                {['Twitter', 'Instagram', 'LinkedIn'].map((net) => (
                  <a key={net} href="#" style={{ color: '#333', textDecoration: 'none', fontSize: 13 }}>
                    {net[0]}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Сервисы */}
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'center', gap: 32, flexWrap: 'wrap' }}>
          {SERVICES.map((s, i) => (
            <div key={i} style={{ textAlign: 'center', width: 270 }}>
              <div style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                border: '8px solid #ddd',
                background: '#000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
              }}>
                {s.icon}
              </div>
              <h4 style={{ fontWeight: 700, marginBottom: 8 }}>{s.title}</h4>
              <p style={{ color: '#777', fontSize: 14 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
