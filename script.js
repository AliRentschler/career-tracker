<script> 
function hasPhoneNumber(text) {
  let digits = 0;

  for (let i = 0; i < text.length; i++) {
    if (!isNaN(Number(text[i])) && text[i] !== " ") {
      digits++;
    }
  }

  return digits === 7 || digits === 10;
}

  // What is wrong with what the visitor typed? An empty string means nothing is.
  
function questionProblem(question) {
  if (question === "") {
    return "Type a question first.";
  }
 if (question.length < 5) {
   return "too short, please expand."
 }
 if (question.length > 100) {
   return "longer than 100 characters - please write a shorter question";} //If i use more than 100 characters, will this website really make me shortn my extra extra extra long question?
    
     if (question.includes("@")) 
     {return " Please leave out email addresses. This chat is on a public page.";}
  if (hasPhoneNumber(question))
    {return "Please leave out phone numbers. This chat is on a public page.";}
  return "";
}

// The reply: keywords in the question decide it, and the first rule that matches wins.-->

function botReply(question) {
  const text = question.toLowerCase();
  if (text.includes("phone") || text.includes("email")) {
    return "I keep my contact details off this public page.";
  }
  if (text.includes("skill")) {
    return "I work with SQL, Python, JavaScript, HTML and CSS.";
  }
  if (text.includes("project")) {
    return "I built a rule that flags follow-ups.";
  }
  if (text.includes("learn")) {
    return "I am learning to code at We Can Code IT.";
  }
  if (text.includes("job") || text.includes("role")) {
    return "I want a Business Insights & Analytics Management role or Business Intelligence and Data Modelling Management role.";
  }
  return "Sorry, ask me about skills, projects or jobs.";
}

const askButton = document.querySelector("#ask-button");
const questionInput = document.querySelector("#question");
const questionProblemText = document.querySelector("#question-problem");
const chatLog = document.querySelector("#chat-log");

function addMessage(text, className) {
  const item = document.createElement("li");
  item.textContent = text;
  item.className = className;
  chatLog.append(item);
}

function ask() {
  const question = questionInput.value.trim();
  const problem = questionProblem(question);
  questionProblemText.textContent = problem;
  if (problem !== "") {
    return;
  }
  addMessage(`You: ${question}`, "from-you");
  addMessage(`Bot: ${botReply(question)}`, "from-bot");
  questionInput.value = "";
}

askButton.addEventListener("click", ask);
questionInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    ask();
  }
});

</script>
