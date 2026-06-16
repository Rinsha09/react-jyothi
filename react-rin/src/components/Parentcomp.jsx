import React from 'react'
import Childcomp from './Childcomp'

const Parentcomp = () => {
  return (
    <>
    <h1>ParentComp</h1>
    <Childcomp name="rinsha" dept="CSE" admno="1222" college="JEC" year="2"></Childcomp>
    </>
  )
}

export default Parentcomp