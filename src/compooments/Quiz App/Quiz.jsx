import React, { useRef, useState } from "react";
import "./Quiz.css";
import { data } from "../../assets/data";

const Quiz = () => {
  const [index, setindex] = useState(0);
  const [Question, setquestion] = useState(data[index]);
  const [lock, setlock] = useState(false);
  const [scroe, setscore] = useState(0);
  const [result, setresult] = useState(false);

  const option1 = useRef(null);
  const option2 = useRef(null);
  const option3 = useRef(null);
  const option4 = useRef(null);

  const option_array = [option1, option2, option3, option4];

  const check = (e, answer) => {
    if (!lock) {
      if (Question.ans === answer) {
        e.target.classList.add("correct");
        setlock(true);
        setscore(scroe + 1);
      } else {
        e.target.classList.add("wrong");
        setlock(true);
        option_array[Question.ans - 1].current.classList.add("correct");
      }
    }
  };

  const Next = () => {
    if (lock) {
      if (index === data.length - 1) {
        setresult(true);
        return 0;
      }
      setindex((i) => ++i);
      setquestion(data[index + 1]);
      setlock(false);
      option_array.map((option) => {
        option.current.classList.remove("correct");
        option.current.classList.remove("wrong");
        return null;
      });
    }
  };

  const reset = () => {
    setindex(0);
    setquestion(data[index]);
    setscore(0);
    setlock(false);
    setresult(false);
  };
  return (
    <>
      <div className="container">
        <h1>Quiz Game</h1>
        <hr />
        {result ? (
          <>
            {scroe} out of {data.length}
            <button onClick={reset}>Reset</button>
          </>
        ) : (
          <>
            <h2>
              {index + 1}.{Question.question}
            </h2>
            <ul>
              <li ref={option1} onClick={(e) => check(e, 1)}>
                {Question.option1}
              </li>
              <li ref={option2} onClick={(e) => check(e, 2)}>
                {Question.option2}
              </li>
              <li ref={option3} onClick={(e) => check(e, 3)}>
                {Question.option3}
              </li>
              <li ref={option4} onClick={(e) => check(e, 4)}>
                {Question.option4}
              </li>
            </ul>
            <button onClick={Next}>Next</button>
            <div className="index">
              {index + 1} of {data.length} Question
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Quiz;
