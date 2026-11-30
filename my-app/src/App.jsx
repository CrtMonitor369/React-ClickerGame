
import Clicker from "./Game/Clicker.jsx";
import Button from "./Game/./Button.jsx";
import { useState, useEffect } from "react";
import Shop from "./Game/./Shop.jsx";
import "./Appearance/App.css";

import JigsawPuzzle from "./Game/./JigsawPuzzle.jsx";
import { initMusic, setMusicMuted } from "./Music/Music.js";
import MainMenu from "./MainMenu.jsx";
import GameView from "./GameView.jsx";
// The shop as it looks at the start (and after a rebirth)
function defaultShop(boughtJigsaw = false) {
    const items = [
        ["Multiplier", 10],
        ["Auto Clicker", 50],
        ["Jigsaw Puzzle", 1000]
    ];

    return boughtJigsaw
        ? items.filter(item => item[0] !== "Jigsaw Puzzle")
        : items;
}

function App() {
    const [points, setPoints] = useState(0);

    const [shopItems, setShopItems] = useState(defaultShop());

    const [MultiplierLvl, setMultiplierLvl] = useState(1);
    const [AutoClickerLvl, setAutoClickerLvl] = useState(0);

    const [gameState, setGameState] = useState("StartScreen");
    const [rebirthCount, setRebirth] = useState(0);
    const [isSaving, setIsSaving] = useState(false);
    const [isFading, setIsFading] = useState(false);
    const [fireActive, setFireActive] = useState(false);
    const [boughtJigsaw, setBoughtJigsaw] = useState(false);
    const [musicOn, setMusicOn] = useState(true);
    const [musicSeed, setMusicSeed] = useState(null);

    // Background music starts on the first click, seeded by mouse position and time
    useEffect(() => initMusic(setMusicSeed), []);

    useEffect(() => {
        setMusicMuted(!musicOn);
    }, [musicOn]);

    useEffect(() => {
        if (AutoClickerLvl <= 0) return;

        const interval = setInterval(() => {
            setPoints(prev =>
                prev + AutoClickerLvl * MultiplierLvl
            );
        }, 1000);

        return () => clearInterval(interval);
    }, [AutoClickerLvl, MultiplierLvl]);

    useEffect(() => {
        if (gameState !== "Game") return;

        const interval = setInterval(() => {
            onPressSave();
        }, 1000);

        return () => clearInterval(interval);
    }, [gameState, points, rebirthCount, MultiplierLvl, AutoClickerLvl, shopItems, boughtJigsaw]);

    function onPressSave() {
        setIsSaving(true);

        const saveData = {
            Points: points,
            RebirthCount: rebirthCount,
            MultiplierLvl: MultiplierLvl,
            AutoClickerLvl: AutoClickerLvl,
            ShopItems: shopItems,
            BoughtJigsaw: boughtJigsaw
        };

        localStorage.setItem("save_file", JSON.stringify(saveData));

        console.log("Game saved!");

        setTimeout(() => {
            setIsSaving(false);
        }, 1000);
    }

    function loadGame() {
        const savedData = localStorage.getItem("save_file");

        if (savedData) {
            try {
                const loadedSave = JSON.parse(savedData);

                setPoints(loadedSave.Points ?? 0);
                setRebirth(loadedSave.RebirthCount ?? 0);
                setMultiplierLvl(loadedSave.MultiplierLvl ?? 1);
                setAutoClickerLvl(loadedSave.AutoClickerLvl ?? 0);
                setBoughtJigsaw(loadedSave.BoughtJigsaw ?? false);
                setShopItems(
                    loadedSave.ShopItems ?? defaultShop(loadedSave.BoughtJigsaw ?? false)
                );

                console.log("Game loaded!");
            } catch (error) {
                console.error("Failed to load save:", error);
            }
        }

        setGameState("Game");
    }

    function handlePlay() {
        setIsFading(true);

        setTimeout(() => {
            loadGame();
        }, 500);
    }
    function d_GetFreeMoney()
    {
        setPoints(Infinity)
    }
    function d_GetTheOppositeOfInfiniteMoney()
    {
        setPoints(0)
    }
    function onPressClicker() {

        setPoints(prev =>
            prev + (1 + 0.25 * rebirthCount) * MultiplierLvl
        );
    }

    function onPressBuy(name, cost) {
        if (cost <= points) {

            if (name === "Multiplier") {
                setMultiplierLvl(prev => prev + 1);

                setShopItems(prev =>
                    prev.map(item =>
                        item[0] === "Multiplier"
                            ? ["Multiplier", 4 * item[1]]
                            : item
                    )
                );
            }

            if (name === "Auto Clicker") {
                setAutoClickerLvl(prev => prev + 1);

                setShopItems(prev =>
                    prev.map(item =>
                        item[0] === "Auto Clicker"
                            ? ["Auto Clicker", Math.floor(item[1] * 1.5)]
                            : item
                    )
                );

            }
            if (name === "Jigsaw Puzzle") {
                setShopItems(prev =>
                    prev.filter(item => item[0] !== "Jigsaw Puzzle")
                );

                setBoughtJigsaw(true);
            }

            setPoints(prev => prev - cost);
        }
    }
    function increasePoints(a)
    {
        setPoints(prev => prev + a)
    }
    function onPressRebirth() {
        if (points >= (10 + rebirthCount * 30)) {
            setPoints(0);
            setRebirth(prev => prev + 1);

            setMultiplierLvl(1);
            setAutoClickerLvl(0);

            // Keep the jigsaw in the shop only if it hasn't been bought yet
            setShopItems(defaultShop(boughtJigsaw));
        }
    }
    function toMainMenu(){
        setGameState("StartScreen")
        setIsFading(false)
    }
    function onPressClear() {
        localStorage.removeItem("save_file");

        setFireActive(true);
    }

    if (gameState === "StartScreen") {
        return (
           <MainMenu isFading={isFading} handlePlay={handlePlay} onPressClear={onPressClear} fireActive={fireActive} setFireActive={setFireActive}></MainMenu>
        );
    }

    return (
        <GameView onPressRebirth={onPressRebirth} onPressClicker={onPressClicker} MultiplierLvl={MultiplierLvl} AutoClickerLvl={AutoClickerLvl} boughtJigsaw={boughtJigsaw} shopItems={shopItems} 
        musicOn={musicOn} musicSeed={musicSeed} onPressSave={onPressSave} rebirthCount={rebirthCount} onPressBuy={onPressBuy} toMainMenu={toMainMenu} points={points} isSaving={isSaving}
        
        ></GameView>
    );

}

export default App;
