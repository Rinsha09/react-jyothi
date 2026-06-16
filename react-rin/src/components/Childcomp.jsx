import React from 'react'

const Childcomp = ({name,dept,admno,college,year}) => {
  return (
    <>
    <h1> Child comp</h1>
    <h2>Name:{name} </h2>
    <h2>Department:{dept}</h2>
    <h2>Admission no:{admno}</h2>
    <h2>College:{college}</h2>
    <h2>Year:{year}</h2>
    </>
  )
}

export default Childcomp