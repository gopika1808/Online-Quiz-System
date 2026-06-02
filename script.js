let timeLeft = 60;
let timer;

function startQuiz(){

    let username =
    document.getElementById("username").value;

    if(username.trim()===""){
        alert("Enter your name");
        return;
    }

    document.getElementById("loginPage")
    .classList.remove("active");

    document.getElementById("quizPage")
    .classList.add("active");

    timer = setInterval(()=>{

        timeLeft--;

        document.getElementById("timer")
        .innerHTML =
        "Time Left: " + timeLeft + "s";

        document.getElementById("progressBar")
        .style.width =
        (timeLeft/60)*100 + "%";

        if(timeLeft<=0){
            clearInterval(timer);
            submitQuiz();
        }

    },1000);
}

function submitQuiz(){

    clearInterval(timer);

    let score = 0;

    const answers = {
        q1:"a",
        q2:"b",
        q3:"c",
        q4:"a",
        q5:"b"
    };

    for(let key in answers){

        let selected =
        document.querySelector(
        `input[name="${key}"]:checked`
        );

        if(selected &&
        selected.value===answers[key]){
            score++;
        }
    }

    let username =
    document.getElementById("username").value;

    let percentage =
    (score/5)*100;

    let result =
    percentage>=50
    ? "PASS ✅"
    : "FAIL ❌";

    let performance="";

    if(score===5){
        performance =
        "🌟 Excellent Performance";
    }
    else if(score>=3){
        performance =
        "👍 Good Job";
    }
    else{
        performance =
        "📚 Keep Practicing";
    }

    let highScore =
    localStorage.getItem("highScore") || 0;

    if(score > highScore){
        localStorage.setItem(
        "highScore",
        score
        );

        highScore = score;
    }

    document.getElementById("quizPage")
    .classList.remove("active");

    document.getElementById("resultPage")
    .classList.add("active");

    document.getElementById("welcome")
    .innerHTML =
    "Hello, " + username;

    document.getElementById("score")
    .innerHTML =
    `
    Score : ${score}/5 <br><br>

    Percentage : ${percentage}% <br><br>

    Result : ${result} <br><br>

    ${performance}
    `;

    document.getElementById("highScore")
    .innerHTML =
    "🏆 Highest Score : " +
    highScore;

    document.getElementById("answers")
    .innerHTML =
    `
    <h3>Correct Answers</h3>
    <br>
    1. HTML → Hyper Text Markup Language<br>
    2. CSS<br>
    3. JavaScript<br>
    4. Netscape<br>
    5. .js
    `;
}

function restartQuiz(){
    location.reload();
}

function toggleTheme(){
    document.body.classList.toggle("dark");
}