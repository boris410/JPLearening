import { tonesMap,tones } from "../../data/tonesMap.js";

export function generateQuestion() {
  const Questions = getQuestions();
  return Questions ;
}

function getQuestions() {
  let ansList = getAns();
  let options = createOption(ansList);
  return  options ;
}

function getAns() {
  const allTones = tones;
  let questions = [];
  while(questions.length < 10){
    let key = Math.floor(Math.random() * (allTones.length - 0)) + 0;
    if(!questions.includes(allTones[key])){
      questions.push(allTones[key]);
    }
  }
  return questions;
}

function createOption(ansList) {
  const questionList = [];

  while (ansList.length > 0) {
    const ans = ansList.shift();
    const optPositions = getRandom([0, 1, 2, 3]); // 回傳 [2, 0, 1, 3] 這種

    const option = new Array(4).fill(null);
    option[optPositions[0]] = ans;

    for (let i = 1; i < 4; i++) {
      option[optPositions[i]] = getOther(option);
    }

    questionList.push({
      answer: ans,
      options: option,
      selected: null,
    });
  }

  return questionList;
}

function getOther(option) {
  const allTones = tones;
  let is_not_catch = true;
  while(is_not_catch){
    let key = Math.floor(Math.random() * (allTones.length - 0)) + 0;
    if( !option.includes(allTones[key])){
        is_not_catch = false;
        return allTones[key];
    }
  }
}

function getRandom(opt_position = [0, 1, 2, 3]) {
  const result = [];

  while (opt_position.length > 0) {
    const key = Math.floor(Math.random() * opt_position.length);
    result.push(opt_position.splice(key, 1)[0]);
  }

  return result;
}