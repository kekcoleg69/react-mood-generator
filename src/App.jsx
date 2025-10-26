import { Route, Routes, Link } from "react-router-dom";
import About from "./pages/About";
import Home from "./pages/Home";
import Mood from "./pages/Mood";
import { createContext } from "react";
import Theme from "./components/Theme";

export const ContextMoods = createContext();
function App() {
  const moods = [
    { id: 1, name: "Радость", color: "#ffe16b", quote: "Счастье внутри тебя!" },
    {
      id: 2,
      name: "Грусть",
      color: "#9bb0ff",
      quote: "Грусть — тень счастья.",
    },
    { id: 3, name: "Энергия", color: "#98ff98", quote: "Действуй! Мир ждёт!" },
    {
      id: 4,
      name: "Спокойствие",
      color: "#b6f0ff",
      quote: "Дыши. Всё хорошо.",
    },
    { id: 5, name: "Усталость", color: "#c9c9c9", quote: "Ты заслужил отдых." },
    {
      id: 6,
      name: "Я не знаю",
      color: "",
      quote: "",
    },
  ];
  return (
    <ContextMoods.Provider value={{ moods }}>
      <div>
        <Theme />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/mood" element={<Mood />}></Route>
        </Routes>
      </div>
    </ContextMoods.Provider>
  );
}

export default App;
