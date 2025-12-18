import React from 'react';

export default function Contact() {
  return (
    <main>
      <section id="page-header">
        <h2>#let's talk</h2>
        <p>Leave a message, We love to hear from you!</p>
      </section>

      <section id="contact-details" className="section-p1">
        <div className="details">
          <span>GET IN TOUCH</span>
          <h2>Contact us Today</h2>
          <h3>Address</h3>
          <div>
            <li>
              <i className="fal fa-map"></i>
              <p>مصر</p>
            </li>
            <li>
              <i className="fal fa-phone"></i>
              <p>01558905021</p>
            </li>
            <li>
              <i className="fal fa-envelope"></i>
              <p>contact@thedeep.com</p>
            </li>
            <li>
              <i className="fal fa-clock"></i>
              <p>الإثنين إلى الجمعة: 9:00 صباحاً - 5:00 مساءً</p>
            </li>
          </div>
        </div>

        <div className="map">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3454.3505184836246!2d31.235959!3d30.044444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f5db55c8e8e8e8%3A0x8e8e8e8e8e8e8e8e!2s%E2%80%9D%D9%85%D8%B5%D8%B1%E2%80%9D!5e0!3m2!1sar!2seg!4v1234567890"
            width="600" height="450" style={{ border: 0 }} allowFullScreen="" loading="lazy"
          ></iframe>
        </div>
      </section>

      <section id="form-details" className="section-p1">
        <form>
          <span>LEAVE A MESSAGE</span>
          <h2>We'd love to hear from you</h2>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="E-mail" />
          <input type="text" placeholder="Subject" />
          <textarea rows="7" placeholder="Your Message"></textarea>
          <button className="normal">Submit</button>
        </form>

        <div className="people">
          <div>
            <img src="/img/people/1.png" alt="Customer" />
            <p><span>Ahmed Hassan</span> Customer Service Manager<br />Phone: +20 123 456 7890<br />Email: ahmed@thedeep.com</p>
          </div>
          <div>
            <img src="/img/people/2.png" alt="Support" />
            <p><span>Fatima Ali</span> Support Specialist<br />Phone: +20 123 456 7891<br />Email: fatima@thedeep.com</p>
          </div>
          <div>
            <img src="/img/people/3.png" alt="Manager" />
            <p><span>Mohamed Ibrahim</span> Store Manager<br />Phone: +20 123 456 7892<br />Email: ibrahim@thedeep.com</p>
          </div>
        </div>
      </section>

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
