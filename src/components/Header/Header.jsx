import React from "react";

const Header = () => {
  return (
    <>
      <div className="flex flex-col md:flex-row mt-6">
        <div className="relative">
          <div className="lefty flex justify-center items-center md:h-[80vh] lg:h-[70vh] w-[95%] mx-auto">
            <div>
              <h2 className="font-bold text-[40px] md:text-[50px] lg:text-[60px] text-[#2F4057] text-start">
                Let cleanliness <br /> start from me
              </h2>
              <p className="text-lg mt-8 mb-7">
                Empowering movements, organizations, and individuals to raise
                their voices, take meaningful action, and stand united in the
                fight for justice, equality, and lasting change.
              </p>
              <div>
                <button className="abs_btn mr-3">Join The Movement</button>
                <button className="learn">Learn More</button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex w-[100%]"></div>
      </div>
    </>
  );
};

export default Header;
