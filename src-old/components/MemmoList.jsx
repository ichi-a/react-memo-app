import MemoText from "./MemoText";


const MemoList = ({memos}) => {






    return (
        <div className="memopanel">
            <ul className="memo-list">
                {memos.map((memo,i) => (
                    <MemoText key={i} memo={memo}
                    />
            ))}
            </ul>
        </div>
    )
}

export default MemoList;
