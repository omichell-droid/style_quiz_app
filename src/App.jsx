import Question from 'react'
import Answer from 'react'
import Result from 'react'
import './index.css'

function App() {
  const [Question, setQuestionitem] = useState([])

  const question = (Answer) => {
    setQuestionitem([...Question, Answer])
  }

  return (
    <div>
      <h1>Quiz App</h1>
      <p>Welcome to QuizApp! A fun way to discover your style preferences.</p>
      <p>Answer the following questions:</p>

      <button onClick= => Start Quiz()>
        count is: {count}
      </button>
    </div>
  )
}

export default App