import { useState } from 'react'

const History = ({allClicks}) => {

  if (allClicks.length === 0) {
    return (
      <div>
        ESta App se usa presionando los dos botones
      </div>
    )
  }
  return(
    <div>
      Historial del presionado de los botones: {allClicks.join('')}
    </div>
  )
}

const Button = ({handleclick, text}) => <button onClick={handleclick}>{text}</button>

const App = () => {
  
  const [left, setLeft] = useState(0)
  const [right, setRight] = useState(0)
  const [allClicks, setAll] = useState([])
  const [total, setTotal] = useState(0)

  const handleLeftClick = () => {
    const left2 = left + 1
    setLeft(left2)
    setAll(allClicks.concat('L'))    
    setTotal (left2 + right)

  }

  const handleRightClick = () => {
    const right2 = left + 1
    setRight(right2)
    setAll(allClicks.concat('R'))
    setTotal (left + right2)

  }

  return (
    <div>
      {left}
      <Button handleclick={handleLeftClick} text={'Left'}/>
      <Button handleclick={handleRightClick} text={'Right'}/>
      {right}
      <History allClicks={allClicks} />
      <p>{allClicks.join(' ')}</p>
      <p>Total: {total}</p>
    </div>
  )
}
export default App
