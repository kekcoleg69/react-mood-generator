import React, { useEffect } from "react";
import { useContext } from "react";
import { ContextMoods } from "../../App";
import Option from "./Option";

export default function SelectMood({
  valueSelect,
  setValueSelect,
  choiceMood,
}) {
  const { moods } = useContext(ContextMoods);
  useEffect(() => {
    choiceMood();
  }, [valueSelect]);
  return (
    <select
      value={valueSelect}
      onChange={(evt) => {
        setValueSelect(evt.target.value);
      }}
    >
      {moods.map((mood) => {
        return (
          <Option value={mood.name} key={mood.name}>
            {mood.name}
          </Option>
        );
      })}
    </select>
  );
}
