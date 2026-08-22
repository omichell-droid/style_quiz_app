function Question() {
    const questions = [
  {
    id: 1,
    question: "What is your favorite color ?",
    options: ["Red", "Blue", "Green", "Yellow"],
    correctAnswer: "Red",
  },
  {
    id: 2,
    question: "Where is your favorite place to visit?",
    options: ["Beach", "Mountains", "City", "Countryside"],
    correctAnswer: "Beach",
  },
  {
    id: 3,
    question: "What is your favorite food?",
    options: ["Pizza", "Sushi", "Burger", "Pasta"],
    correctAnswer: "Pizza",
  },
  {
    id: 4,
    question: "What is your favorite hobby?",
    options: ["Reading", "Sports", "Gaming", "Cooking"],
    correctAnswer: "Reading",
  }
  
];
  return (
    <div className="question-container">
      <h2 className="answer">What is your favorite color?</h2>
      <h3 className="answer">Where is your favorite place to visit?   </h3>
      <h4 className="answer">What is your favorite food?</h4>
      <h5 className="answer">What is your favorite hobby?</h5>
    </div>
  );
}

export default Question;