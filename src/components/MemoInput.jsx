import {useRef} from "react"
import Btn from "./Btn"


const MemoInput = ({onAdd}) => {
    const inputRef = useRef(null)//DOM参照
    const textRef = useRef("")// 値保持

    const inputTitleRef = useRef(null)
    const titleRef = useRef("")

    const handleChange = () => {
        textRef.current = inputRef.current.value
    }

    const handleChangeTitle = () => {
        titleRef.current = inputTitleRef.current.value
    }

    // const handleAdd = () => {
    //     if (textRef.current.trim() === "") return;

    //     onAdd(textRef.current);

    //     inputRef.current.value = ""
    //     textRef.current = ""

    //     inputRef.current.focus()
    // }
    const handleTitleAdd = () => {
        if (titleRef.current.trim() === "") return;
        if (textRef.current.trim() === "") return;
        onAdd(titleRef.current, textRef.current)
        inputRef.current.value = ""
        textRef.current = ""

        inputTitleRef.current.value = ""
        titleRef.current = ""
    }


    return (
        <div className="memo-input">
            <input type="text" className="title-input"
            ref={inputTitleRef}
            placeholder="タイトル"
            onChange={handleChangeTitle}
            />

            <textarea className="text-area"
            ref={inputRef}
            placeholder="メモを入力"
            onChange={handleChange}/>
            <Btn onClick={() => handleTitleAdd()}>PUSH</Btn>
        </div>
    )
}

export default MemoInput
