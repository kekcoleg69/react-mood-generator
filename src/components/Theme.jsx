import React, { useState, useEffect, createContext, useContext } from "react";

export const ThemeContext = createContext();
// function Test() {
//   const { colorTheme } = useContext(ThemeContext);
//   return (
//     <h1>
//       BUGAGA
//       <p>{colorTheme}</p>
//     </h1>
//   );
// }
export default function Theme() {
  const [colorTheme, setColorTheme] = useState(
    JSON.parse(localStorage.getItem("theme")) || "light"
  );
  const styles = {
    backgroundColor: colorTheme === "light" ? "white" : "black",
    color: colorTheme === "light" ? "black" : "white",
  };
  function changeTheme() {
    setColorTheme(colorTheme === "light" ? "dark" : "light");
  }
  //   return (
  //     <ThemeContext.Provider value={{ colorTheme, changeTheme, styles }}>
  //       {/* {children} */}
  //     </ThemeContext.Provider>
  //   );
}
