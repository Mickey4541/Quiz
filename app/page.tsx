"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Users, Target, Timer, SkipForward } from "lucide-react"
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
  isSkipped: boolean
  gamePhase: "setup" | "playing" | "finished"
}

export const questions: Question[] = [
  // ================= MATHS (1 - 10) =================
  {
    id: 1,
    question: "What is the value of 15% of 240?",
    options: ["24", "30", "36", "40", "45"],
    correctAnswer: 2,
  },
  {
    id: 2,
    question: "What is the perimeter of a square whose area is 64 cm²?",
    options: ["16 cm", "24 cm", "32 cm", "48 cm", "64 cm"],
    correctAnswer: 2,
  },
  {
    id: 3,
    question: "Solve for x: 4x + 5 = 25.",
    options: ["3", "4", "5", "6", "8"],
    correctAnswer: 2,
  },
  {
    id: 4,
    question: "What is the greatest common divisor (GCD / HCF) of 24 and 36?",
    options: ["4", "6", "8", "12", "18"],
    correctAnswer: 3,
  },
  {
    id: 5,
    question: "What is the square root of 196?",
    options: ["12", "13", "14", "15", "16"],
    correctAnswer: 2,
  },
  {
    id: 6,
    question: "If a car travels 180 km in 3 hours, what is its average speed?",
    options: ["45 km/h", "50 km/h", "55 km/h", "60 km/h", "75 km/h"],
    correctAnswer: 3,
  },
  {
    id: 7,
    question: "What is the sum of interior angles of a quadrilateral?",
    options: ["90°", "180°", "270°", "360°", "540°"],
    correctAnswer: 3,
  },
  {
    id: 8,
    question: "What is the next prime number after 29?",
    options: ["30", "31", "33", "35", "37"],
    correctAnswer: 1,
  },
  {
    id: 9,
    question: "What is the value of 2³ × 2⁴?",
    options: ["2⁷", "2¹²", "4⁷", "4¹²", "8⁷"],
    correctAnswer: 0,
  },
  {
    id: 10,
    question: "A bag contains 3 red balls and 7 blue balls. What is the probability of picking a red ball at random?",
    options: ["3/10", "7/10", "3/7", "1/3", "1/10"],
    correctAnswer: 0,
  },

  // ================= SCIENCE (11 - 20) =================
  {
    id: 11,
    question: "Which gas do plants absorb from the atmosphere during photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen", "Helium"],
    correctAnswer: 2,
  },
  {
    id: 12,
    question: "What is the chemical symbol for sodium?",
    options: ["So", "Sd", "Na", "No", "S"],
    correctAnswer: 2,
  },
  {
    id: 13,
    question: "Which part of the human eye controls the amount of light entering it?",
    options: ["Retina", "Cornea", "Iris", "Optic nerve", "Lens"],
    correctAnswer: 2,
  },
  {
    id: 14,
    question: "What is the SI unit of force?",
    options: ["Joule", "Newton", "Pascal", "Watt", "Dyne"],
    correctAnswer: 1,
  },
  {
    id: 15,
    question: "Which chamber of the human heart pumps oxygenated blood to the entire body?",
    options: ["Right atrium", "Right ventricle", "Left atrium", "Left ventricle", "Pulmonary artery"],
    correctAnswer: 3,
  },
  {
    id: 16,
    question: "Which state of matter has a definite volume but no definite shape?",
    options: ["Solid", "Liquid", "Gas", "Plasma", "Bose-Einstein condensate"],
    correctAnswer: 1,
  },
  {
    id: 17,
    question: "Which instrument is used to measure atmospheric pressure?",
    options: ["Thermometer", "Anemometer", "Barometer", "Hygrometer", "Seismograph"],
    correctAnswer: 2,
  },
  {
    id: 18,
    question: "What type of lens is used to correct nearsightedness (myopia)?",
    options: ["Convex lens", "Concave lens", "Cylindrical lens", "Bifocal lens only", "Plane glass"],
    correctAnswer: 1,
  },
  {
    id: 19,
    question: "Which organelle is known as the powerhouse of the cell?",
    options: ["Ribosome", "Golgi apparatus", "Mitochondrion", "Nucleus", "Lysosome"],
    correctAnswer: 2,
  },
  {
    id: 20,
    question: "What is the approximate speed of light in a vacuum?",
    options: ["3 × 10⁶ m/s", "3 × 10⁷ m/s", "3 × 10⁸ m/s", "3 × 10⁹ m/s", "3 × 10⁵ m/s"],
    correctAnswer: 2,
  },

  // ================= GEOGRAPHY OF NEPAL (21 - 30) =================
  {
    id: 21,
    question: "How many provinces are there in Nepal?",
    options: ["5", "6", "7", "8", "9"],
    correctAnswer: 2,
  },
  {
    id: 22,
    question: "Which is the deepest lake in Nepal?",
    options: ["Rara Lake", "Phewa Lake", "Shey-Phoksundo Lake", "Tilicho Lake", "Gosaikunda"],
    correctAnswer: 2,
  },
  {
    id: 23,
    question: "Which mountain peak is the highest in Nepal and the world?",
    options: ["Kanchenjunga", "Lhotse", "Makalu", "Mount Everest", "Dhaulagiri"],
    correctAnswer: 3,
  },
  {
    id: 24,
    question: "Which district of Nepal is famously known as the 'Queen of Hills' (which district has Kanyam and Shree Antu)?",
    options: ["Jhapa", "Ilam", "Dhankuta", "Taplejung", "Panchthar"],
    correctAnswer: 1,
  },
  {
    id: 25,
    question: "Which of the following is an Inner Terai (Bhitri Madhesh) valley in Nepal?",
    options: ["Kathmandu Valley", "Pokhara Valley", "Chitwan Valley", "Jumla Valley", "Solukhumbu"],
    correctAnswer: 2,
  },
  {
    id: 26,
    question: "Which river forms part of Nepal's western border with India?",
    options: ["Koshi", "Narayani", "Mahakali", "Bagmati", "Mechi"],
    correctAnswer: 2,
  },
  {
    id: 27,
    question: "In which ecological region of Nepal is Chitwan National Park located?",
    options: ["Himalayan region", "High Mountain region", "Terai / Inner Terai", "Trans-Himalayan region", "Alpine tundra"],
    correctAnswer: 2,
  },
  {
    id: 28,
    question: "What is the headquarters of Sudurpashchim Province?",
    options: ["Dhangadhi", "Godawari", "Dipayal", "Mahendranagar", "Dadeldhura"],
    correctAnswer: 1,
  },
  {
    id: 29,
    question: "Which lake in Manang district is among the highest-altitude lakes in the world?",
    options: ["Begnas Lake", "Tilicho Lake", "Phewa Lake", "Rara Lake", "Ghodaghodi Lake"],
    correctAnswer: 1,
  },
  {
    id: 30,
    question: "How many districts are there in Nepal?",
    options: ["72", "75", "77", "79", "80"],
    correctAnswer: 2,
  },

  // ================= HISTORY (31 - 40) =================
  {
    id: 31,
    question: "Who is widely known as the unifier of modern Nepal?",
    options: ["Bhimsen Thapa", "Prithvi Narayan Shah", "Junga Bahadur Rana", "Tribhuvan Bir Bikram Shah", "Bhanubhakta Acharya"],
    correctAnswer: 1,
  },
  {
    id: 32,
    question: "Which dynasty ruled Nepal before the Shah dynasty unified the country?",
    options: ["Licchavi dynasty", "Malla dynasty", "Kirat dynasty", "Rana regime", "Sen dynasty"],
    correctAnswer: 1,
  },
  {
    id: 33,
    question: "Who was the first Prime Minister of Nepal?",
    options: ["Junga Bahadur Rana", "Bhimsen Thapa", "Chandra Shamsher", "Matrika Prasad Koirala", "Tanka Prasad Acharya"],
    correctAnswer: 1,
  },
  {
    id: 34,
    question: "In which year (BS) did the 104-year Rana autocracy end in Nepal?",
    options: ["2004 BS", "2007 BS", "2017 BS", "2046 BS", "2063 BS"],
    correctAnswer: 1,
  },
  {
    id: 35,
    question: "Who is honored as the 'Aadikavi' (First Poet) of Nepali literature?",
    options: ["Lekhnath Paudyal", "Laxmi Prasad Devkota", "Bhanubhakta Acharya", "Madhav Prasad Ghimire", "Moti Ram Bhatta"],
    correctAnswer: 2,
  },
  {
    id: 36,
    question: "Where was Siddhartha Gautama (Lord Buddha) born?",
    options: ["Kapilvastu", "Lumbini", "Kathmandu", "Bodh Gaya", "Kushinagar"],
    correctAnswer: 1,
  },
  {
    id: 37,
    question: "Which ancient civilization is famous for the pyramids along the Nile River?",
    options: ["Mesopotamian", "Indus Valley", "Egyptian", "Roman", "Mayan"],
    correctAnswer: 2,
  },
  {
    id: 38,
    question: "Who led India's non-violent independence movement and is known as the Mahatma?",
    options: ["Jawaharlal Nehru", "Subhas Chandra Bose", "Mahatma Gandhi", "Sardar Vallabhbhai Patel", "Bhagat Singh"],
    correctAnswer: 2,
  },
  {
    id: 39,
    question: "In which year did World War II end?",
    options: ["1918", "1939", "1945", "1947", "1950"],
    correctAnswer: 2,
  },
  {
    id: 40,
    question: "Which Malla king of Kathmandu is famous for building the Nyatapola Temple and developing Bhaktapur?",
    options: ["Pratap Malla", "Bhupatindra Malla", "Jayasthiti Malla", "Yaksha Malla", "Ranjit Malla"],
    correctAnswer: 1,
  },

  // ================= COMPUTER (41 - 50) =================
  {
    id: 41,
    question: "What does CPU stand for?",
    options: ["Central Program Unit", "Central Processing Unit", "Computer Power Unit", "Core Processing Utility", "Central Peripheral Unit"],
    correctAnswer: 1,
  },
  {
    id: 42,
    question: "Which of the following is an input device?",
    options: ["Monitor", "Printer", "Keyboard", "Speaker", "Projector"],
    correctAnswer: 2,
  },
  {
    id: 43,
    question: "How many bits make one byte?",
    options: ["2 bits", "4 bits", "8 bits", "16 bits", "32 bits"],
    correctAnswer: 2,
  },
  {
    id: 44,
    question: "Which of the following is an operating system?",
    options: ["Microsoft Word", "Linux", "Google Chrome", "Adobe Photoshop", "Python"],
    correctAnswer: 1,
  },
  {
    id: 45,
    question: "What does URL stand for?",
    options: ["Universal Routing Link", "Uniform Resource Locator", "Unified Reference Label", "User Resource Link", "Universal Record Location"],
    correctAnswer: 1,
  },
  {
    id: 46,
    question: "Which key combination is commonly used to copy selected text on a Windows PC?",
    options: ["Ctrl + X", "Ctrl + V", "Ctrl + C", "Ctrl + Z", "Ctrl + P"],
    correctAnswer: 2,
  },
  {
    id: 47,
    question: "Which number system uses only the digits 0 and 1?",
    options: ["Decimal", "Octal", "Binary", "Hexadecimal", "Roman"],
    correctAnswer: 2,
  },
  {
    id: 48,
    question: "Which device connects a local network to the internet and routes data packets?",
    options: ["Scanner", "Router", "Webcam", "Plotter", "Stylus"],
    correctAnswer: 1,
  },
  {
    id: 49,
    question: "What is the main purpose of an antivirus program?",
    options: ["Increase monitor brightness", "Detect and remove malicious software", "Format hard drives", "Write HTML code", "Charge the battery"],
    correctAnswer: 1,
  },
  {
    id: 50,
    question: "Which file extension is commonly used for HTML web pages?",
    options: [".mp3", ".html", ".exe", ".zip", ".xlsx"],
    correctAnswer: 1,
  },

  // ================= WORLD GEOGRAPHY (51 - 60) =================
  {
    id: 51,
    question: "Which is the largest continent by land area?",
    options: ["Africa", "North America", "Asia", "Europe", "Antarctica"],
    correctAnswer: 2,
  },
  {
    id: 52,
    question: "Which is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean", "Southern Ocean"],
    correctAnswer: 3,
  },
  {
    id: 53,
    question: "What is the capital city of Japan?",
    options: ["Seoul", "Beijing", "Tokyo", "Bangkok", "Kyoto"],
    correctAnswer: 2,
  },
  {
    id: 54,
    question: "Which imaginary line divides the Earth into Northern and Southern Hemispheres?",
    options: ["Prime Meridian", "Equator", "Tropic of Cancer", "Arctic Circle", "International Date Line"],
    correctAnswer: 1,
  },
  {
    id: 55,
    question: "Which country has the largest population in the world?",
    options: ["United States", "Indonesia", "India", "Brazil", "Russia"],
    correctAnswer: 2,
  },
  {
    id: 56,
    question: "Which strait separates Asia from North America?",
    options: ["Strait of Gibraltar", "Bering Strait", "Strait of Malacca", "Palk Strait", "Bosporus Strait"],
    correctAnswer: 1,
  },
  {
    id: 57,
    question: "Mount Kilimanjaro is located in which continent?",
    options: ["South America", "Asia", "Africa", "Europe", "Australia"],
    correctAnswer: 2,
  },
  {
    id: 58,
    question: "Which is the smallest independent country in the world by area?",
    options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein", "Maldives"],
    correctAnswer: 2,
  },
  {
    id: 59,
    question: "Which is the longest river in the world?",
    options: ["Amazon River", "Nile River", "Yangtze River", "Danube River", "Mekong River"],
    correctAnswer: 1,
  },
  {
    id: 60,
    question: "Which mountain range separates Europe from Asia?",
    options: ["Alps", "Ural Mountains", "Rockies", "Pyrenees", "Atlas Mountains"],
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
    isSkipped: false,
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
      // Move to next question, reset to starting team for that round
      const nextTeamIndex = (gameState.currentQuestionIndex + 1) % 4
      setGameState((prev) => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        currentTeamIndex: nextTeamIndex,
        passCount: 0,
        timeLeft: 60,
        selectedAnswer: null,
        showAnswer: false,
        isSkipped: false,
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
        isSkipped: false,
        isTimerRunning: true,
      }))
    } else {
      // All teams have tried/passed, move to next question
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
      isSkipped: false,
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

  // Skip / Pass button handler
  const handleSkip = () => {
    if (gameState.showAnswer || !gameState.isTimerRunning) return

    setGameState((prev) => ({
      ...prev,
      selectedAnswer: null,
      showAnswer: true,
      isSkipped: true,
      isTimerRunning: false,
    }))

    setTimeout(() => {
      passToNextTeam()
    }, 1500)
  }

  const handleTimeUp = useCallback(() => {
    if (!gameState.isTimerRunning) return

    setGameState((prev) => ({
      ...prev,
      isTimerRunning: false,
      showAnswer: true,
      isSkipped: false,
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
    if (
      gameState.selectedAnswer !== null &&
      optionIndex === gameState.selectedAnswer &&
      gameState.selectedAnswer !== currentQuestion.correctAnswer
    ) {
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
            <p className="text-lg text-gray-600">4 - Team Competition • {questions.length} Questions • Turn-Based Gameplay</p>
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
                    <li>• Wrong answer / Pass: 0 points</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Button onClick={startGame} size="lg" className="bg-indigo-600 hover:bg-indigo-700 px-8 py-3">
                <Target className="mr-2" />
                Start NPS Quiz Context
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
        <div className="bg-white] rounded-lg shadow p-4 mb-4">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-3 lg:space-y-0">
            <div className="text-center lg:text-left">
              <img src="/og-image.png" alt="OG Image" className="h-12 w-32 object-contain mx-auto lg:mx-0" />

              <h1 className="text-xl font-semibold text-slate-800 mt-2">
                Nepal Police School Quiz{" "}
                <a href="https://punote.com" target="_blank" className="underline text-red-700">
                  by Rajan Bhandari
                </a>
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
              className={`${index === gameState.currentTeamIndex ? "ring-4 ring-blue-600 ring-opacity-50" : ""} transition-all duration-300`}
            >
              <CardContent className="p-4 text-center">
                <div
                  className={`w-10 h-10 ${team.color} rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold`}
                >
                  {team.id}
                </div>
                <h3 className="font-semibold text-lg">{team.name}</h3>
                <div className="text-2xl font-bold text-indigo-600">{team.score}</div>
                <p className="text-sm text-black">points</p>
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
                  <span className="font-bold text-lg mr-3 bg-grey-200 bg-opacity-20 rounded-full w-8 h-8 flex items-center justify-center">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="text-base">{option}</span>
                </Button>
              ))}
            </div>

            {/* Pass / Skip Button */}
            <div className="mt-6 flex justify-end">
              <Button
                onClick={handleSkip}
                disabled={gameState.showAnswer || !gameState.isTimerRunning}
                variant="outline"
                className="border-amber-900 text-amber-700 hover:bg-amber-50 font-semibold"
              >
                <SkipForward className="mr-2 h-4 w-4" />
                {gameState.passCount < 3 ? "Pass Question to Next Team" : "Skip Question"}
              </Button>
            </div>

            {gameState.showAnswer && (
              <div className="mt-6 p-4 bg-slate-100 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  {gameState.selectedAnswer === currentQuestion.correctAnswer ? (
                    <div className="flex items-center text-green-700">
                      <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-2">
                        <span className="text-white text-sm">✓</span>
                      </div>
                      <span className="font-semibold">
                        Correct! {currentTeam.name} gets {getPoints(gameState.passCount)} points!
                      </span>
                    </div>
                  ) : gameState.isSkipped ? (
                    <div className="flex items-center text-amber-600">
                      <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center mr-2">
                        <span className="text-white text-sm">→</span>
                      </div>
                      <span className="font-semibold">
                        {gameState.passCount < 3
                          ? `${currentTeam.name} passed. Passing to next team...`
                          : `${currentTeam.name} passed. Moving to next question...`}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center text-red-600">
                      <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mr-2">
                        <span className="text-white text-sm">✗</span>
                      </div>
                      <span className="font-semibold">
                        {gameState.passCount < 3
                          ? "Wrong answer / Time up. Passing to next team..."
                          : "Wrong answer / Time up. Moving to next question..."}
                      </span>
                    </div>
                  )}
                </div>

                {/* Show correct answer if no one got it right and we've exhausted all teams */}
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