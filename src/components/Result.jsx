import ResetButton from "./ResetButton"

const Result = ({ score, restartQuiz }) => {
    return (
        <div className="flex flex-col justify-center items-center gap-20 mt-40 min-h-[60vh]">

            <div className="bg-white shadow-lg rounded-2xl px-10 py-8 text-center w-87.5">

                <h1 className="text-4xl font-bold text-green-600 mb-4">
                    Result
                </h1>

                <p className="text-gray-600 text-lg mb-2">
                    Your Score
                </p>

                <div className="text-6xl font-extrabold text-blue-600">
                    {score}
                </div>

                <p className="mt-4 text-gray-500">
                    Great effort 🚀
                </p>

            </div>

            <ResetButton restart={restartQuiz}>
                Reset Quiz
            </ResetButton>

        </div>
    )
}

export default Result