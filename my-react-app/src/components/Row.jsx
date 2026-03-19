import React, { useRef } from 'react';

const Row = ({ title, posters, isLarge }) => {
  const rowRef = useRef(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e) => {
    isDown.current = true;
    startX.current = e.pageX - rowRef.current.offsetLeft;
    scrollLeft.current = rowRef.current.scrollLeft;
  };

  const handleMouseLeave = () => {
    isDown.current = false;
  };

  const handleMouseUp = () => {
    isDown.current = false;
  };

  const handleMouseMove = (e) => {
    if (!isDown.current) return;
    e.preventDefault();
    const x = e.pageX - rowRef.current.offsetLeft;
    const walk = (x - startX.current) * 2;
    rowRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const handlePosterClick = (movieTitle) => {
    alert('You clicked on: ' + movieTitle);
  };

  return (
    <div className="row">
      <h2 className="row-title">{title}</h2>
      <div
        className="row-posters"
        ref={rowRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
      >
        {posters.map((poster, index) => (
          <div
            key={index}
            className={`poster ${poster.className} ${isLarge ? 'poster-large' : ''}`}
            onClick={() => handlePosterClick(poster.title)}
          >
            <div className="poster-title">{poster.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Row;