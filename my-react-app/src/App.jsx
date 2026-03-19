import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Row from './components/Row';

function App() {
  // Data arrays mapped from your HTML classes
  const trendingNow = [
    { title: 'Wednesday', className: 'poster-1' },
    { title: 'The Crown', className: 'poster-2' },
    { title: 'Ozark', className: 'poster-3' },
    { title: 'Money Heist', className: 'poster-4' },
    { title: 'Squid Game', className: 'poster-5' },
    { title: 'Dark', className: 'poster-6' },
    { title: 'Bridgerton', className: 'poster-7' },
    { title: 'The Witcher', className: 'poster-8' },
  ];

  const netflixOriginals = [
    { title: 'House of Cards', className: 'poster-9' },
    { title: 'Orange Is the New Black', className: 'poster-10' },
    { title: 'Narcos', className: 'poster-11' },
    { title: 'Black Mirror', className: 'poster-12' },
    { title: 'The Umbrella Academy', className: 'poster-13' },
    { title: 'Mindhunter', className: 'poster-14' },
    { title: 'Russian Doll', className: 'poster-15' },
  ];

  const actionAdventure = [
    { title: 'Extraction', className: 'poster-16' },
    { title: 'The Old Guard', className: 'poster-17' },
    { title: '6 Underground', className: 'poster-18' },
    { title: 'Triple Frontier', className: 'poster-19' },
    { title: 'Bird Box', className: 'poster-20' },
    { title: 'The Platform', className: 'poster-21' },
    { title: 'Army of the Dead', className: 'poster-22' },
    { title: 'Red Notice', className: 'poster-23' },
  ];

  const comedies = [
    { title: 'The Good Place', className: 'poster-24' },
    { title: 'Space Force', className: 'poster-25' },
    { title: 'Dead to Me', className: 'poster-26' },
    { title: "Schitt's Creek", className: 'poster-27' },
    { title: 'Grace and Frankie', className: 'poster-28' },
    { title: 'The Office', className: 'poster-29' },
    { title: 'Friends', className: 'poster-30' },
    { title: 'Brooklyn Nine-Nine', className: 'poster-31' },
  ];

  const horrorMovies = [
    { title: 'The Haunting of Hill House', className: 'poster-32' },
    { title: "Gerald's Game", className: 'poster-33' },
    { title: 'Cam', className: 'poster-34' },
    { title: 'The Ritual', className: 'poster-35' },
    { title: 'Cargo', className: 'poster-36' },
    { title: 'The Perfection', className: 'poster-37' },
    { title: 'His House', className: 'poster-38' },
    { title: 'Fear Street', className: 'poster-39' },
  ];

  return (
    <>
      <Header />
      <Hero />
      <main className="content">
        <Row title="Trending Now" posters={trendingNow} />
        <Row title="Netflix Originals" posters={netflixOriginals} isLarge={true} />
        <Row title="Action & Adventure" posters={actionAdventure} />
        <Row title="Comedies" posters={comedies} />
        <Row title="Horror Movies" posters={horrorMovies} />
      </main>
    </>
  );
}

export default App;