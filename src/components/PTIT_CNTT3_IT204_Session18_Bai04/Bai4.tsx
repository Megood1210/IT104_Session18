import React, { useState, useCallback } from "react";

export default function Bai4() {
  const [color, setColor] = useState<string>("#000000");

  const handleChangeColor = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      setColor(e.target.value);
    },
    []
  );

  return (
    <div style={{textAlign: "center", fontFamily: "sans-serif"}}>
      <div>
        <label>Màu người dùng chọn:</label>
        <br />
        <input type="color" value={color} onChange={handleChangeColor} style={{marginRight: "115px"}}/>
      </div>

      <div>
        <label style={{marginRight: "75px"}}>Màu hiển thị:</label>
        <br />
        <div
          style={{
            width: "150px",
            height: "80px",
            backgroundColor: color,
            marginLeft:"590px"
          }}
        ></div>
      </div>
    </div>
  );
}