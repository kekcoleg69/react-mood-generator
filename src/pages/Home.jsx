import React from "react";
import { Link } from "react-router-dom";
export default function Home() {
  return (
    <>
      <p>Приветствие</p>
      <Link to="/mood">
        <button onClick={() => {}}>Начать</button>
      </Link>
      <Link to="/about">
        <button onClick={() => {}}>Перейти в прочее</button>
      </Link>
    </>
  );
}
