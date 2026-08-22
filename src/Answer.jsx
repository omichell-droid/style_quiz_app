 function Answer({ answerText, isCorrect, handleAnswerOptionClick }) {
  return (
    <button
      className="answer-button"
      onClick={() => handleAnswerOptionClick(isCorrect)}
    >
      {answerText}
    </button>
  );
}

export default Answer;