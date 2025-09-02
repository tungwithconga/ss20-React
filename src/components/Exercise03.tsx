import React, { useEffect } from 'react'

export default function Exercise03() {
    useEffect(() => {
        console.log(`
            [Vite]
            conecting...
            `);
        console.log("connected!");
        console.log("Component đã được render lần đầu");
    })
  return (
    <div>
      <h2>Chào mừng đến với ứng dụng của chúng tôi!</h2>
    </div>
  )
}
