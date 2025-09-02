import { useState } from "react";

export default function CheckStringLength() {
  const [value, setValue] = useState("");

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setValue(event.target.value);
  }

  function isLongerThan5(text: string) {
    return text.length > 5;
  }

  return (
    <div className="card p-4 shadow-sm" style={{ maxWidth: "500px", margin: "30px auto" }}>
      <h2 className="mb-3">Kiểm tra độ dài chuỗi nhập vào</h2>
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Nhập vào đây"
        value={value}
        onChange={handleChange}
      />
      {isLongerThan5(value) && (
        <div className="alert alert-danger" role="alert">
          Chuỗi nhập vào dài hơn 5 ký tự!
        </div>
      )}
    </div>
  );
}
