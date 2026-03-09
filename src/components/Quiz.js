import React, { useState } from "react";
import "./Quiz.css";

function Quiz() {

  const questions = [
    {
      question: "What is React?",
      options: ["Library", "Language", "Database", "Framework"],
      answer: "Library"
    },
    {
      question: "Who developed React?",
      options: ["Google", "Facebook", "Microsoft", "Amazon"],
      answer: "Facebook"
    },
    {
      question: "Which hook manages state?",
      options: ["useEffect", "useState", "useRef", "useMemo"],
      answer: "useState"
    },
    {
      question: "React uses which DOM?",
      options: ["Real DOM", "Virtual DOM", "Shadow DOM", "XML DOM"],
      answer: "Virtual DOM"
    },
    {
      question: "Which language is used in React?",
      options: ["Python", "Java", "JavaScript", "C++"],
      answer: "JavaScript"
    },
    {
      question: "React components return?",
      options: ["HTML", "CSS", "JSX", "JSON"],
      answer: "JSX"
    },
    {
      question: "Which hook runs side effects?",
      options: ["useState", "useEffect", "useContext", "useRef"],
      answer: "useEffect"
    },
    {
      question: "Props are used to?",
      options: ["Store data", "Pass data", "Delete data", "Update DOM"],
      answer: "Pass data"
    },
    {
      question: "React is mainly used for?",
      options: ["Backend", "Database", "UI Development", "Networking"],
      answer: "UI Development"
    },
    {
      question: "Which command creates React app?",
      options: ["npm start", "create-react-app", "npm build", "react-create"],
      answer: "create-react-app"
    }
  ];

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  function checkAnswer(option) {
    if (option === questions[index].answer) {
      setScore(score + 1);
    }
  }

  function next() {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      setShowResult(true);
    }
  }

  function restartQuiz() {
    setIndex(0);
    setScore(0);
    setShowResult(false);
  }

  if (showResult) {
    return (
      <div className="quiz-container">
        <h1>Quiz Finished 🎉</h1>
        <div className="result">
          Your Score: {score} / {questions.length}
        </div>
        <button className="restart-btn" onClick={restartQuiz}>
          Restart Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="quiz-container">

      <h1>React Quiz</h1>

      {/* Score Progress */}
      <p>
        Question {index + 1} / {questions.length} | Score: {score}
      </p>

      {/* Question */}
      <div className="question">
        {questions[index].question}
      </div>

      {/* Options */}
      <div className="options">
        {questions[index].options.map((opt, i) => (
          <button key={i} onClick={() => checkAnswer(opt)}>
            {opt}
          </button>
        ))}
      </div>

      {/* Next Button */}
      <button className="next-btn" onClick={next}>
        Next
      </button>

    </div>
  );
}

export default Quiz;