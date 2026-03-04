import {useRef} from "react"
import Btn from "./Btn"


const MemoInput = ({onAdd}) => {
    const inputRef = useRef(null)//DOM参照
    const textRef = useRef("")// 値保持

    const handleChange = () => {
        textRef.current = inputRef.current.value
    }

    const handleAdd = () => {
        if (textRef.current.trim() === "") return;

        onAdd(textRef.current);

        inputRef.current.value = ""
        textRef.current = ""

        inputRef.current.focus()
    }


    return (
        <div className="memo-input">
            <input
            ref={inputRef}
            type="text"
            placeholder="メモを入力"
            onChange={handleChange}/>
            <Btn onClick={() => handleAdd()}>追加</Btn>
        </div>
    )
}

export default MemoInput
