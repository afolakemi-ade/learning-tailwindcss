import React from "react";
import './Hero.css';

const Hero = () => {
  return (
    <div className="bg-white dark:bg-black text-chestnut dark:text-white">
      Dark mode is enabled;
      <div className="card">
        <div>
          <span className="inline-flex items-center justify-center rounded-md bg-indigo-500 p-2 shadow-lg">
            <svg className="h-6 w-6 stroke-white"></svg>
          </span>
        </div>
        <h3>Writes upside-down</h3>
        <p>
          The Zero Gravity Pen can be used to write in any orientation,
          including upside-down. It even works in outer space.
        </p>
        <button> Buy now </button>
      </div>
      <div className="mt-10 my-4 flex flex-col text-white ml-2">
        <label>
          <input type="checkbox" checked />
          Browser default
        </label>
        <label>
          <input type="checkbox" className="accent-pink-500" checked />
          Customized
        </label>
      </div>

      <p className="text-[min(10vw,70px)] flex-center">Something Nice!</p>
      <label className="my-4 block">
        <input type="file" className="block w-full text-sm text-slate-300 file:mr-4 file:rounded-full file:border-0 file:bg-violet-50 file:px-4 file:py-4 file:text-sm file:font-semibold file:text-violet-700 hover:file:bg-violet-100"/>
      </label>
      {/* highlighting with different color */}
      <div className="selection:bg-green-400 selection:text-white">
        <p>I love my mummy, she is so sweet. She cooks for me and take care of me. she <em>was</em> a teacher for over 14 yeats at Vinestar schools.</p>
      </div>
    </div>
  );
};
export default Hero;