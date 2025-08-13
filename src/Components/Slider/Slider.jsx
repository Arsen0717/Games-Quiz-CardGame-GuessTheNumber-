import  { useState} from 'react';
const slides = [
  { id: 1, text: "1" },
  { id: 2, text: "2" },
  { id: 3, text: "3" },
];

const Slider = () => {
  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex(index === 0 ? slides.length -1 : index - 1);
  };

  const nextSlide = () => {
    setIndex(index === slides.length -1 ? 0 : index + 1);
  };

  return (
    <div className="slider">
      <button onClick={prevSlide}>‹</button>
      <div className="slide">{slides[index].text}</div>
      <button onClick={nextSlide}>›</button>
    </div>
  );
};

export default Slider;
