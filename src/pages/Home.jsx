import React, { useState } from "react";
import Header from "../components/Header/Header";
import Hero from "../components/Header2/Hero";
const images = fetch("/public/gallery.json").then((res) => res.json());
const Home = () => {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <Header />
      <Hero gallery={images} onSelect={setSelected} />
      {selected && (
        <div className="modal" onClick={() => setSelected(null)}>
          <img src={selected.url} alt={selected.title} />
        </div>
      )}
    </>
  );
};

export default Home;
