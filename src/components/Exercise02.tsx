import React, { useState } from 'react'

export default function Exercise02() {
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    function handleNameChange(event: React.ChangeEvent<HTMLInputElement>) {
        setName(event.target.value);
    }
    function handleEmailChange(event:React.ChangeEvent<HTMLInputElement>){
        setEmail(event.target.value);
    }
  return (
    <div>
      <h1>Thông tin người dùng</h1>
      <input type="text" placeholder='Nhập tên' value={name} onChange={handleNameChange}/><br />
      <input type="text" placeholder='Nhập email'value={email} onChange={handleEmailChange}/>
      <p>Name:{name}</p>
      <p>Email:{email}</p>
    </div>
  )
}
