import React from 'react';

export default function ClassicDesign() {
  return (
    <div style={{fontFamily: 'Arial, sans-serif', padding: '20px', backgroundColor: '#111', color: '#fff'}}>
      <header style={{borderBottom: '1px solid #444', padding: '10px 0', marginBottom: '20px'}}>
        <h1 style={{color:'#FFD700'}}>Alex Tech</h1>
      </header>
      <section style={{marginBottom:'20px'}}>
        <h2 style={{color:'#FFD700'}}>نبني المستقبل بثقة</h2>
        <p>خدمات مقاولات متكاملة بمعايير جودة عالمية</p>
      </section>
      <section style={{marginBottom:'20px'}}>
        <h2 style={{color:'#FFD700'}}>عن الشركة</h2>
        <p>شركة Alex Tech متخصصة في تقديم حلول المقاولات العامة والهندسية.</p>
      </section>
      <footer style={{borderTop: '1px solid #444', padding: '10px', marginTop:'20px', textAlign:'center', color:'#aaa'}}>
        © 2025 Alex Tech - جميع الحقوق محفوظة
      </footer>
    </div>
  );
}