import React from 'react';

// Unique feature labels (no duplicates)
const FEATURE_LABELS = [
  'Fast Shipping',
  'Free Shipping',
  'Secure Payment',
  'Online Order',
  'Money Back',
  'Save Money',
  'Support',
  'Promotions',
  'Secure Checkout',
  'Happy Sell',
  'F24/7 Support',
];

// Map each label to an image file located in public/img/features or other img folders.
// Prefer f1..f6 for first six features, then use other small images available in public/img.
const IMAGE_MAP = {
  'Fast Shipping': '/img/features/f1.png',
  'Free Shipping': '/img/features/f2.png',
  'Secure Payment': '/img/features/f3.png',
  'Online Order': '/img/features/f4.png',
  'Money Back': '/img/features/f5.png',
  'Save Money': '/img/features/f6.png',
  'Support': '/img/people/1.png',
  'Promotions': '/img/people/2.png',
  'Secure Checkout': '/img/pay/pay.png',
  'Happy Sell': '/img/people/3.png',
  'F24/7 Support': '/img/logo.png'
};

export default function Features() {
  return (
    <section id="feature" className="section-p1 feature-row">
      {FEATURE_LABELS.map((label) => {
        const imgSrc = IMAGE_MAP[label] || '/img/features/f1.png';
        return (
          <div className="fe-box" key={label}>
            <img src={imgSrc} alt={label} className="feature-img" />
            <h6>{label}</h6>
          </div>
        );
      })}
    </section>
  );
}
