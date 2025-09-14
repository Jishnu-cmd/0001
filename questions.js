const gameData = {
    rounds: [
        {
            id: 1,
            name: "Yeah Science, Rich!",
            description: "Solve 3 short tech riddles",
            symbol: "W",
            characterName: "Walter",
            questionsCount: 3,
            pointsPerQuestion: 5,
            timeLimit: 5,
            questions: [
                {
                    id: 1,
                    type: "multiple",
                    question: "I hold all the keys but have no locks, I open windows and power docs.",
                    options: ["Mouse", "Keyboard ", "Hard Drive", "Router"],
                    correct: 1
                },
                {
                    id: 2,
                    type: "multiple", 
                    question: "I live in your pocket and light up your day, calls, texts, and apps are my way.",
                    options: ["Pager", "Smartwatch ", "Smartphone", "Tablet"],
                    correct: 2
                },
                {
                    id: 3,
                    type: "multiple",
                    question: "I have a face but no eyes, I can run but never walk. I keep ticking without a talk.",
                    options: ["CPU", "Clock", "Robot", "Fan"],
                    correct: 1
                }
            ]
        },
        {
            id: 2,
            name: "Better Call Saul",
            description: "Convert hexadecimal / octal values into decimal to crack passwords",
            symbol: "S",
            characterName: "Saul",
            questionsCount: 2,
            pointsPerQuestion: 10,
            timeLimit: 5,
            questions: [
                {
                    id: 1,
                    type: "input",
                    question: "Convert binary 1010 to decimal:",
                    correct: "10"
                },
                {
                    id: 2,
                    type: "input",
                    question: "Convert octal 075 to decimal:",
                    correct: "61"
                }
            ]
        },
        {
            id: 3,
            name: "I Am the Danger",
            description: "Symbol-based math puzzle equations",
            symbol: "H",
            characterName: "Hank",
            questionsCount: 3,
            pointsPerQuestion: 15,
            timeLimit: 10,
            questions: [
                {
                    id: 1,
                    type: "input",
                    question: "& + & + & = 24, \n@ + @ + & = 16, \n@ + # + # = 28,  \n\nWhat is @@ * & + # = ?",
                    explanation: "& = 8, @ = 4, # = 10\nSo: @@ * & + # = 4 * 2 * 8 + 10 = 64 + 10 = 74",
                    correct: "364"
                },
                {
                    id: 2,
                    type: "input",
                    question: "$ + $ + $ = 15, \n% + % + $ = 13, \n% + & + & = 18,  \n\nWhat is $ + % + & = ?",
                    explanation: "$ = 5, % = 4, & = 7\nSo: $ + % + & = 5 + 4 + 7 = 16",
                    correct: "16"
                },
                {
                    id: 3,
                    type: "input",
                    question: "☆ + ☆ + ☆ = 21, \n★ + ★ + ☆ = 17, \n★ + ◆ + ◆ = 22,  \n\nWhat is ☆ + ★ + ◆ = ?",
                    explanation: "☆ = 7, ★ = 5, ◆ = 8.5\nSo: ☆ + ★ + ◆ = 7 + 5 + 8.5 = 20.5",
                    correct: "20.5"
                }
            ]
        },
        {
            id: 4,
            name: "Say My Name",
            description: "Given a small code snippet & input, predict the output",
            symbol: "J",
            characterName: "Jesse",
            questionsCount: 2,
            pointsPerQuestion: 20,
            timeLimit: 15,
            questions: [
                {
                    id: 1,
                    type: "code",
                    question: "What will be the output of this Python code?",
                    code: `for i in range(3):
    print(i)
`,
                    options: ["0 1 2", "1 2 3", "0 1 2 3", "1 2" ],
                    correct: 0
                },
                {
                    id: 2,
                    type: "code",
                    question: "What will be the output of this python code?",
                    code: `x = "Python"
print(x[1])
`,
                    options: ["P", "y", "t", "h"],
                    correct: 1
                }
            ]
        },
        {
            id: 5,
            name: "Heisenberg",
            description: "Direct tech GK questions (CEOs, latest innovations, big tech)",
            symbol: "He",
            characterName: "Heisenberg",
            questionsCount: 5,
            pointsPerQuestion: 5,
            timeLimit: 10,
            questions: [
                {
                    id: 1,
                    type: "multiple",
                    question: "Who is the CEO of Tesla?",
                    options: ["Jeff Bezos", "Elon Musk", "Tim Cook", "Satya Nadella"],
                    correct: 1
                },
                {
                    id: 2,
                    type: "multiple",
                    question: "Which company developed the Android operating system?",
                    options: ["Apple", "Microsoft", "Google", "IBM"],
                    correct: 2
                },
                {
                    id: 3,
                    type: "multiple",
                    question: "Which of these is NOT a programming language?",
                    options: ["Python", "Canvas", "HTML", "Java"],
                    correct: 1
                },
                {
                    id: 4,
                    type: "multiple",
                    question: "Which AI model is developed by OpenAI for natural language understanding?",
                    options: ["GPT", "BERT", "Transformer", "ResNet"],
                    correct: 0
                },
                {
                    id: 5,
                    type: "multiple",
                    question: "What does “IoT” stand for?",
                    options: ["Internet of Technology", "Internet of Things", "Integration of Technology", "Interface of Things"],
                    correct: 1
                }
            ]
        }
    ],
    
    // Breaking Bad quotes for different scenarios
    quotes: {
        correct: [
            "Yeah Science, Rich!",
            "We're gonna make so much money!",
            "That's what I'm talking about!"
        ],
        incorrect: [
            "I am the danger!",
            "You're goddamn right it's wrong!",
            "We need to cook better!"
        ],
        roundComplete: [
            "Say my name.",
            "I am the one who knocks!",
            "Better Call Saul for the next round!"
        ]
    },
    
    // Completion messages based on score
    getCompletionMessage: (score, maxScore) => {
        const percentage = (score / maxScore) * 100;
        
        if (percentage >= 90) {
            return "You are the danger! Perfect chemistry knowledge!";
        } else if (percentage >= 80) {
            return "Yeah Science! You know your stuff, Mr. White would be proud!";
        } else if (percentage >= 70) {
            return "Not bad, but we need to cook better next time!";
        } else if (percentage >= 60) {
            return "Better Call Saul... you need some help!";
        } else {
            return "I am the one who... needs more practice!";
        }
    }
};