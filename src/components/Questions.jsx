import { useState } from 'react'
import questions from './questions.json'

const Questions = ({setIsOver, setScore}) => {
    const [currentIndex, setCurrentIndex] = useState(0)

    const handleOptionClick = (selectedOption) => {
       if(selectedOption === questions[currentIndex].answer) {
        setScore( pre => pre + 1 )
       }else {
        setIsOver(false)
       }

       if(currentIndex < questions.length - 1){
        setCurrentIndex( pre => pre + 1 )
       }else {
        setIsOver(true)
       }
    }

    return (
        <div className='text-center mx-auto'>
            <h2 className='text-3xl my-10'>
                <span> {questions[currentIndex].id}. </span>
                {questions[currentIndex].question}
            </h2>

            <div className='flex flex-col gap-4'>
                {questions[currentIndex].options.map((option, index) => {
                    return (
                        <button
                            key={index}
                            onClick={ () => handleOptionClick(option) }
                            className='bg-black/80 mx-8 p-4 rounded-xl border border-black/80 hover:border hover:border-white/75 cursor-pointer active:scale-[0.99]'
                        >
                            {option}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

export default Questions
