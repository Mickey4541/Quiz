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

  // ================= MATHS & IQ (1-10) =================

  {
    id: 1,
    question: "If 3 workers complete a task in 12 days, how many days will 6 workers take to complete the same task?",
    options: ["3 days", "4 days", "6 days", "8 days", "10 days"],
    correctAnswer: 2,
  },
  {
    id: 2,
    question: "What is the smallest number that is exactly divisible by 12, 15, and 20?",
    options: ["30", "45", "60", "90", "120"],
    correctAnswer: 2,
  },
  {
    id: 3,
    question: "A clock shows 3:15. What is the angle between its hour and minute hands?",
    options: ["0°", "7.5°", "15°", "22.5°", "30°"],
    correctAnswer: 1,
  },
  {
    id: 4,
    question: "If 2x + 3 = 17, what is the value of x?",
    options: ["5", "6", "7", "8", "9"],
    correctAnswer: 2,
  },
  {
    id: 5,
    question: "Which number should replace the question mark: 1, 4, 9, 16, 25, ?",
    options: ["30", "32", "35", "36", "49"],
    correctAnswer: 3,
  },
  {
    id: 6,
    question: "A shopkeeper buys an item for Rs. 800 and sells it for Rs. 1,000. What is the profit percentage?",
    options: ["15%", "20%", "25%", "30%", "35%"],
    correctAnswer: 2,
  },
  {
    id: 7,
    question: "What is the angle between the hands of a clock at exactly 6:00?",
    options: ["90°", "120°", "150°", "180°", "360°"],
    correctAnswer: 3,
  },
  {
    id: 8,
    question: "If 5² + 3² = ?",
    options: ["25", "30", "32", "34", "36"],
    correctAnswer: 3,
  },
  {
    id: 9,
    question: "A number is multiplied by 4 and then 12 is added. The result is 40. What is the number?",
    options: ["5", "6", "7", "8", "9"],
    correctAnswer: 1,
  },
  {
    id: 10,
    question: "How many diagonals does a hexagon have?",
    options: ["6", "7", "8", "9", "12"],
    correctAnswer: 3,
  },

  // ================= RIDDLES (11-24) =================

  {
    id: 11,
    question: "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?",
    options: ["A shadow", "An echo", "A cloud", "A whistle", "A dream"],
    correctAnswer: 1,
  },
  {
    id: 12,
    question: "The more of this there is, the less you see. What is it?",
    options: ["Fog", "Smoke", "Darkness", "Rain", "Dust"],
    correctAnswer: 2,
  },
  {
    id: 13,
    question: "What has keys that open no locks, space, and no room, and allows you to enter, but not go outside?",
    options: ["A piano", "A computer mouse", "A keyboard", "A calculator", "A telephone"],
    correctAnswer: 2,
  },
  {
    id: 14,
    question: "I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?",
    options: ["A globe", "A map", "A painting", "A photograph", "A book"],
    correctAnswer: 1,
  },
  {
    id: 15,
    question: "What can travel all around the world without leaving its corner?",
    options: ["An airplane", "A compass", "A postage stamp", "A satellite", "A letter"],
    correctAnswer: 2,
  },
  {
    id: 16,
    question: "I am not alive, but I grow. I don't have lungs, but I need air. I don't have a mouth, but water kills me. What am I?",
    options: ["A tree", "Fire", "A mountain", "A cloud", "A rock"],
    correctAnswer: 1,
  },
  {
    id: 17,
    question: "What has many teeth, but cannot bite?",
    options: ["A shark", "A crocodile", "A comb", "A sawfish", "A zipper"],
    correctAnswer: 2,
  },
  {
    id: 18,
    question: "What belongs to you, but other people use it more than you do?",
    options: ["Your money", "Your name", "Your house", "Your clothes", "Your phone"],
    correctAnswer: 1,
  },
  {
    id: 19,
    question: "Forward I am heavy, but backward I am not. What am I?",
    options: ["Net", "Ton", "Pot", "God", "Live"],
    correctAnswer: 1,
  },
  {
    id: 20,
    question: "If it takes 5 machines 5 minutes to make 5 widgets, how long would it take 100 machines to make 100 widgets?",
    options: ["1 minute", "5 minutes", "10 minutes", "20 minutes", "100 minutes"],
    correctAnswer: 1,
  },
  {
    id: 21,
    question: "What number comes next in this sequence: 2, 6, 12, 20, 30, ___?",
    options: ["36", "40", "42", "44", "48"],
    correctAnswer: 2,
  },
  {
    id: 22,
    question: "Mary's father has five daughters: Nana, Nene, Nini, Nono, and who?",
    options: ["Nunu", "Nana", "Mary", "Nina", "Nono"],
    correctAnswer: 2,
  },
  {
    id: 23,
    question: "If you overtake the person in second place in a race, what place are you in now?",
    options: ["First", "Second", "Third", "Fourth", "Last"],
    correctAnswer: 1,
  },
  {
    id: 24,
    question: "Two fathers and two sons go fishing together. They each catch one fish, yet they only bring home three fish in total. How is this possible?",
    options: [
      "One fish escaped",
      "One person caught two fish",
      "There were only three people: a grandfather, father, and son",
      "One fish was shared",
      "One person did not catch a fish"
    ],
    correctAnswer: 2,
  },

  // ================= NEPAL GK (25-40) =================

  {
    id: 25,
    question: "Which is the only country in the world whose national flag is not rectangular or square?",
    options: ["Bhutan", "Nepal", "Switzerland", "Japan", "Maldives"],
    correctAnswer: 1,
  },
  {
    id: 26,
    question: "Which is the largest national park of Nepal by area?",
    options: ["Chitwan National Park", "Bardia National Park", "Shey-Phoksundo National Park", "Sagarmatha National Park", "Langtang National Park"],
    correctAnswer: 2,
  },
  {
    id: 27,
    question: "Which is the first national park established in Nepal?",
    options: ["Bardia National Park", "Chitwan National Park", "Sagarmatha National Park", "Rara National Park", "Langtang National Park"],
    correctAnswer: 1,
  },
  {
    id: 28,
    question: "Which river is traditionally known as the longest river of Nepal?",
    options: ["Koshi", "Bagmati", "Karnali", "Narayani", "Mahakali"],
    correctAnswer: 2,
  },
  {
    id: 29,
    question: "Which district of Nepal is famous for the Shey-Phoksundo Lake?",
    options: ["Humla", "Mustang", "Dolpa", "Manang", "Mugu"],
    correctAnswer: 2,
  },
  {
    id: 30,
    question: "What is the national flower of Nepal?",
    options: ["Sunflower", "Rose", "Rhododendron", "Lotus", "Marigold"],
    correctAnswer: 2,
  },
  {
    id: 31,
    question: "Which is the smallest district of Nepal by area?",
    options: ["Bhaktapur", "Lalitpur", "Kathmandu", "Parbat", "Nuwakot"],
    correctAnswer: 0,
  },
  {
    id: 32,
    question: "Which famous temple in Nepal is dedicated to Lord Shiva and is located on the banks of the Bagmati River?",
    options: ["Manakamana", "Pashupatinath", "Muktinath", "Janaki Temple", "Changu Narayan"],
    correctAnswer: 1,
  },
  {
    id: 33,
    question: "Which is the deepest gorge in Nepal, formed by the Kali Gandaki River?",
    options: ["Trishuli Gorge", "Kali Gandaki Gorge", "Arun Gorge", "Seti Gorge", "Bheri Gorge"],
    correctAnswer: 1,
  },
  {
    id: 34,
    question: "Which province of Nepal has the largest geographical area?",
    options: ["Koshi", "Madhesh", "Karnali", "Bagmati", "Lumbini"],
    correctAnswer: 2,
  },
  {
    id: 35,
    question: "Which district is known as the district of lakes in Nepal?",
    options: ["Kaski", "Ilam", "Dolpa", "Chitwan", "Rupandehi"],
    correctAnswer: 0,
  },
  {
    id: 36,
    question: "Which historical site in Nepal is associated with the birthplace of Gautama Buddha?",
    options: ["Janakpur", "Lumbini", "Tilaurakot", "Devdaha", "Ramgram"],
    correctAnswer: 1,
  },
  {
    id: 37,
    question: "Which is the easternmost district of Nepal?",
    options: ["Jhapa", "Ilam", "Panchthar", "Taplejung", "Morang"],
    correctAnswer: 0,
  },
  {
    id: 38,
    question: "What is the official calendar of Nepal?",
    options: ["Gregorian calendar", "Hijri calendar", "Bikram Sambat", "Saka calendar", "Lunar calendar only"],
    correctAnswer: 2,
  },
  {
    id: 39,
    question: "Which mountain is also known as the 'Killer Mountain' because of its difficult climbing conditions?",
    options: ["Annapurna I", "Machhapuchhre", "Dhaulagiri", "Manaslu", "Lhotse"],
    correctAnswer: 0,
  },
  {
    id: 40,
    question: "Which city is the historical capital of the ancient Malla kingdom of Kantipur?",
    options: ["Patan", "Bhaktapur", "Kathmandu", "Gorkha", "Nuwakot"],
    correctAnswer: 2,
  },

  // ================= SCIENCE (41-55) =================

  {
    id: 41,
    question: "Which blood group is commonly known as the universal red blood cell donor?",
    options: ["AB positive", "O negative", "A positive", "B negative", "AB negative"],
    correctAnswer: 1,
  },
  {
    id: 42,
    question: "Which part of the brain controls balance and coordination of body movements?",
    options: ["Cerebrum", "Cerebellum", "Medulla", "Hypothalamus", "Spinal cord"],
    correctAnswer: 1,
  },
  {
    id: 43,
    question: "What is the chemical formula of baking soda?",
    options: ["NaCl", "NaOH", "NaHCO3", "CaCO3", "H2SO4"],
    correctAnswer: 2,
  },
  {
    id: 44,
    question: "Which vitamin is essential for normal blood clotting?",
    options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D", "Vitamin K"],
    correctAnswer: 4,
  },
  {
    id: 45,
    question: "Which planet has the largest number of confirmed moons in the Solar System according to recent astronomical discoveries?",
    options: ["Earth", "Jupiter", "Saturn", "Mars", "Neptune"],
    correctAnswer: 2,
  },
  {
    id: 46,
    question: "Which gas is mainly responsible for the greenhouse effect caused by burning fossil fuels?",
    options: ["Oxygen", "Carbon dioxide", "Hydrogen", "Nitrogen", "Helium"],
    correctAnswer: 1,
  },
  {
    id: 47,
    question: "What is the hardest naturally occurring substance on Earth?",
    options: ["Gold", "Iron", "Quartz", "Diamond", "Granite"],
    correctAnswer: 3,
  },
  {
    id: 48,
    question: "Which type of energy is stored in a stretched rubber band?",
    options: ["Kinetic energy", "Chemical energy", "Elastic potential energy", "Sound energy", "Nuclear energy"],
    correctAnswer: 2,
  },
  {
    id: 49,
    question: "Which layer of the atmosphere contains the ozone layer?",
    options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere", "Exosphere"],
    correctAnswer: 1,
  },
  {
    id: 50,
    question: "What is the pH value of pure water at approximately 25°C?",
    options: ["0", "3", "5", "7", "14"],
    correctAnswer: 3,
  },
  {
    id: 51,
    question: "Which blood vessels carry blood away from the heart?",
    options: ["Veins", "Arteries", "Capillaries", "Venules", "Lymph vessels"],
    correctAnswer: 1,
  },
  {
    id: 52,
    question: "Which scientist proposed the three laws of motion?",
    options: ["Albert Einstein", "Galileo Galilei", "Isaac Newton", "Nikola Tesla", "Charles Darwin"],
    correctAnswer: 2,
  },
  {
    id: 53,
    question: "What is the main function of white blood cells?",
    options: ["Transport oxygen", "Fight infections", "Clot blood", "Digest food", "Produce hormones"],
    correctAnswer: 1,
  },
  {
    id: 54,
    question: "Which element has the atomic number 1?",
    options: ["Helium", "Oxygen", "Hydrogen", "Carbon", "Nitrogen"],
    correctAnswer: 2,
  },
  {
    id: 55,
    question: "Which phenomenon causes the bending of light when it passes from one transparent medium to another?",
    options: ["Reflection", "Diffraction", "Refraction", "Dispersion", "Interference"],
    correctAnswer: 2,
  },

  // ================= COMPUTER (56-70) =================

  {
    id: 56,
    question: "Which data structure follows the Last In, First Out (LIFO) principle?",
    options: ["Queue", "Stack", "Tree", "Graph", "Linked list"],
    correctAnswer: 1,
  },
  {
    id: 57,
    question: "What is the decimal equivalent of the binary number 101101?",
    options: ["41", "43", "45", "47", "49"],
    correctAnswer: 2,
  },
  {
    id: 58,
    question: "Which protocol is primarily responsible for translating domain names into IP addresses?",
    options: ["HTTP", "FTP", "DNS", "SMTP", "SSH"],
    correctAnswer: 2,
  },
  {
    id: 59,
    question: "Which memory is volatile and loses its data when the computer is switched off?",
    options: ["ROM", "SSD", "Hard disk", "RAM", "DVD"],
    correctAnswer: 3,
  },
  {
    id: 60,
    question: "What is the main function of an operating system's kernel?",
    options: [
      "Design websites",
      "Manage hardware and system resources",
      "Create presentations",
      "Browse the internet",
      "Edit images"
    ],
    correctAnswer: 1,
  },
  {
    id: 61,
    question: "Which SQL command is used to retrieve data from a database?",
    options: ["INSERT", "UPDATE", "DELETE", "SELECT", "CREATE"],
    correctAnswer: 3,
  },
  {
    id: 62,
    question: "What does HTTPS use to secure communication between a browser and a web server?",
    options: ["DNS", "TLS encryption", "Bluetooth", "FTP", "HTML"],
    correctAnswer: 1,
  },
  {
    id: 63,
    question: "Which logic gate produces an output of 1 only when all its inputs are 1?",
    options: ["OR", "NOT", "XOR", "AND", "NOR"],
    correctAnswer: 3,
  },
  {
    id: 64,
    question: "What is the primary purpose of an IP address?",
    options: [
      "To increase processing speed",
      "To identify a device on a network",
      "To store files",
      "To protect against viruses",
      "To compress images"
    ],
    correctAnswer: 1,
  },
  {
    id: 65,
    question: "Which of the following is an open-source relational database management system?",
    options: ["Microsoft Word", "MySQL", "Adobe Photoshop", "PowerPoint", "Windows Explorer"],
    correctAnswer: 1,
  },
  {
    id: 66,
    question: "What does the term 'phishing' mean in cybersecurity?",
    options: [
      "Increasing internet speed",
      "Fraudulently attempting to steal sensitive information",
      "Compressing computer files",
      "Updating an operating system",
      "Creating a database"
    ],
    correctAnswer: 1,
  },
  {
    id: 67,
    question: "Which HTML element is used to create a hyperlink?",
    options: ["<p>", "<img>", "<a>", "<div>", "<table>"],
    correctAnswer: 2,
  },
  {
    id: 68,
    question: "Which of the following represents the hexadecimal number system?",
    options: [
      "Digits 0-1",
      "Digits 0-7",
      "Digits 0-9 and letters A-F",
      "Digits 1-10",
      "Letters A-Z only"
    ],
    correctAnswer: 2,
  },
  {
    id: 69,
    question: "What is the main purpose of a firewall in a computer network?",
    options: [
      "Increase screen resolution",
      "Monitor and control network traffic",
      "Create spreadsheets",
      "Improve sound quality",
      "Store passwords in plain text"
    ],
    correctAnswer: 1,
  },
  {
    id: 70,
    question: "Which programming concept allows a class to acquire properties and methods from another class?",
    options: ["Encapsulation", "Polymorphism", "Inheritance", "Abstraction", "Compilation"],
    correctAnswer: 2,
  },

  // ================= WORLD GK & GEOGRAPHY (71-85) =================

  {
    id: 71,
    question: "Which country is known as the Land of the Rising Sun?",
    options: ["China", "Thailand", "Japan", "South Korea", "Vietnam"],
    correctAnswer: 2,
  },
  {
    id: 72,
    question: "Which desert is the largest hot desert in the world?",
    options: ["Gobi Desert", "Kalahari Desert", "Sahara Desert", "Arabian Desert", "Thar Desert"],
    correctAnswer: 2,
  },
  {
    id: 73,
    question: "Which international organization was established in 1945 to promote international peace and cooperation?",
    options: ["NATO", "UN", "SAARC", "ASEAN", "EU"],
    correctAnswer: 1,
  },
  {
    id: 74,
    question: "Which country gifted the Statue of Liberty to the United States?",
    options: ["Germany", "France", "United Kingdom", "Italy", "Spain"],
    correctAnswer: 1,
  },
  {
    id: 75,
    question: "Which is the largest island in the world, excluding continents?",
    options: ["Madagascar", "Borneo", "Greenland", "New Guinea", "Sumatra"],
    correctAnswer: 2,
  },
  {
    id: 76,
    question: "Which country is home to the ancient city of Petra?",
    options: ["Egypt", "Jordan", "Turkey", "Iran", "Iraq"],
    correctAnswer: 1,
  },
  {
    id: 77,
    question: "Which is the only continent that lies in all four hemispheres?",
    options: ["Asia", "Europe", "Africa", "South America", "Australia"],
    correctAnswer: 2,
  },
  {
    id: 78,
    question: "Which organization publishes the Human Development Index (HDI)?",
    options: ["WHO", "UNDP", "UNESCO", "IMF", "World Bank"],
    correctAnswer: 1,
  },
  {
    id: 79,
    question: "Which sea separates Europe and Africa?",
    options: ["Caribbean Sea", "Arabian Sea", "Mediterranean Sea", "Red Sea", "Baltic Sea"],
    correctAnswer: 2,
  },
  {
    id: 80,
    question: "Which country has the city of Istanbul, a city located on two continents?",
    options: ["Greece", "Turkey", "Russia", "Egypt", "Iran"],
    correctAnswer: 1,
  },
  {
    id: 81,
    question: "What is the currency of Switzerland?",
    options: ["Euro", "Swiss Franc", "Pound", "Krona", "Dollar"],
    correctAnswer: 1,
  },
  {
    id: 82,
    question: "Which is the world's largest coral reef system?",
    options: ["Belize Barrier Reef", "Great Barrier Reef", "Red Sea Reef", "New Caledonia Reef", "Florida Reef"],
    correctAnswer: 1,
  },
  {
    id: 83,
    question: "Which country is famous for the ancient archaeological site of Machu Picchu?",
    options: ["Chile", "Mexico", "Peru", "Brazil", "Argentina"],
    correctAnswer: 2,
  },
  {
    id: 84,
    question: "Which is the headquarters city of the International Court of Justice?",
    options: ["Geneva", "New York", "The Hague", "Paris", "Vienna"],
    correctAnswer: 2,
  },
  {
    id: 85,
    question: "Which line of longitude is known as the Prime Meridian?",
    options: ["90° East", "0° longitude", "180° longitude", "23.5° North", "66.5° South"],
    correctAnswer: 1,
  },

  // ================= ADVANCED IQ & MATHS (86-100) =================

  {
    id: 86,
    question: "If 7 people can complete a project in 14 days, how many days will 14 people take at the same working rate?",
    options: ["3 days", "5 days", "7 days", "10 days", "14 days"],
    correctAnswer: 2,
  },
  {
    id: 87,
    question: "Find the missing number: 3, 8, 15, 24, 35, ?",
    options: ["42", "46", "48", "50", "52"],
    correctAnswer: 2,
  },
  {
    id: 88,
    question: "A father is 40 years old and his son is 10 years old. After how many years will the father be twice as old as his son?",
    options: ["10 years", "15 years", "20 years", "25 years", "30 years"],
    correctAnswer: 2,
  },
  {
    id: 89,
    question: "What is the probability of getting a sum of 7 when two standard dice are rolled?",
    options: ["1/3", "1/6", "1/9", "1/12", "1/18"],
    correctAnswer: 1,
  },
  {
    id: 90,
    question: "If the ratio of boys to girls in a class is 3:5 and there are 40 students, how many are boys?",
    options: ["10", "12", "15", "20", "25"],
    correctAnswer: 2,
  },
  {
    id: 91,
    question: "What is the sum of the first 20 positive integers?",
    options: ["190", "200", "210", "220", "230"],
    correctAnswer: 2,
  },
  {
    id: 92,
    question: "A train 120 metres long crosses a pole in 6 seconds. What is its speed in km/h?",
    options: ["60 km/h", "66 km/h", "72 km/h", "80 km/h", "90 km/h"],
    correctAnswer: 2,
  },
  {
    id: 93,
    question: "Which number is missing: 1, 1, 2, 3, 5, 8, 13, ___?",
    options: ["18", "19", "20", "21", "24"],
    correctAnswer: 3,
  },
  {
    id: 94,
    question: "If the perimeter of a rectangle is 50 cm and its length is 15 cm, what is its width?",
    options: ["5 cm", "10 cm", "12 cm", "15 cm", "20 cm"],
    correctAnswer: 1,
  },
  {
    id: 95,
    question: "How many times does the digit 9 appear when writing all whole numbers from 1 to 100?",
    options: ["10", "11", "19", "20", "21"],
    correctAnswer: 3,
  },
  {
    id: 96,
    question: "If A = 1, B = 2, C = 3, and so on, what is the total value of the word CAT?",
    options: ["21", "22", "23", "24", "25"],
    correctAnswer: 3,
  },
  {
    id: 97,
    question: "A cube has how many edges?",
    options: ["6", "8", "10", "12", "14"],
    correctAnswer: 3,
  },
  {
    id: 98,
    question: "What is the smallest perfect square that is divisible by 8, 12, and 18?",
    options: ["144", "196", "288", "324", "576"],
    correctAnswer: 4,
  },
  {
    id: 99,
    question: "If yesterday was Sunday, what day will it be 100 days from today?",
    options: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    correctAnswer: 2,
  },
  {
    id: 100,
    question: "A number leaves a remainder of 2 when divided by 5 and a remainder of 3 when divided by 7. Which of these could be the number?",
    options: ["12", "17", "23", "27", "32"],
    correctAnswer: 2,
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