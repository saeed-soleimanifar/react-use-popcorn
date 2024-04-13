import { useState } from "react";

export default function BoxContainer({ children }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="box">
      <button className="btn-toggle" onClick={() => setIsOpen((open) => !open)}>
        {isOpen ? (
          <span style={{ fontSize: "20px" }}>⊖</span>
        ) : (
          <span style={{ fontSize: "20px" }}>⊕</span>
        )}
      </button>
      {isOpen && children}
    </div>
  );
}
