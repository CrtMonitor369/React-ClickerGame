
import Clicker from "./Game/Clicker.jsx";
import Button from "./Game/./Button.jsx";
import JigsawPuzzle from "./Game/./JigsawPuzzle.jsx";
import Shop from "./Game/./Shop.jsx";
function GameView({onPressRebirth, onPressClicker, MultiplierLvl, AutoClickerLvl, rebirthCount, increasePoints, boughtJigsaw, shopItems, onPressBuy, onPressSave, musicOn, toMainMenu, musicSeed, points, setMusicOn, isSaving}){
    return (<>
            <div className="game-layout">

                {/* Left: thing to click, plus rebirth and stats */}
                <section className="left-column">
                    <Clicker
                        onPressed={onPressClicker}
                        points={points}
                    />

                    <div className="rebirth-area">
                        <Button
                            content={"Rebirth"}
                            onPressed={onPressRebirth}
                        />

                        <h4>
                            Required points {10 + rebirthCount * 30}
                        </h4>
                    </div>

                    <h3>Upgrade Stats</h3>

                    <p>Multiplier Level: {MultiplierLvl}</p>
                    <p>Auto Clicker Level: {AutoClickerLvl}</p>
                    <p>Auto Clicker PPS: {AutoClickerLvl * MultiplierLvl}</p>
                </section>

                {/* Middle: where the jigsaw puzzle goes */}
                <section className="middle-column">
                    <JigsawPuzzle increasePoints={increasePoints} shouldRender={boughtJigsaw} />
                </section>

                {/* Right: shop items */}
                <aside className="right-column">
                    <Shop
                        shop_elements={shopItems}
                        buy_function={onPressBuy}
                    />
                </aside>

            </div>

            <div className="footer-bar">
                <Button
                    content={"Save"}
                    onPressed={onPressSave}
                />
                <Button
                    content={musicOn ? "Music: On" : "Music: Off"}
                    onPressed={() => setMusicOn(prev => !prev)}
                />
                {/* <Button
                    content={"[debug] Unlimited money"}
                    onPressed={d_GetFreeMoney}
                />
                <Button
                    content={"[debug] Pay your taxes"}
                    onPressed={d_GetTheOppositeOfInfiniteMoney}
                /> */}
                <Button
                    content={"Main Menu"}
                    onPressed={toMainMenu}
                />
                {isSaving && (
                    <h3 className="Saving">Saving...</h3>
                )}
                {musicSeed !== null && (
                    <p>Music seed: {musicSeed}</p>
                )}
            </div>
        </>);
}

export default GameView;