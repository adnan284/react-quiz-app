import { useEffect, useState } from "react"

const Timer = ({ setIsOver }) => {

    const [leftTime, setLeftTime] = useState(60)

    useEffect(() => {
        const intervalId = setInterval(() => {
            setLeftTime(pre => {
                if (pre <= 1) {
                    clearInterval(intervalId)
                    return 0
                }
                return pre - 1
            })
        }, 1000)

        return () => {
            clearInterval(intervalId)
        }
    }, [])

    useEffect(() => {
        if (leftTime <= 0) {
            setIsOver(true)
        }
    }, [leftTime, setIsOver])

    const displayTime =
        `${Math.floor(leftTime / 60).toString().padStart(2, '0')} : ${Math.floor(leftTime % 60).toString().padStart(2, '0')}`

    return (
        <div className="text-center text-2xl font-medium mt-20">
            ⏱ Time Left: {displayTime}
        </div>
    )
}

export default Timer