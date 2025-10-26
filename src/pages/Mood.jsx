import React, { useState } from "react";
import { ContextMoods } from "../App";
import { useContext } from "react";
import Quote from "../components/mood/Quote";
import SelectMood from "../components/mood/SelectMood";
import { Link } from "react-router-dom";
export default function Mood() {
  const { moods } = useContext(ContextMoods);

  const [valueSelect, setValueSelect] = useState(
    JSON.parse(localStorage.getItem("mood")) || ""
  );
  const [colorMood, setColorMood] = useState(
    JSON.parse(localStorage.getItem("color")) || ""
  );
  const [quoteMood, setQuoteMood] = useState(
    JSON.parse(localStorage.getItem("quote")) || ""
  );

  function choiceMood() {
    const moodObj = moods.find((mood) => mood.name === valueSelect);
    if (!moodObj) return;
    let { quote, color } = moodObj;
    if (moodObj.name === "Я не знаю") {
      quote = moods[Math.floor(Math.random() * 5)].quote;
      color = moods[Math.floor(Math.random() * 5)].color;
    }

    setColorMood(color);
    setQuoteMood(quote);
    localStorage.setItem("color", JSON.stringify(color));
    localStorage.setItem("quote", JSON.stringify(quote));
    localStorage.setItem("mood", JSON.stringify(valueSelect));
  }
  return (
    <div>
      <Link to="/about">
        <button onClick={() => {}}>Перейти в прочее</button>
      </Link>
      <Link to="/">
        <button onClick={() => {}}>Перейти на главную</button>
      </Link>
      <SelectMood
        valueSelect={valueSelect}
        setValueSelect={setValueSelect}
        choiceMood={choiceMood}
      />

      {colorMood && quoteMood ? (
        <Quote colorMood={colorMood} quoteMood={quoteMood} />
      ) : null}
    </div>
  );
}
