import React from 'react'

export default function Greeting(props) {
  return (
    <div>
      <h3>Hello {props.fn}!, your age is {props.age}</h3>
      <h3>Favorite Color: {props.fc}</h3>
    </div>
  )
}
