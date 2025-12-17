import React from 'react';

export default function About() {
  return (
    <main>
      <section id="page-header">
        <h2>#KnowUs</h2>
        <p>Learn more about us</p>
      </section>

      <section id="about-head" className="section-p1">
        <img src="/img/about/a6.jpg" alt="About Us" />
        <div>
          <h2>Who We Are?</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
          <abbr title="Explanation">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</abbr>
          <br /><br />
          <mark>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</mark>
        </div>
      </section>

      {/* features removed per request */}

      <section id="newsletter" className="section-p1 section-m1">
        <div className="newstext">
          <h4>اشترك في النشرة الإخبارية</h4>
          <p>احصل على تحديثات البريد الإلكتروني حول أحدث متجرنا و <span>عروض خاصة.</span></p>
        </div>
        <div className="form">
          <input type="text" placeholder="عنوان بريدك الإلكتروني" />
          <button className="normal">اشترك</button>
        </div>
      </section>
    </main>
  );
}
