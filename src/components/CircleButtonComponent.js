import React from "react";
import {useImperativeHandle, useEffect, useState, useRef } from "react";
export default function CircleButton(props){
    const size = 50;
    const maxX = 600 - size;
    const maxY = 600 - size;
    const [pos] = useState({
        left: Math.random() * maxX,
        top: Math.random() * maxY,
    });
    const cooldownSeconds = 3;
    const [cooldown, setCooldown] = useState(0);
    const [startedCD, setStartedCD] = useState(false);
    useEffect(() => {
    if (cooldown > 0 && !props.gameOver) {
      const timer = setInterval(() => {
        setCooldown((prev) => (prev > 0 ? +(prev - 0.1).toFixed(1) : 0));
      }, 100);
      return () => clearInterval(timer);  
    }
  }, [cooldown]);
    useEffect(() => {
        if(startedCD){
        if(cooldown === 0){
          if(props.point === props.num){
          props.setGameOver(true);
          props.setTitle("ALL CLEARED");
          props.setColor("#00FF00");
        }
        }
      }
    },[startedCD, cooldown])
    const handleClick = () => {
    if((props.finishedCount+1) === props.num){
      if (cooldown === 0) {
        setCooldown(cooldownSeconds);
        setStartedCD(true);
        props.onFinish();
    }
    }else{
          props.setGameOver(true);
          props.setTitle("GAME OVER");
          props.setColor("#FF0000");
    }
  };
  const progress = cooldownSeconds > 0 ? cooldown / cooldownSeconds : 0;
  const opacity = 0.3 + 0.7 * progress;
  const isCD = cooldown > 0;
  useImperativeHandle(props.ref, () => ({
    press: handleClick
  }));
  if (cooldown === 0 && startedCD) return null; 
    return (
        <button
            onClick={handleClick}
            disabled={isCD}
            style={{
                borderRadius: "50%",
                border: "1px solid red",
                width: size + "px",
                height: size + "px",
                position: "absolute",
                left: pos.left + "px",
                top: pos.top + "px",
                backgroundColor : isCD ? "red" : "white",
                opacity: isCD ? opacity : 1,
                zIndex : props.point - props.num
            }}
            >
            <span style={{
                color: "black",
            }}>{props.num}</span><br/>
            <span style={{
                color: "white",
            }}>{cooldown > 0 ? `${cooldown}s` : ''}</span>
            
            </button>
    )
}