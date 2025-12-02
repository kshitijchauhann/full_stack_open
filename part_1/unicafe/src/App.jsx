import { useState } from 'react';

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <h1>give feedback</h1>
      <Button name="good" setValue={() => setGood(good + 1)}/>
      <Button name="neutral" setValue={() => setNeutral(neutral + 1)}/> 
      <Button name="bad" setValue={() => setBad(bad + 1)}/>
      <Statistics good={good} neutral={neutral} bad={bad}/>
    </div>
  )
}

const Button = ({name, setValue}) => <button onClick={setValue}>{name}</button>


const StatisticLine = (props) => {
  return (
    <tr>
      <td>{props.text}</td> 
      <td>{props.value}</td>
      <td>{props.symbol}</td>
    </tr>
  )
}

const Statistics = (props) => {
  const total = props.good + props.neutral + props.bad 
  if (total == 0) {
    return (
      <div>
        <h1>statistics</h1>
        <p>No feedback given</p>
      </div>
    )
  }

  const avg = (props.good * 1 + props.neutral * 0 + props.bad * -1) / total
  const positive = props.good / total * 100
  return (
    <div>
      <h1>statistics</h1>
      <table>
        <tbody>
          <StatisticLine text="good" value ={props.good} />
          <StatisticLine text="neutral" value ={props.neutral} />
          <StatisticLine text="bad" value ={props.bad} />
          <StatisticLine text="all" value={total}/>
          <StatisticLine text="average" value={avg}/>
          <StatisticLine text="positive" value={positive} symbol="%"/>
        </tbody>
      </table>
    </div>
  )
}


export default App
