import { useState } from 'react'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const introText =
    "Over the past nine months, I have independently learned and worked with HTML, CSS, JavaScript, JSX, and React while building personal projects and continuously improving my skills. Through this journey, I discovered a genuine passion for software development and problem solving. I would greatly appreciate the opportunity to contribute to your company. I am eager to learn, grow as a developer, and bring a strong work ethic, positive attitude, and dedication to continuous improvement.";

  return (
    <>
      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <p>{highlightText(introText, searchTerm)}</p>
    </>
  );
}

function highlightText(text, searchTerm) {
  if (!searchTerm) return text;

  const regex = new RegExp(`(${searchTerm})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, index) =>
    part.toLowerCase() === searchTerm.toLowerCase() ? (
      <mark key={index}>{part}</mark>
    ) : (
      part
    )
  );
}

export default App;
