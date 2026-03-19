import React from 'react';

const Hero = () => {
  const handlePlayClick = () => {
    alert('Playing Stranger Things...');
  };

  const handleInfoClick = () => {
    alert('More info about Stranger Things');
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Stranger Things</h1>
        <p className="hero-description">
          When a young boy vanishes, a small town uncovers a mystery involving
          secret experiments, terrifying supernatural forces, and one strange
          little girl.
        </p>
        <div className="hero-buttons">
          <button className="btn btn-play" onClick={handlePlayClick}>
            ▶ Play
          </button>
          <button className="btn btn-info" onClick={handleInfoClick}>
            ℹ More Info
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;