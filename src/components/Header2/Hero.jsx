import React, { use } from "react";
const Hero = ({ gallery, onSelect }) => {
  const images = use(gallery);
  return (
    <>
      <div>
        <h1 className="text-center font-bold text-[35px] my-6 text-primary">
          What We Organize?
        </h1>
        <p className="font-normal text-center my-4 text-primary">
          Have a simple look on our events!
        </p>
      </div>
      {
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
          {images.map((img) => (
            <div
              key={img.id}
              className="image-card"
              onClick={() => onSelect(img)}
            >
              <img src={img.url} alt={img.title} />
            </div>
          ))}
        </div>
      }
    </>
  );
};

export default Hero;
