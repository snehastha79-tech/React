import React from 'react'
import CompB from "./CompB";

const CompA = (props) => {
  return (
    <div>CompA
    <CompB data={props.data}/>

    </div>
  )
}

export default CompA;