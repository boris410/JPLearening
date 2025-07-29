import React,{useState,useEffect} from "react";
import { Link } from "react-router-dom";
import Style from "./Game.module.css";
import { generateQuestion } from "../../service/game/generateQuestion";
import { tonesMapforOpt} from "../../data/tonesMap.js";
export default function Game() {
  
  return (
    <>
      <GameArea />
    </>
  );
}

function GameArea(){
  const [questions, setQuestions] = useState(generateQuestion()); // 問題列表
  const [clickCount, setClickCount] = useState(0); // 題目輪詢
  const [is_start, setStartClick] = useState(false); // 開始遊戲
  const [is_over, setGameOver] = useState(false); // 開始遊戲
  const [newQuestions, setSelected] = useState(questions); // 問題列表
  const btnclick = (even) => {
    if (clickCount >= 9) {
      setGameOver(true);
    } else {
      setClickCount(prev => (prev + 1) % 10);
    }

    setSelected(prev=>{
      const prevQuestions = [...prev];
      prevQuestions[clickCount].selected = even.target.dataset.val;
      return prevQuestions;
    })
  };

  const starClick = () => {
    setStartClick(true);
    setClickCount(0);
    setGameOver(false);
  };
  const reStarClick = () => {
    setStartClick(true);
    setClickCount(0);
    setGameOver(false);
    
    const newQuestions = generateQuestion(); // 重新產生題目
    setQuestions(newQuestions);             // 更新狀態
    setSelected(newQuestions);              // 更新選擇
  };

  useEffect(() => {
    if(is_start){
      let fileName = questions[clickCount].answer;
      const audio = new Audio(`audio/${fileName}.mp3`);
      audio.play();
    }
    
  }, [clickCount, is_start]);
  
  return (
    <div className={Style.container}>
        {
          !is_start ? (
            <div className={Style.opstions}>
            <button onClick={starClick}>開始遊戲</button>
            </div>
          ) : is_over ? (
            <div className={Style.end}>
              {
                newQuestions.map((questions, index) => {
                  return (
                    <div key={index} className={Style.ques}>
                      <div className={Style.ques_title}>{questions.answer}</div>
                        {
                          questions.options.map((opt, optIndex) => {
                            let optionClass = "";

                            if (questions.selected === opt) {
                              optionClass = (opt === questions.answer) ? Style.correct : Style.wrong;
                            }else if (opt === questions.answer) {
                              optionClass = Style.correct;
                            }

                            return (
                              <div key={optIndex} className={`${optionClass}`}>
                                {tonesMapforOpt[opt].hira}
                              </div>
                            );
                          })}
                    </div>
                  );
                })
              }
              <div className={Style.restart_btn}>
                <h2>🎉 遊戲結束！</h2>
                <button onClick={reStarClick}>重新開始</button>
              </div>
            </div>
          ) : (
            <div className={Style.opstions}>
              {
                questions[clickCount].options.map((option, index) => {
                  return (
                    <div className={Style.btn} key={index} data-val={option} onClick={btnclick}>
                      {tonesMapforOpt[option].hira}
                    </div>
                  );
                }) 
              }
            </div>
          )
        }
    </div>
  );
}
