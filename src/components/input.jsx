import React from 'react'

const Input = ({type,name,data,handelChange,placholder}) => {
  return (
    <>
      <input type={type} name={name} value={data[name] || ''} onChange={handelChange} placeholder={placholder} />
    </>
  )
}

export default Input
