import { useState, useEffect } from "react";

export default function Exercise04() {
  const [username, setUsername] = useState("");

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setUsername(event.target.value);
  }

  useEffect(() => {
    if (username) {
      document.title = `Xin chào, ${username}!`;
    } else {
      document.title = "Trang của tôi";
    }
  }, [username]);

  return (
    <div className="card p-4 shadow-sm" style={{ maxWidth: "500px", margin: "30px auto" }}>
      <h2 className="mb-3">Nhập tên của bạn</h2>
      <input
        type="text"
        className="form-control"
        placeholder="Nhập tên..."
        value={username}
        onChange={handleChange}
      />
      <p className="mt-3">Tiêu đề trang hiện tại sẽ thay đổi theo tên bạn nhập.</p>
    </div>
  );
}
