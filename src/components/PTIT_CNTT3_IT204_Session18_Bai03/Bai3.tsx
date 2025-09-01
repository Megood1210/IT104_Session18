import React, { useState, useCallback } from "react";

type FormData = {
  email: string;
  password: string;
}

export default function Bai3() {
  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      console.log(formData);
    },
    [formData]
  );

  return (
    <form onSubmit={handleSubmit} style={{textAlign: "center", color: "#aeb2b8"}}>
      <div>
        <label style={{marginRight:"135px"}}>Email</label>
        <br />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      <div>
        <label style={{marginRight:"110px"}}>Password</label>
        <br />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
      </div>
      <br />
      <button style={{marginRight:"75px", padding:"5px", width:"100px"}} type="submit">Submit</button>
    </form>
  );
}