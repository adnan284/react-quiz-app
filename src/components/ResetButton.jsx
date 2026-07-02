
const ResetButton = ({ restart, children }) => {
    return (
        <div>
            <button
                className="bg-black/80 w-48 mx-8 p-4 rounded-xl border border-black/80 hover:border hover:border-white/75 cursor-pointer active:scale-[0.99]"
                onClick={restart}
            >
                {children}
            </button>
        </div>
    )
}

export default ResetButton
