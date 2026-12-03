"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Users, Target, Timer } from "lucide-react"
import ogimage from '/public/og-image.png'

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
}

interface Team {
  id: string
  name: string
  score: number
  color: string
}

interface GameState {
  currentQuestionIndex: number
  currentTeamIndex: number
  passCount: number // 0 = original turn, 1 = first pass, 2 = second pass, 3 = third pass
  timeLeft: number
  isTimerRunning: boolean
  selectedAnswer: number | null
  showAnswer: boolean
  gamePhase: "setup" | "playing" | "finished"
}


export const questions: Question[] = [
  {
    id: 1,
    question: "What physical quantity does a light-year measure?",
    options: ["Speed of light", "Distance travelled by light in one year", "Energy of light", "Wavelength of light", "Intensity of light"],
    correctAnswer: 1,
  },
  {
    id: 2,
    question: "Which process converts light energy into chemical energy in green plants?",
    options: ["Respiration", "Transpiration", "Photosynthesis", "Fermentation", "Decomposition"],
    correctAnswer: 2,
  },
  {
    id: 3,
    question: "Which particle has a negative electric charge?",
    options: ["Proton", "Neutron", "Electron", "Alpha particle", "Positron"],
    correctAnswer: 2,
  },
  {
    id: 4,
    question: "Why does water boil at a lower temperature at high altitudes?",
    options: ["Lower oxygen concentration", "Lower atmospheric pressure", "Higher gravity", "Higher water density", "Greater solar radiation"],
    correctAnswer: 1,
  },
  {
    id: 5,
    question: "What is the SI unit of electrical resistance?",
    options: ["Volt", "Ampere", "Watt", "Ohm", "Coulomb"],
    correctAnswer: 3,
  },
  {
    id: 6,
    question: "Which organ primarily produces insulin in the human body?",
    options: ["Liver", "Pancreas", "Kidney", "Thyroid", "Gallbladder"],
    correctAnswer: 1,
  },
  {
    id: 7,
    question: "Why can sound waves not travel through a vacuum?",
    options: ["A vacuum has no temperature", "Sound requires a medium to travel", "A vacuum has no gravity", "Sound travels only through water", "A vacuum reflects sound"],
    correctAnswer: 1,
  },
  {
    id: 8,
    question: "In which pH range is an acidic solution generally found?",
    options: ["Below 7", "Exactly 7", "Above 7", "Above 14", "Only 0"],
    correctAnswer: 0,
  },
  {
    id: 9,
    question: "In which layer of Earth’s atmosphere is the ozone layer mainly found?",
    options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere", "Exosphere"],
    correctAnswer: 1,
  },
  {
    id: 10,
    question: "If 40% of a number is 72, what is 25% of that number?",
    options: ["40", "45", "50", "54", "60"],
    correctAnswer: 1,
  },
  {
    id: 11,
    question: "If x + 1/x = 5, what is the value of x² + 1/x²?",
    options: ["15", "21", "23", "25", "27"],
    correctAnswer: 2,
  },
  {
    id: 12,
    question: "An item's price is increased by 20% and then decreased by 20%. What is the final change from the original price?",
    options: ["4% increase", "No change", "4% decrease", "8% decrease", "2% decrease"],
    correctAnswer: 2,
  },
  {
    id: 13,
    question: "What is the 20th term of the arithmetic sequence 6, 10, 14, 18, ...?",
    options: ["78", "80", "82", "84", "86"],
    correctAnswer: 2,
  },
  {
    id: 14,
    question: "When two dice are rolled together, what is the probability of getting a sum of 9?",
    options: ["1/12", "1/9", "1/6", "5/36", "1/4"],
    correctAnswer: 1,
  },
  {
    id: 15,
    question: "The angles of a triangle are in the ratio 2:3:4. What is the largest angle?",
    options: ["60°", "70°", "80°", "90°", "100°"],
    correctAnswer: 2,
  },
  {
    id: 16,
    question: "If 3x − 7 = 2x + 9, what is the value of x?",
    options: ["12", "14", "16", "18", "20"],
    correctAnswer: 2,
  },
  {
    id: 17,
    question: "If the radius of a circle is doubled, how many times does its area increase?",
    options: ["2 times", "3 times", "4 times", "6 times", "8 times"],
    correctAnswer: 2,
  },
  {
    id: 18,
    question: "A dataset has a mean of 18 across 5 numbers. If a new number, 24, is added, what is the new mean?",
    options: ["18", "19", "20", "21", "22"],
    correctAnswer: 1,
  },
  {
    id: 19,
    question: "What is the main function of the ALU in a CPU?",
    options: ["Store files permanently", "Perform arithmetic and logical operations", "Connect to the internet", "Display images on the screen", "Supply electrical power"],
    correctAnswer: 1,
  },
  {
    id: 20,
    question: "What is the length of an IPv4 address?",
    options: ["16 bits", "32 bits", "64 bits", "128 bits", "256 bits"],
    correctAnswer: 1,
  },
  {
    id: 21,
    question: "What is the main characteristic of a primary key in a database?",
    options: ["It must contain duplicate values", "It uniquely identifies each record", "It is always empty", "It deletes a table", "It is used only for images"],
    correctAnswer: 1,
  },
  {
    id: 22,
    question: "Which type of memory is volatile?",
    options: ["ROM", "SSD", "RAM", "DVD", "Hard disk"],
    correctAnswer: 2,
  },
  {
    id: 23,
    question: "What main security feature does HTTPS provide on the web?",
    options: ["It doubles website speed", "It blocks advertisements in the browser", "It encrypts communication between the server and browser", "It runs websites without the internet", "It automatically removes viruses"],
    correctAnswer: 2,
  },
  {
    id: 24,
    question: "What is the primary function of DNS on a computer network?",
    options: ["Convert domain names into IP addresses", "Compress files", "Encrypt emails", "Print data", "Record the screen"],
    correctAnswer: 0,
  },
  {
    id: 25,
    question: "What is the binary representation of the decimal number 45?",
    options: ["100101", "101101", "101011", "110101", "100111"],
    correctAnswer: 1,
  },
  {
    id: 26,
    question: "In programming, what does recursion mean?",
    options: ["Using the same code in many files", "A function calling itself", "Running a program without compiling", "Sorting data", "Deleting a variable"],
    correctAnswer: 1,
  },
  {
    id: 27,
    question: "Which is the deepest ocean trench in the world?",
    options: ["Java Trench", "Tonga Trench", "Mariana Trench", "Puerto Rico Trench", "Philippine Trench"],
    correctAnswer: 2,
  },
  {
    id: 28,
    question: "At which coordinates do the Equator and the Prime Meridian intersect?",
    options: ["0° latitude and 0° longitude", "23.5° N and 0° longitude", "0° latitude and 180° longitude", "66.5° S and 0° longitude", "90° N and 0° longitude"],
    correctAnswer: 0,
  },
  {
    id: 29,
    question: "Which is the world’s largest landlocked country by area?",
    options: ["मङ्गोलिया", "चाड", "कजाकिस्तान", "नाइजर", "बोलिभिया"],
    correctAnswer: 2,
  },
  {
    id: 30,
    question: "On which continent is the Andes mountain range primarily located?",
    options: ["North America", "South America", "Europe", "Africa", "Asia"],
    correctAnswer: 1,
  },
  {
    id: 31,
    question: "Which river has the greatest water discharge in the world?",
    options: ["Nile", "Amazon", "Yangtze", "Mississippi", "Congo"],
    correctAnswer: 1,
  },
  {
    id: 32,
    question: "The Sahara Desert is located on which continent?",
    options: ["Asia", "Africa", "Australia", "South America", "Europe"],
    correctAnswer: 1,
  },
  {
    id: 33,
    question: "The “Ring of Fire” is a major volcanic and seismic zone surrounding which ocean?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific", "Southern"],
    correctAnswer: 3,
  },
  {
    id: 34,
    question: "Which country is commonly known as the 'Land of a Thousand Lakes'?",
    options: ["Sweden", "Finland", "Norway", "Iceland", "Denmark"],
    correctAnswer: 1,
  },
  {
    id: 35,
    question: "Deficiency of which vitamin can cause difficulty seeing in dim light?",
    options: ["Vitamin A", "Vitamin B₁₂", "Vitamin C", "Vitamin D", "Vitamin K"],
    correctAnswer: 0,
  },
  {
    id: 36,
    question: "What is the main role of platelets in the blood?",
    options: ["Carry oxygen", "Destroy pathogens", "Help blood clot", "Produce hormones", "Create carbon dioxide"],
    correctAnswer: 2,
  },
  {
    id: 37,
    question: "Antibiotics are primarily used to treat infections caused by which type of microorganism?",
    options: ["Viruses", "Bacteria", "All types of parasites", "Prions", "Allergy-causing dust"],
    correctAnswer: 1,
  },
  {
    id: 38,
    question: "Where are red blood cells (RBCs) mainly produced in the human body?",
    options: ["Lungs", "Red bone marrow", "Brain", "Pancreas", "Gallbladder"],
    correctAnswer: 1,
  },
  {
    id: 39,
    question: "Which of the following is a common sign of dehydration?",
    options: ["Passing large amounts of very pale urine", "Dry mouth and reduced urination", "A consistently lower body temperature", "Suddenly sharper eyesight", "An unusually increased appetite"],
    correctAnswer: 1,
  },
  {
    id: 40,
    question: "How does insulin help reduce blood glucose levels?",
    options: ["By helping cells absorb glucose", "By removing oxygen from the lungs", "By destroying red blood cells", "By completely stopping digestion", "By producing salt in the kidneys"],
    correctAnswer: 0,
  },
  {
    id: 41,
    question: "How does tuberculosis (TB) mainly spread from one person to another?",
    options: ["Contaminated water", "Infectious droplets released into the air", "Mosquito bites", "Blood group incompatibility", "Sweating on the skin"],
    correctAnswer: 1,
  },
  {
    id: 42,
    question: "How do vaccines prepare the body to fight a disease?",
    options: ["By permanently raising blood pressure", "By training the immune system to recognize a pathogen", "By removing all bacteria from the body", "By doubling red blood cell count", "By lowering body temperature"],
    correctAnswer: 1,
  },
  {
    id: 43,
    question: "Which is the longest river system in Nepal?",
    options: ["Koshi", "Gandaki", "Karnali", "Bagmati", "Mahakali"],
    correctAnswer: 2,
  },
  {
    id: 44,
    question: "Between which two geographical regions is the Chure range located in Nepal?",
    options: ["Himalaya and high Himalaya", "Mahabharat Range and Terai", "Mahabharat Range and Himalaya", "Inner Terai and Himalaya", "Terai and Indian Peninsula"],
    correctAnswer: 1,
  },
  {
    id: 45,
    question: "Which is the largest national park in Nepal by area?",
    options: ["Chitwan", "Bardiya", "Shey-Phoksundo", "Langtang", "Makalu-Barun"],
    correctAnswer: 2,
  },
  {
    id: 46,
    question: "In which district of Nepal is Rara Lake located?",
    options: ["Dolpa", "Mugu", "Humla", "Jumla", "Kalikot"],
    correctAnswer: 1,
  },
  {
    id: 47,
    question: "Which longitude is used as the basis for Nepal Standard Time?",
    options: ["80° E", "82°30′ E", "85° E", "86°15′ E", "90° E"],
    correctAnswer: 3,
  },
  {
    id: 48,
    question: "Which river system drains a large part of eastern Nepal?",
    options: ["Karnali", "Mahakali", "Koshi", "Rapti", "Babai"],
    correctAnswer: 2,
  },
  {
    id: 49,
    question: "Kechana Kalan, the lowest point of Nepal, is located in which district?",
    options: ["Morang", "Jhapa", "Sunsari", "Saptari", "Ilam"],
    correctAnswer: 1,
  },
  {
    id: 50,
    question: "What is the officially recognized height of Mount Everest in Nepal?",
    options: ["8,848 m", "8,849 m", "8,850 m", "8,851 m", "8,852 m"],
    correctAnswer: 1,
  },
];

const teams: Team[] = [
  { id: "A", name: "Team A", score: 0, color: "bg-red-500" },
  { id: "B", name: "Team B", score: 0, color: "bg-blue-500" },
  { id: "C", name: "Team C", score: 0, color: "bg-green-500" },
  { id: "D", name: "Team D", score: 0, color: "bg-purple-500" },
]

export default function QuizCompetition() {
  const [teamScores, setTeamScores] = useState<Team[]>(teams)
  const [gameState, setGameState] = useState<GameState>({
    currentQuestionIndex: 0,
    currentTeamIndex: 0,
    passCount: 0,
    timeLeft: 60,
    isTimerRunning: false,
    selectedAnswer: null,
    showAnswer: false,
    gamePhase: "setup",
  })

  const currentQuestion = questions[gameState.currentQuestionIndex]
  const currentTeam = teamScores[gameState.currentTeamIndex]

  // Get timer duration based on pass count
  const getTimerDuration = (passCount: number): number => {
    switch (passCount) {
      case 0:
        return 60 // Original turn
      case 1:
        return 30 // First pass
      case 2:
        return 30 // Second pass
      case 3:
        return 20 // Third pass
      default:
        return 60
    }
  }

  // Get points based on pass count
  const getPoints = (passCount: number): number => {
    switch (passCount) {
      case 0:
        return 5 // Original turn
      case 1:
        return 3 // First pass
      case 2:
        return 2 // Second pass
      case 3:
        return 2 // Third pass
      default:
        return 0
    }
  }

  const startGame = () => {
    setGameState((prev) => ({
      ...prev,
      gamePhase: "playing",
      isTimerRunning: true,
      timeLeft: 60,
    }))
  }

  const nextQuestion = useCallback(() => {
    if (gameState.currentQuestionIndex < questions.length - 1) {
      // Move to next question, reset to first team
      const nextTeamIndex = (gameState.currentQuestionIndex + 1) % 4
      setGameState((prev) => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        currentTeamIndex: nextTeamIndex,
        passCount: 0,
        timeLeft: 60,
        selectedAnswer: null,
        showAnswer: false,
        isTimerRunning: true,
      }))
    } else {
      // Game finished
      setGameState((prev) => ({
        ...prev,
        gamePhase: "finished",
        isTimerRunning: false,
      }))
    }
  }, [gameState.currentQuestionIndex])

  const passToNextTeam = useCallback(() => {
    if (gameState.passCount < 3) {
      // Pass to next team
      const nextTeamIndex = (gameState.currentTeamIndex + 1) % 4
      const nextPassCount = gameState.passCount + 1
      const nextTimerDuration = getTimerDuration(nextPassCount)

      setGameState((prev) => ({
        ...prev,
        currentTeamIndex: nextTeamIndex,
        passCount: nextPassCount,
        timeLeft: nextTimerDuration,
        selectedAnswer: null,
        showAnswer: false,
        isTimerRunning: true,
      }))
    } else {
      // All teams have tried, move to next question
      setTimeout(() => {
        nextQuestion()
      }, 2000)
    }
  }, [gameState.currentTeamIndex, gameState.passCount, nextQuestion])

  const handleAnswer = (answerIndex: number) => {
    if (gameState.showAnswer) return

    setGameState((prev) => ({
      ...prev,
      selectedAnswer: answerIndex,
      showAnswer: true,
      isTimerRunning: false,
    }))

    const isCorrect = answerIndex === currentQuestion.correctAnswer

    if (isCorrect) {
      // Award points to current team
      const points = getPoints(gameState.passCount)
      setTeamScores((prev) =>
        prev.map((team) => (team.id === currentTeam.id ? { ...team, score: team.score + points } : team)),
      )

      // Move to next question after delay
      setTimeout(() => {
        nextQuestion()
      }, 2000)
    } else {
      // Wrong answer, pass to next team or next question
      setTimeout(() => {
        passToNextTeam()
      }, 2000)
    }
  }

  const handleTimeUp = useCallback(() => {
    if (!gameState.isTimerRunning) return

    setGameState((prev) => ({
      ...prev,
      isTimerRunning: false,
      showAnswer: true,
    }))

    setTimeout(() => {
      passToNextTeam()
    }, 2000)
  }, [gameState.isTimerRunning, passToNextTeam])

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout

    if (gameState.isTimerRunning && gameState.timeLeft > 0) {
      interval = setInterval(() => {
        setGameState((prev) => {
          if (prev.timeLeft <= 1) {
            handleTimeUp()
            return { ...prev, timeLeft: 0 }
          }
          return { ...prev, timeLeft: prev.timeLeft - 1 }
        })
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [gameState.isTimerRunning, gameState.timeLeft, handleTimeUp])

  const getButtonColor = (optionIndex: number) => {
    if (!gameState.showAnswer) return "bg-slate-600 hover:bg-slate-700"

    // If someone selected the correct answer, highlight it green
    if (gameState.selectedAnswer === currentQuestion.correctAnswer && optionIndex === currentQuestion.correctAnswer) {
      return "bg-green-500"
    }

    // If someone selected a wrong answer, highlight their selection red
    if (optionIndex === gameState.selectedAnswer && gameState.selectedAnswer !== currentQuestion.correctAnswer) {
      return "bg-red-500"
    }

    // If no one got it right and we're at the end (passCount = 3 and showing answer), highlight correct answer
    if (
      gameState.passCount >= 3 &&
      gameState.selectedAnswer !== currentQuestion.correctAnswer &&
      optionIndex === currentQuestion.correctAnswer
    ) {
      return "bg-green-500"
    }

    return "bg-gray-400"
  }

  const getFinalRankings = () => {
    return [...teamScores].sort((a, b) => b.score - a.score).map((team, index) => ({ ...team, position: index + 1 }))
  }

  const getPassLabel = (passCount: number) => {
    switch (passCount) {
      case 0:
        return "Origin Turn"
      case 1:
        return "First Pass"
      case 2:
        return "Second Pass"
      case 3:
        return "Final Pass"
      default:
        return "Turn"
    }
  }

  if (gameState.gamePhase === "setup") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-cyan-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-4xl">
          <CardHeader className="text-center">
            <CardTitle className="text-4xl font-bold text-indigo-600 mb-4">
              <Users className="inline-block mr-2" />
              Nepal Police School Quiz Developed By <a href="https://punote.com" target="blank">Rajan Bhandari</a>
            </CardTitle>
            <p className="text-lg text-gray-600">4 - Team Competition • 50 Questions • Turn-Based Gameplay</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {teams.map((team) => (
                <div key={team.id} className="bg-white p-4 rounded-lg border-2 border-gray-200 text-center">
                  <div
                    className={`w-12 h-12 ${team.color} rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold text-xl`}
                  >
                    {team.id}
                  </div>
                  <h3 className="font-semibold text-lg">{team.name}</h3>
                </div>
              ))}
            </div>

            <div className="bg-white p-6 rounded-lg border-2 border-gray-200">
              <h3 className="text-xl font-bold mb-4 text-center">Game Rules</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold mb-2">⏱️ Timer Rules:</h4>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Origin turn: 60 seconds</li>
                    <li>• First pass: 30 seconds</li>
                    <li>• Second pass: 30 seconds</li>
                    <li>• Final pass: 20 seconds</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">🏆 Scoring System:</h4>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Original turn: 5 points</li>
                    <li>• First pass: 3 points</li>
                    <li>• Second/Final pass: 2 points</li>
                    <li>• Wrong answer: 0 points</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="text-center">
              
              <Button onClick={startGame} size="lg" className="bg-indigo-600 hover:bg-indigo-700 px-8 py-3">
                <Target className="mr-2" />
                Start PPMSS Quiz Context
              </Button>
              
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (gameState.gamePhase === "finished") {
    const rankings = getFinalRankings()

    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 flex items-center justify-center p-4">
        
        <Card className="w-full max-w-4xl">
          <CardHeader className="text-center">
            <CardTitle className="text-4xl font-bold text-orange-600 mb-4">
              <Trophy className="inline-block mr-2" />
              Competition Complete!
            </CardTitle>
            <p className="text-lg text-gray-600">Final Standings</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {rankings.map((team, index) => (
                <div
                  key={team.id}
                  className={`p-6 rounded-lg border-2 flex items-center justify-between ${
                    index === 0
                      ? "bg-yellow-100 border-yellow-400"
                      : index === 1
                        ? "bg-gray-100 border-gray-400"
                        : index === 2
                          ? "bg-orange-100 border-orange-400"
                          : "bg-white border-gray-200"
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${
                        index === 0
                          ? "bg-yellow-500 text-white"
                          : index === 1
                            ? "bg-gray-500 text-white"
                            : index === 2
                              ? "bg-orange-500 text-white"
                              : "bg-slate-500 text-white"
                      }`}
                    >
                      {team.position}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{team.name}</h3>
                      <p className="text-gray-600">
                        {index === 0
                          ? "🏆 Champion"
                          : index === 1
                            ? "🥈 Runner-up"
                            : index === 2
                              ? "🥉 Third Place"
                              : "Participant"}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-indigo-600">{team.score}</div>
                    <p className="text-gray-600">points</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button onClick={() => window.location.reload()} size="lg" className="bg-indigo-600 hover:bg-indigo-700">
                Play Again
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header with Progress */}
       <div className="bg-white rounded-lg shadow p-4 mb-4">
  <div className="flex flex-col lg:flex-row justify-between items-center space-y-3 lg:space-y-0">
    <div className="text-center lg:text-left">
      <img src="/og-image.png" alt="OG Image" className="h-12 w-32 object-contain mx-auto lg:mx-0" />

      <h1 className="text-xl font-semibold text-slate-800 mt-2">
        Nepal Police School Quiz  <a href="https://punote.com" target="_blank" className="underline text-blue-600">by Rajan Bhandari</a>
      </h1>

      <div className="flex items-center justify-center lg:justify-start space-x-2 mt-1">
        <Badge variant="outline" className="text-sm px-2 py-0.5">
          Q {gameState.currentQuestionIndex + 1} / {questions.length}
        </Badge>
        <Progress value={((gameState.currentQuestionIndex + 1) / questions.length) * 100} className="w-24 h-1.5" />
      </div>
    </div>

    <div className="flex items-center space-x-4">
      <div className="text-center">
        <div className={`text-lg font-semibold ${currentTeam.color.replace("bg-", "text-")} mb-0.5`}>
          {currentTeam.name}
        </div>
        <Badge variant="secondary" className="text-xs px-2 py-0.5">
          {getPassLabel(gameState.passCount)} • {getPoints(gameState.passCount)} pts
        </Badge>
      </div>

      <div className="text-center">
        <div className={`text-2xl font-bold ${gameState.timeLeft <= 10 ? "text-red-500" : "text-green-500"}`}>
          <Timer className="inline-block mr-1 h-5 w-5" />
          {gameState.timeLeft}s
        </div>
        <Progress
          value={(gameState.timeLeft / getTimerDuration(gameState.passCount)) * 100}
          className="w-20 h-1 mt-0.5"
        />
      </div>
    </div>
  </div>
</div>


        {/* Live Scoreboard */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {teamScores.map((team, index) => (
            <Card
              key={team.id}
              className={`${index === gameState.currentTeamIndex ? "ring-4 ring-blue-400 ring-opacity-50" : ""} transition-all duration-300`}
            >
              <CardContent className="p-4 text-center">
                <div
                  className={`w-10 h-10 ${team.color} rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold`}
                >
                  {team.id}
                </div>
                <h3 className="font-semibold text-lg">{team.name}</h3>
                <div className="text-2xl font-bold text-indigo-600">{team.score}</div>
                <p className="text-sm text-gray-500">points</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Question Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-2xl leading-relaxed">{currentQuestion.question}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {currentQuestion.options.map((option, index) => (
                <Button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={gameState.showAnswer || !gameState.isTimerRunning}
                  className={`p-6 h-auto text-left justify-start ${getButtonColor(index)} text-white transition-all duration-300`}
                  variant="default"
                >
                  <span className="font-bold text-lg mr-3 bg-white bg-opacity-20 rounded-full w-8 h-8 flex items-center justify-center">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="text-base">{option}</span>
                </Button>
              ))}
            </div>

            {gameState.showAnswer && (
              <div className="mt-6 p-4 bg-slate-100 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  {gameState.selectedAnswer === currentQuestion.correctAnswer ? (
                    <div className="flex items-center text-green-600">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-2">
                        <span className="text-white text-sm">✓</span>
                      </div>
                      <span className="font-semibold">
                        Correct! {currentTeam.name} gets {getPoints(gameState.passCount)} points!
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center text-red-600">
                      <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mr-2">
                        <span className="text-white text-sm">✗</span>
                      </div>
                      <span className="font-semibold">
                        {gameState.passCount < 3
                          ? "Wrong answer. Passing to next team..."
                          : "Wrong answer. Moving to next question..."}
                      </span>
                    </div>
                  )}
                </div>
                {/* Only show correct answer if no one got it right and we've exhausted all teams */}
                {gameState.passCount >= 3 && gameState.selectedAnswer !== currentQuestion.correctAnswer && (
                  <p className="text-sm text-gray-600">
                    <strong>Correct answer was:</strong> {String.fromCharCode(65 + currentQuestion.correctAnswer)}.{" "}
                    {currentQuestion.options[currentQuestion.correctAnswer]}
                  </p>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
