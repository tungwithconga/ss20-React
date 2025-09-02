import { useState, useEffect } from "react";

export default function Exercise05() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCount(prev => prev + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
      console.log("Timer đã được dừng khi component unmount");
    };
  }, []);

  return (
    <div className="card p-4 shadow-sm text-center" style={{ maxWidth: "400px", margin: "30px auto" }}>
      <h2>Bộ đếm thời gian</h2>
      <h3>{count} giây</h3>
    </div>
  );
}
