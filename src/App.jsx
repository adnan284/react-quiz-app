import { useState } from "react"
import Questions from "./components/Questions"
import Timer from "./components/Timer"
import Result from "./components/Result"

function App() {

  const [isOver, setIsOver] = useState(false)
  const [score, setScore] = useState(0)
  const [resetKey, setResetKey] = useState(0)

  const restartQuiz = () => {
    setIsOver(false)
    setScore(0)
    setResetKey(pre => pre + 1)
  }

  return (
    <div className="h-screen flex justify-center bg-linear-to-r from-blue-400 to-purple-300">

      {
        !isOver
          ? (
            <div key={resetKey}>
              <Timer setIsOver={setIsOver} />
              <Questions 
                setIsOver={setIsOver}
                setScore={setScore}
              />
            </div>
          )
          : (
            <Result
              score={score}
              restartQuiz={restartQuiz}
            />
          )
      }

    </div>
  )
}

export default App