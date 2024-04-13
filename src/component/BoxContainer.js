import { useState } from "react";

export default function BoxContainer() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="box">
      <button className="btn-toggle" onClick={() => setIsOpen((open) => !open)}>
        {isOpen ? "-" : "+"}
      </button>
      {isOpen && (
        <>
          <p style={{ fontSize: "16px" }}>some item</p>
          <p style={{ fontSize: "16px" }}>some item</p>
          <p style={{ fontSize: "16px" }}>some item</p>
          <p style={{ fontSize: "16px" }}>some item</p>
          <p style={{ fontSize: "16px" }}>some item</p>
          <p style={{ fontSize: "16px" }}>some item</p>
          <p style={{ fontSize: "16px" }}>some item</p>
        </>
      )}
    </div>
  );
}
