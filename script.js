// ========================================
// QUIZZY BEE - QUIZ DATA
// ========================================

const quizData = {
    CPP: {
        easy: [
            { q: "What does C++ stand for?", options: ["C Plus Plus", "C Preprocessor", "C Power Plus", "C Programming Plus"], correct: 0 },
            { q: "Which symbol is used for single-line comments in C++?", options: ["//", "/*", "#", "<!--"], correct: 0 },
            { q: "What is the correct syntax to output 'Hello World' in C++?", options: ["print('Hello World')", "cout << 'Hello World'", "Console.WriteLine('Hello World')", "echo 'Hello World'"], correct: 1 },
            { q: "Which header file is used for input/output operations?", options: ["stdio.h", "iostream", "conio.h", "stdlib.h"], correct: 1 },
            { q: "What is the size of int data type in C++ (typically)?", options: ["2 bytes", "4 bytes", "8 bytes", "1 byte"], correct: 1 }
        ],
        medium: [
            { q: "What is the purpose of a destructor in C++?", options: ["To construct objects", "To deallocate memory", "To initialize variables", "To declare functions"], correct: 1 },
            { q: "Which keyword is used for inheritance in C++?", options: ["extends", "implements", ":", "inherits"], correct: 2 },
            { q: "What is function overloading?", options: ["Multiple functions with same name but different parameters", "Multiple classes with same name", "Multiple variables with same name", "Recursive function calls"], correct: 0 },
            { q: "What does STL stand for?", options: ["Standard Template Library", "System Type Library", "Structured Template Language", "Static Type Library"], correct: 0 },
            { q: "Which operator is used to access members of a class through a pointer?", options: [".", "::", "->", "*"], correct: 2 }
        ],
        hard: [
            { q: "What is the diamond problem in C++?", options: ["Memory leak issue", "Multiple inheritance ambiguity", "Compilation error", "Runtime exception"], correct: 1 },
            { q: "What is RAII in C++?", options: ["Resource Acquisition Is Initialization", "Random Access Input Interface", "Runtime Allocation Integration", "Reference Assignment Interface"], correct: 0 },
            { q: "What is the purpose of virtual keyword in C++?", options: ["Memory optimization", "Enable runtime polymorphism", "Increase compilation speed", "Prevent inheritance"], correct: 1 },
            { q: "What is move semantics in C++11?", options: ["Moving files", "Transferring ownership of resources", "Moving code blocks", "Relocating memory"], correct: 1 },
            { q: "What does the keyword 'constexpr' indicate?", options: ["Constant expression", "Constructor expression", "Conditional expression", "Complex expression"], correct: 0 }
        ]
    },
    SoftwareDevelopment: {
        easy: [
            { q: "What does SDLC stand for?", options: ["Software Development Life Cycle", "System Design Life Cycle", "Software Design Language Code", "System Development Language Cycle"], correct: 0 },
            { q: "Which is the first phase of SDLC?", options: ["Design", "Testing", "Requirement Analysis", "Implementation"], correct: 2 },
            { q: "What is version control?", options: ["Checking software version", "Managing changes to source code", "Controlling user access", "Version numbering system"], correct: 1 },
            { q: "What does IDE stand for?", options: ["Integrated Development Environment", "Internal Development Engine", "Interactive Design Editor", "Integrated Design Environment"], correct: 0 },
            { q: "What is debugging?", options: ["Finding and fixing errors", "Designing software", "Writing documentation", "Testing performance"], correct: 0 }
        ],
        medium: [
            { q: "What is Agile methodology?", options: ["Waterfall approach", "Iterative development approach", "Sequential design process", "Documentation-driven development"], correct: 1 },
            { q: "What does CI/CD stand for?", options: ["Continuous Integration/Continuous Deployment", "Code Integration/Code Deployment", "Continuous Installation/Continuous Development", "Central Integration/Central Deployment"], correct: 0 },
            { q: "What is a sprint in Scrum?", options: ["Fast coding session", "Time-boxed iteration", "Testing phase", "Deployment process"], correct: 1 },
            { q: "What is refactoring?", options: ["Rewriting entire code", "Restructuring code without changing behavior", "Fixing bugs", "Adding new features"], correct: 1 },
            { q: "What is technical debt?", options: ["Money owed to developers", "Cost of rework caused by quick solutions", "Project budget deficit", "Hardware costs"], correct: 1 }
        ],
        hard: [
            { q: "What is the SOLID principle in software design?", options: ["Database design pattern", "Object-oriented design principles", "Testing methodology", "Deployment strategy"], correct: 1 },
            { q: "What is microservices architecture?", options: ["Small codebase", "Architectural style with independent services", "Minimalist design", "Micro-optimization technique"], correct: 1 },
            { q: "What is Test-Driven Development (TDD)?", options: ["Testing after development", "Writing tests before code", "Automated testing only", "Manual testing approach"], correct: 1 },
            { q: "What is the purpose of design patterns?", options: ["UI design templates", "Reusable solutions to common problems", "Database schemas", "Color schemes"], correct: 1 },
            { q: "What is DevOps?", options: ["Development tools", "Collaboration between Dev and Ops teams", "Development optimization", "Device operations"], correct: 1 }
        ]
    },
    ComputerArchitecture: {
        easy: [
            { q: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Processing Unit", "Central Program Unit", "Computer Program Unit"], correct: 0 },
            { q: "What is the basic unit of memory?", options: ["Bit", "Byte", "Word", "Nibble"], correct: 0 },
            { q: "How many bits are in a byte?", options: ["4", "8", "16", "32"], correct: 1 },
            { q: "What is RAM?", options: ["Read Access Memory", "Random Access Memory", "Rapid Access Memory", "Read All Memory"], correct: 1 },
            { q: "Which is a type of primary memory?", options: ["Hard Disk", "RAM", "CD-ROM", "USB Drive"], correct: 1 }
        ],
        medium: [
            { q: "What is the von Neumann architecture?", options: ["Network architecture", "Computer architecture with shared memory", "GPU architecture", "Mobile architecture"], correct: 1 },
            { q: "What is cache memory?", options: ["Permanent storage", "Fast temporary storage", "Virtual memory", "Secondary storage"], correct: 1 },
            { q: "What does ALU stand for?", options: ["Arithmetic Logic Unit", "Advanced Logic Unit", "Automatic Logic Unit", "Arithmetic Language Unit"], correct: 0 },
            { q: "What is instruction pipelining?", options: ["Data storage method", "Overlapping execution of instructions", "Memory management", "Cache organization"], correct: 1 },
            { q: "What is the purpose of control unit?", options: ["Arithmetic operations", "Direct computer operations", "Store data", "Display output"], correct: 1 }
        ],
        hard: [
            { q: "What is the Harvard architecture?", options: ["Separate instruction and data memory", "Single memory for both", "Network architecture", "GPU design"], correct: 0 },
            { q: "What is superscalar architecture?", options: ["Large-scale systems", "Multiple instructions per clock cycle", "High-speed memory", "Advanced cooling system"], correct: 1 },
            { q: "What is memory interleaving?", options: ["Data encryption", "Accessing multiple memory banks", "Cache coherence", "Virtual memory technique"], correct: 1 },
            { q: "What is cache coherence?", options: ["Cache size optimization", "Consistency of shared data in multiple caches", "Cache replacement policy", "Cache access speed"], correct: 1 },
            { q: "What is RISC architecture?", options: ["Reduced Instruction Set Computer", "Rapid Instruction Set Computer", "Random Instruction Set Computer", "Regular Instruction Set Computer"], correct: 0 }
        ]
    },
    OperatingSystem: {
        easy: [
            { q: "What is an operating system?", options: ["Application software", "System software managing hardware", "Programming language", "Database system"], correct: 1 },
            { q: "Which is NOT an operating system?", options: ["Windows", "Linux", "Oracle", "macOS"], correct: 2 },
            { q: "What is the kernel?", options: ["Outer layer of OS", "Core of operating system", "User interface", "Application program"], correct: 1 },
            { q: "What is multitasking?", options: ["Multiple users", "Multiple programs running simultaneously", "Multiple computers", "Multiple windows"], correct: 1 },
            { q: "What does GUI stand for?", options: ["General User Interface", "Graphical User Interface", "Global User Interface", "Generic User Interface"], correct: 1 }
        ],
        medium: [
            { q: "What is a process?", options: ["Program stored on disk", "Program in execution", "System file", "Hardware component"], correct: 1 },
            { q: "What is virtual memory?", options: ["RAM only", "Using disk space as RAM", "Cache memory", "ROM"], correct: 1 },
            { q: "What is a semaphore?", options: ["Memory type", "Synchronization primitive", "File system", "Network protocol"], correct: 1 },
            { q: "What is context switching?", options: ["Changing programs", "Switching between processes", "Changing users", "Switching computers"], correct: 1 },
            { q: "What is thrashing?", options: ["Deleting files", "Excessive paging activity", "Fast processing", "Memory allocation"], correct: 1 }
        ],
        hard: [
            { q: "What is the dining philosophers problem?", options: ["Scheduling algorithm", "Synchronization and deadlock problem", "Memory management issue", "File system problem"], correct: 1 },
            { q: "What is the purpose of TLB?", options: ["Store programs", "Speed up virtual address translation", "Manage files", "Handle interrupts"], correct: 1 },
            { q: "What is priority inversion?", options: ["Reversing process order", "Lower priority task blocking higher priority task", "Inverting memory addresses", "Changing user permissions"], correct: 1 },
            { q: "What is copy-on-write?", options: ["File backup method", "Memory optimization technique", "Data encryption", "Network protocol"], correct: 1 },
            { q: "What is the banker's algorithm used for?", options: ["Financial calculations", "Deadlock avoidance", "Memory allocation", "Scheduling"], correct: 1 }
        ]
    }
};

// ========================================
// STATE VARIABLES
// ========================================

let currentCategory = '';
let currentDifficulty = '';
let questions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let timePerQuestion = [];
let timer = 30;
let timerInterval = null;
let questionStartTime = 0;
let pieChart = null;
let barChart = null;

// ========================================
// DOM ELEMENTS
// ========================================

const landingPage = document.getElementById('landingPage');
const quizPage = document.getElementById('quizPage');
const resultsPage = document.getElementById('resultsPage');

const categorySelect = document.getElementById('categorySelect');
const difficultySelect = document.getElementById('difficultySelect');
const startQuizBtn = document.getElementById('startQuizBtn');

const currentQuestionNum = document.getElementById('currentQuestionNum');
const totalQuestionsSpan = document.getElementById('totalQuestions');
const timerDisplay = document.getElementById('timer');
const timerContainer = document.getElementById('timerDisplay');
const progressFill = document.getElementById('progressFill');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');

const correctCount = document.getElementById('correctCount');
const incorrectCount = document.getElementById('incorrectCount');
const percentageScore = document.getElementById('percentageScore');
const avgTime = document.getElementById('avgTime');
const totalTime = document.getElementById('totalTime');
const quizCategory = document.getElementById('quizCategory');
const quizDifficulty = document.getElementById('quizDifficulty');
const questionReview = document.getElementById('questionReview');
const restartQuizBtn = document.getElementById('restartQuizBtn');

// ========================================
// EVENT LISTENERS
// ========================================

startQuizBtn.addEventListener('click', startQuiz);
restartQuizBtn.addEventListener('click', resetQuiz);

// ========================================
// CORE FUNCTIONS
// ========================================

function startQuiz() {
    currentCategory = categorySelect.value;
    currentDifficulty = difficultySelect.value;

    if (!currentCategory || !currentDifficulty) {
        alert('Please select both category and difficulty level!');
        return;
    }

    questions = quizData[currentCategory][currentDifficulty];
    currentQuestionIndex = 0;
    userAnswers = [];
    timePerQuestion = [];

    totalQuestionsSpan.textContent = questions.length;
    
    showScreen('quiz');
    displayQuestion();
}

function displayQuestion() {
    if (currentQuestionIndex >= questions.length) {
        showResults();
        return;
    }

    const question = questions[currentQuestionIndex];
    
    currentQuestionNum.textContent = currentQuestionIndex + 1;
    
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressFill.style.width = progress + '%';
    
    questionText.textContent = question.q;
    
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.id = `option${index}`;
        button.textContent = `${index + 1}. ${option}`;
        button.addEventListener('click', () => selectAnswer(index));
        optionsContainer.appendChild(button);
    });
    
    timer = 30;
    questionStartTime = Date.now();
    updateTimer();
    startTimer();
}

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    
    timerInterval = setInterval(() => {
        timer--;
        updateTimer();
        
        if (timer <= 5) {
            timerContainer.classList.add('warning');
        }
        
        if (timer <= 0) {
            clearInterval(timerInterval);
            selectAnswer(-1);
        }
    }, 1000);
}

function updateTimer() {
    timerDisplay.textContent = timer;
}

function selectAnswer(answerIndex) {
    clearInterval(timerInterval);
    timerContainer.classList.remove('warning');
    
    const timeTaken = 30 - timer;
    userAnswers.push(answerIndex);
    timePerQuestion.push(timeTaken);
    
    currentQuestionIndex++;
    displayQuestion();
}

function showResults() {
    showScreen('results');
    
    let correct = 0;
    let incorrect = 0;
    
    userAnswers.forEach((answer, index) => {
        if (answer === questions[index].correct) {
            correct++;
        } else {
            incorrect++;
        }
    });
    
    const total = questions.length;
    const percentage = ((correct / total) * 100).toFixed(1);
    const averageTime = (timePerQuestion.reduce((a, b) => a + b, 0) / total).toFixed(1);
    const totalTimeTaken = timePerQuestion.reduce((a, b) => a + b, 0);
    
    correctCount.textContent = correct;
    incorrectCount.textContent = incorrect;
    percentageScore.textContent = percentage + '%';
    avgTime.textContent = averageTime + 's';
    totalTime.textContent = totalTimeTaken + 's';
    
    const categoryNames = {
        'CPP': 'C++ Programming',
        'SoftwareDevelopment': 'Software Development',
        'ComputerArchitecture': 'Computer Organization & Architecture',
        'OperatingSystem': 'Operating System'
    };
    
    quizCategory.textContent = categoryNames[currentCategory] || currentCategory;
    quizDifficulty.textContent = currentDifficulty.charAt(0).toUpperCase() + currentDifficulty.slice(1);
    
    displayCharts(correct, incorrect);
    displayQuestionReview();
}

function displayCharts(correct, incorrect) {
    // Destroy existing charts if they exist
    if (pieChart) {
        pieChart.destroy();
        pieChart = null;
    }
    if (barChart) {
        barChart.destroy();
        barChart = null;
    }
    
    const pieCtx = document.getElementById('pieChart').getContext('2d');
    const barCtx = document.getElementById('barChart').getContext('2d');
    
    pieChart = new Chart(pieCtx, {
        type: 'pie',
        data: {
            labels: ['Correct', 'Incorrect'],
            datasets: [{
                data: [correct, incorrect],
                backgroundColor: ['#28a745', '#dc3545'],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: {
                            size: 14,
                            weight: 'bold'
                        },
                        padding: 15
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
    
    barChart = new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: questions.map((_, index) => `Q${index + 1}`),
            datasets: [{
                label: 'Time Spent (seconds)',
                data: timePerQuestion,
                backgroundColor: timePerQuestion.map((_, index) => 
                    userAnswers[index] === questions[index].correct ? '#28a745' : '#dc3545'
                ),
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 30,
                    ticks: {
                        font: {
                            size: 12,
                            weight: 'bold'
                        }
                    },
                    title: {
                        display: true,
                        text: 'Seconds',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                },
                x: {
                    ticks: {
                        font: {
                            size: 12,
                            weight: 'bold'
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Time: ${context.parsed.y}s`;
                        }
                    }
                }
            }
        }
    });
}

function displayQuestionReview() {
    questionReview.innerHTML = '';
    
    questions.forEach((question, index) => {
        const isCorrect = userAnswers[index] === question.correct;
        
        const item = document.createElement('div');
        item.className = `review-item ${isCorrect ? 'correct' : 'incorrect'}`;
        
        const questionDiv = document.createElement('div');
        questionDiv.className = 'review-question';
        questionDiv.textContent = `Question ${index + 1}: ${question.q}`;
        
        const userAnswerDiv = document.createElement('div');
        userAnswerDiv.className = 'review-answer user-answer';
        const userAnswerText = userAnswers[index] === -1 ? 'No answer (Time expired)' : question.options[userAnswers[index]];
        userAnswerDiv.innerHTML = `Your answer: <strong>${userAnswerText}</strong>`;
        
        const timeDiv = document.createElement('div');
        timeDiv.className = 'review-time';
        timeDiv.textContent = `Time taken: ${timePerQuestion[index]}s`;
        
        item.appendChild(questionDiv);
        item.appendChild(userAnswerDiv);
        
        if (!isCorrect) {
            const correctAnswerDiv = document.createElement('div');
            correctAnswerDiv.className = 'review-answer correct-answer';
            correctAnswerDiv.innerHTML = `Correct answer: <strong>${question.options[question.correct]}</strong>`;
            item.appendChild(correctAnswerDiv);
        }
        
        item.appendChild(timeDiv);
        questionReview.appendChild(item);
    });
}

function resetQuiz() {
    // Destroy charts
    if (pieChart) {
        pieChart.destroy();
        pieChart = null;
    }
    if (barChart) {
        barChart.destroy();
        barChart = null;
    }
    
    // Reset all state variables
    currentCategory = '';
    currentDifficulty = '';
    questions = [];
    currentQuestionIndex = 0;
    userAnswers = [];
    timePerQuestion = [];
    timer = 30;
    
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    // Clear question review
    questionReview.innerHTML = '';
    
    // Reset form selections
    categorySelect.value = '';
    difficultySelect.value = '';
    
    showScreen('landing');
}

function showScreen(screen) {
    landingPage.classList.remove('active');
    quizPage.classList.remove('active');
    resultsPage.classList.remove('active');
    
    if (screen === 'landing') {
        landingPage.classList.add('active');
    } else if (screen === 'quiz') {
        quizPage.classList.add('active');
    } else if (screen === 'results') {
        resultsPage.classList.add('active');
    }
}