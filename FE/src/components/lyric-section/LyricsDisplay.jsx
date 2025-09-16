// src/components/LyricsDisplay.jsx
import React, { useEffect, useState } from "react";
import Mer_Lyrics from "../../song/Mer_Lyrics";
("../song/Lyrics");

function LyricsDisplay({ currentTime }) {
  const [activeLine, setActiveLine] = useState(0);

  useEffect(() => {
    const index = Mer_Lyrics.findIndex((line, i) => {
      const nextTime = Mer_Lyrics[i + 1]?.time ?? Infinity;
      return currentTime >= line.time && currentTime < nextTime;
    });

    if (index !== -1 && index !== activeLine) {
      setActiveLine(index);
    }
  }, [currentTime]);

  return (
    <div className="text-lg space-y-2 mt-4">
      {Mer_Lyrics.map((line, index) => (
        <p
          key={index}
          className={
            index === activeLine
              ? "text-pink-600 font-semibold"
              : "text-gray-600"
          }
        >
          {line.text}
        </p>
      ))}
    </div>
  );
}

export default LyricsDisplay;
