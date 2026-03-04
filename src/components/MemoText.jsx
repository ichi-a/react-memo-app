import { useState } from "react";

const MemoText = ({title,text}) => {
    const [color, setColor] = useState("#000")
    const handleClor = () => {
        setColor(randomNum())
    }
const randomNum = () => {
    const n =
    Math.floor(Math.random() * 900000) + 100000
    return n

}

    return (
        <div className="wrapMemo">
        <h3 onClick={() => handleClor()}
        style={{color: `#${color}`}}
        className="titleMemo">
        {title}
        </h3>
        <p className="textMemo"
        >{text}</p>
        </div>
    )
}


export default MemoText
