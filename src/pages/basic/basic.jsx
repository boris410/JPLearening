import React,{useState} from "react";
import { Link } from "react-router-dom";
import Style from "./Basic.module.css";
import { tonesMap } from '../../data/tonesMap';
export default function Basic() {

  const [isHiragana, setIsHiragana] = useState(true);

  
  const handleClick = () => {
    setIsHiragana(prev => {
      const newVal = !prev;
      return newVal;
    });
  };

  return (
    <div className={Style.container}>
      <SwitchButton handleClick={handleClick} />
      <TonesTable isHiragana={isHiragana} />
    </div>
  );
}


function SwitchButton({ handleClick }) {
  return (
    <div className={Style.btn_switch}>
      <button  onClick={handleClick}>
        切換平假名 / 片假名
      </button>
    </div>
  );
}

function TonesTable({ isHiragana }) {
  const handleAudioPlay = (event)=>{
    let tones = event.target.dataset.val;
    const audio = new Audio(`audio/${tones}.mp3`);
    audio.play(); 
  }
  const tableList_ = <table>
    <tbody>
      {
        tonesMap.map((tone, index) => {
          return (
            <tr key={index}>
              {Object.entries(tone).map(([key, value]) => (
                <td key={key} onClick={handleAudioPlay} data-val={key}>
                  {isHiragana ? value.hira : value.kata} {key}
                </td>
              ))}
            </tr>
          );
        })
      }
    </tbody>
  </table>

  return (tableList_);
}