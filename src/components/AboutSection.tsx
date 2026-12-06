import React from 'react';
import { Flower2, Gift, Palette } from 'lucide-react';
import './AboutSection.css';

const AboutSection: React.FC = () => {
  return (
    <section className="story-section" id="story">
      <div className="container">
        <div className="story-header">
          <span className="story-eyebrow">Why Handmade</span>
          <h2>Crafted Slowly, Gifted Warmly</h2>
          <p>
            Unlike factory-made knits, crochet can only ever be made by hand — one
            patient loop at a time. Every piece carries warmth, care, and a touch of
            botanical charm.
          </p>
        </div>

        <div className="story-cards">
          <div className="story-card">
            <div className="story-icon">
              <Palette size={22} />
            </div>
            <h3>Your Dream Palette</h3>
            <p>
              Love cream and forest green, or want soft pastels and teal? Tell us
              your favorite colors in the order form and we'll match the yarn for you.
            </p>
          </div>

          <div className="story-card">
            <div className="story-icon">
              <Flower2 size={22} />
            </div>
            <h3>Soft, Quality Yarns</h3>
            <p>
              We use gentle combed cotton, milk cotton, and plush chenille so every
              cardigan, bunny, and tote feels cozy and lasts for years.
            </p>
          </div>

          <div className="story-card">
            <div className="story-icon">
              <Gift size={22} />
            </div>
            <h3>Gift-Ready Packaging</h3>
            <p>
              Sending a surprise to someone special? Every order can include a
              handwritten note and dainty ribbon wrapping at no extra fuss.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

