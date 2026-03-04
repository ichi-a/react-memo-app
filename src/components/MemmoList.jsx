import MemoText from "./MemoText";


const MemoList = ({memos}) => {






    return (
        <div className="memopanel">
            <div className="memo-list">
                {memos.map((memo,i) => (
                    <MemoText key={i} {...memo}
                    />
            ))}
            </div>
        </div>
    )
}

export default MemoList
