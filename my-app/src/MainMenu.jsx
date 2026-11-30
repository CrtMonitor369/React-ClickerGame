import DoomFire from "./Appearance/DoomFire.jsx";
import Button from "./Game/./Button.jsx";
import "./Appearance/App.css";
function MainMenu({isFading, handlePlay, onPressClear, fireActive, setFireActive}){
     return (
            <>
                <div className={`StartScreen ${isFading ? "fade-out" : ""}`}>
                    <h1>Clicker Game</h1>

                    <Button
                        content={"Press Play"}
                        onPressed={handlePlay}
                        note={"D3"}
                        duration={"16n"}
                    />
                    
                    <Button
                        content={"Clear Save Data"}
                        onPressed={onPressClear}
                    />
                </div>

                <DoomFire
                    active={fireActive}
                    onFinished={() => setFireActive(false)}
                />
            </>
        );
}
export default MainMenu;