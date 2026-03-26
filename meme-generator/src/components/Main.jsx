import { useState, useEffect } from "react";

export default function Main() {
  const [meme, setMeme] = useState({
    topText: "One does not simply",
    bottomText: "Walk into mordor",
    imageUrl: "http://i.imgflip.com/1bij.jpg",
    fontSize: 32,
    fontColor: "#ffffff",
  });

  const [topTextPosition, setTopTextPosition] = useState({
    x: 50,
    y: 10,
  });

  const [bottomTextPosition, setBottomTextPosition] = useState({
    x: 50,
    y: 90,
  })

  const [allMemes, setAllMemes] = useState([]);

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then((res) => res.json())
      .then((data) => setAllMemes(data.data.memes));
  }, []);

  function handleChange(event) {
    const { value, name } = event.currentTarget;
    setMeme((prevMeme) => ({
      ...prevMeme,
      [name]: value,
    }));
  }

  function getMemeImage() {
    const randomMeme = Math.floor(Math.random() * allMemes.length);
    setMeme((prevMeme) => ({
      ...prevMeme,
      imageUrl: allMemes[randomMeme].url,
    }));
  }

  function handleFontSizeChange(event) {
    const { value } = event.currentTarget;
    setMeme((prevMeme) => ({
      ...prevMeme,
      fontSize: value,
    }));
  }

  function handleFontColorChange(event) {
    const { value } = event.currentTarget;
    setMeme((prevMeme) => ({
      ...prevMeme,
      fontColor: value,
    }));
  }

  function handleTopTextPositionChange(event) {
    const { name, value } = event.currentTarget;
    setTopTextPosition((prevPosition) => ({
      ...prevPosition,
      [name]: value,
    }));
  }

  function handleBottomTextPositionChange(event) {
    const { name, value } = event.currentTarget;
    setBottomTextPosition((prevPosition) => ({
      ...prevPosition,
      [name]: value,
    }));
  }

  const topTextStyles = {
    fontSize: `clamp(16px, ${meme.fontSize}px, 72px)`,
    color: `${meme.fontColor}`,
    left: `${topTextPosition.x}%`,
    top: `${topTextPosition.y}%`,
    transform: "translate(-50%, -50%)"
  }

  const bottomTextStyles = {
    fontSize: `clamp(14px, ${meme.fontSize}px, 60px)`,
    color: `${meme.fontColor}`,
    left: `${bottomTextPosition.x}%`,
    top: `${bottomTextPosition.y}%`,
    transform: "translate(-50%, -50%)"
  }

  return (
    <main>
      <div className="form">
        <label>
          Top Text
          <input
            type="text"
            placeholder="One does not simply"
            name="topText"
            onChange={handleChange}
            value={meme.topText}
          />
        </label>

        <label>
          Bottom Text
          <input
            type="text"
            placeholder="Walk into Mordor"
            name="bottomText"
            onChange={handleChange}
            value={meme.bottomText}
          />
        </label>

        <button onClick={getMemeImage}>Get a new meme image 🖼</button>
      </div>
      <div className="meme">
        <img src={meme.imageUrl} />
        <span className="top" style={topTextStyles}>
          {meme.topText}
        </span>
        <span className="bottom" style={bottomTextStyles}>
          {meme.bottomText}
        </span>
      </div>

      <div className="controls">
        <div className="font-size-color">
          <label>
            Font Size
            <input
              type="range"
              min="14"
              max="50"
              value={meme.fontSize}
              onChange={handleFontSizeChange}
            />
          </label>

          <label>
            Font Color
            <input
              type="color"
              value={meme.fontColor}
              onChange={handleFontColorChange}
            />
          </label>
        </div>

        <div className="top-text-position-controls">
          <label>
            Top Text Position (x-axis)
            <input
              type="range" 
              min="25"
              max="80"
              name="x"
              value={topTextPosition.x}
              onChange={handleTopTextPositionChange}
            />
          </label>

          <label>
            Top Text Position (y-axis)
            <input
              type="range" 
              min="5"
              max="100"
              name="y"
              value={topTextPosition.y}
              onChange={handleTopTextPositionChange}
            />
          </label>
        </div>

        <div className="bottom-text-position-controls">
          <label>
            Bottom Text Position (x-axis)
            <input
              type="range" 
              min="25"
              max="80"
              name="x"
              value={bottomTextPosition.x}
              onChange={handleBottomTextPositionChange}
            />
          </label>

          <label>
            Bottom Text Position (y-axis)
            <input
              type="range" 
              min="25"
              max="100"
              name="y"
              value={bottomTextPosition.y}
              onChange={handleBottomTextPositionChange}
            />
          </label>
        </div>

      </div>
    </main>
  );
}
