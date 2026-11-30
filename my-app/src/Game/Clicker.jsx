
import { useState } from "react"
import Button from "./Button"

function Clicker({ onPressed, points }) {


    const [downwardMotionH1, setDownwardMotionH1] = useState(false);

    function onPressedOverload(){
        onPressed()
        setDownwardMotionH1(true);
        setInterval(()=>{
            setDownwardMotionH1(false);
        }, 0)
    }

    return (
        <div className="Clicker-Area">
            <Button variant="square" onPressed={onPressedOverload} content={"Press me!"} />
            <h1 className={downwardMotionH1 ? "" : "DownwardMotion"} >{points}  </h1>
        </div>
    )

}

export default Clicker
