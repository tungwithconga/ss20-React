import { useState, useRef, useEffect } from "react";

export default function Exercise06() {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Ứng dụng React với Modal và Focus Input</h2>
      <button
        className="btn btn-success"
        onClick={() => setIsOpen(true)}
      >
        Mở Modal
      </button>

      {isOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Đăng nhập</h3>
            <input
              type="text"
              placeholder="Nhập tên người dùng"
              ref={inputRef}
              className="form-control"
            />
            <button
              className="btn btn-danger mt-3"
              onClick={() => setIsOpen(false)}
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
