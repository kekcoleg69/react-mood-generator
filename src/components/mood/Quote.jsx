import React from "react";

export default function Quote({ colorMood, quoteMood }) {
  return (
    <div>
      <p style={{ backgroundColor: colorMood }}>{quoteMood}</p>
    </div>
  );
}
