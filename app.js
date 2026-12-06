const questions = [
    { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
    { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 },
    { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 }
];

let index = 0;
let score = 0;
let answered = false;

function render() {
    document.getElementById('question').textContent = questions[index].text;
    const choicesDiv = document.getElementById('choices');
    choicesDiv.replaceChildren();
    
    document.getElementById('feedback').textContent = '';
    document.getElementById('restart').style.display = 'none';

    questions[index].choices.forEach((choiceText, choiceIndex) => {
        const btn = document.createElement('button');
        btn.textContent = choiceText;
        btn.onclick = () => {
            if (answered) return;
            answered = true;
            if (choiceIndex === questions[index].answer)
            {
                score++;
                document.getElementById('feedback').textContent = "Correct! ";
            } 
            else
            {
                document.getElementById('feedback').textContent = "Wrong! ";
            }
            document.getElementById('score').textContent = `Score: ${score}`;
        };
        choicesDiv.append(btn);
    });
}

document.getElementById('next').onclick = () => {
    if (!answered) {
        document.getElementById('feedback').textContent = "Please select an answer first!";
        return;
    }
    index++;
    answered = false;
    
    if (index < questions.length) {
        render();
    } else {
        document.getElementById('question').textContent = `Quiz Finished! Your final score is ${score} out of ${questions.length}`;
        document.getElementById('choices').replaceChildren();
        document.getElementById('next').style.display = 'none';
        document.getElementById('feedback').textContent = "";
        document.getElementById('restart').style.display = 'block'; 
    }
};

document.getElementById('restart').onclick = () => {
    index = 0;
    score = 0;
    answered = false;
    document.getElementById('next').style.display = 'block';
    document.getElementById('score').textContent = `Score: ${score}`;
    render();
};

render();