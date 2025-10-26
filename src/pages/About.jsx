import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div>
      <Link to="/">
        <button onClick={() => {}}>Перейти на главную</button>
      </Link>
      <Link to="/mood">
        <button onClick={() => {}}>Перейти к генератору цитат</button>
      </Link>
      <p>About</p>
    </div>
  );
}
