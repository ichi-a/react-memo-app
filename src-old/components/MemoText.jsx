import { useState } from "react";

const MemoText = ({memo}) => {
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
        <li onClick={() => handleClor()}
        style={{color: `#${color}`}}>
        {memo}
        </li>
    )
}


export default MemoText
