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
    question: "If the ratio of two numbers is 3:5 and their sum is 96, what is the larger number?",
    options: ["60", "36", "48", "54", "72"],
    correctAnswer: 0,
  },
  {
    id: 2,
    question: "What is the value of (3² + 4²) ÷ 5?",
    options: ["7", "10", "25", "5", "1"],
    correctAnswer: 3,
  },
  {
    id: 3,
    question: "A shopkeeper buys a pen for Rs. 80 and sells it for Rs. 100. What is the profit percentage?",
    options: ["20%", "25%", "15%", "30%", "10%"],
    correctAnswer: 1,
  },
  {
    id: 4,
    question: "What is the area of a triangle with a base of 14 cm and a height of 9 cm?",
    options: ["63 cm²", "126 cm²", "46 cm²", "72 cm²", "56 cm²"],
    correctAnswer: 0,
  },
  {
    id: 5,
    question: "If 3x - 7 = 2x + 5, what is the value of x?",
    options: ["2", "-2", "12", "10", "7"],
    correctAnswer: 2,
  },
  {
    id: 6,
    question: "What is the least common multiple (LCM) of 12, 15, and 20?",
    options: ["30", "120", "45", "60", "90"],
    correctAnswer: 3,
  },
  {
    id: 7,
    question: "Two angles of a triangle measure 48° and 67°. What is the measure of the third angle?",
    options: ["75°", "65°", "55°", "85°", "115°"],
    correctAnswer: 1,
  },
  {
    id: 8,
    question: "What is the volume of a cube whose side length is 4 cm?",
    options: ["16 cm³", "32 cm³", "48 cm³", "96 cm³", "64 cm³"],
    correctAnswer: 4,
  },
  {
    id: 9,
    question: "Find the simple interest on Rs. 5,000 at 8% per annum for 2 years.",
    options: ["Rs. 800", "Rs. 400", "Rs. 600", "Rs. 1,000", "Rs. 850"],
    correctAnswer: 0,
  },
  {
    id: 10,
    question: "What is the median of the data set: 12, 5, 19, 8, 15, 22, 10?",
    options: ["10", "15", "19", "8", "12"],
    correctAnswer: 4,
  },

  // ================= RIDDLES & LOGIC (11 - 24) =================
  {
    id: 11,
    question: "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?",
    options: ["A shadow", "A cloud", "A whistle", "An echo", "A whisper"],
    correctAnswer: 3,
  },
  {
    id: 12,
    question: "The more of this there is, the less you see. What is it?",
    options: ["Fog", "Darkness", "Light", "Smoke", "Glass"],
    correctAnswer: 1,
  },
  {
    id: 13,
    question: "What has keys that open no locks, space, and no room, and allows you to enter, but not go outside?",
    options: ["A keyboard", "A piano", "A map", "A house", "A safe"],
    correctAnswer: 0,
  },
  {
    id: 14,
    question: "I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?",
    options: ["A globe", "A painting", "A dream", "A desert", "A map"],
    correctAnswer: 4,
  },
  {
    id: 15,
    question: "What can travel all around the world without leaving its corner?",
    options: ["An airplane", "The wind", "A postage stamp", "A compass", "A satellite"],
    correctAnswer: 2,
  },
  {
    id: 16,
    question: "I am not alive, but I grow. I don't have lungs, but I need air. I don't have a mouth, but water kills me. What am I?",
    options: ["A plant", "Fire", "Rust", "Ice", "A shadow"],
    correctAnswer: 1,
  },
  {
    id: 17,
    question: "What has many teeth, but cannot bite?",
    options: ["A zipper", "A saw", "A comb", "A gear", "A fork"],
    correctAnswer: 2,
  },
  {
    id: 18,
    question: "What belongs to you, but other people use it more than you do?",
    options: ["Your phone", "Your money", "Your time", "Your name", "Your advice"],
    correctAnswer: 3,
  },
  {
    id: 19,
    question: "Forward I am heavy, but backward I am not. What am I?",
    options: ["The word 'ton'", "A stone", "A scale", "The word 'raw'", "Lead"],
    correctAnswer: 0,
  },
  {
    id: 20,
    question: "If it takes 5 machines 5 minutes to make 5 widgets, how long would it take 100 machines to make 100 widgets?",
    options: ["100 minutes", "20 minutes", "1 minute", "50 minutes", "5 minutes"],
    correctAnswer: 4,
  },
  {
    id: 21,
    question: "What number comes next in this sequence: 2, 6, 12, 20, 30, ___?",
    options: ["36", "40", "44", "42", "48"],
    correctAnswer: 3,
  },
  {
    id: 22,
    question: "Mary's father has five daughters: Nana, Nene, Nini, Nono, and who?",
    options: ["Nunu", "Mary", "Nina", "Mimi", "Nana Jr."],
    correctAnswer: 1,
  },
  {
    id: 23,
    question: "If you overtake the person in second place in a race, what place are you in now?",
    options: ["First place", "Third place", "Second place", "Fourth place", "Last place"],
    correctAnswer: 2,
  },
  {
    id: 24,
    question: "Two fathers and two sons go fishing together. They each catch one fish, yet they only bring home three fish in total. How is this possible?",
    options: ["One fish escaped", "They are a grandfather, his son, and his grandson", "One person didn't fish", "They shared one fish", "Two of them are twins"],
    correctAnswer: 1,
  },

  // ================= IQ & LOGICAL REASONING (25 - 38) =================
  {
    id: 25,
    question: "If 'APPLE' is coded as 'BQQMF', how is 'GRAPE' coded in that same language?",
    options: ["HSBQF", "HQZOD", "HSBPE", "FSBQF", "HTBQF"],
    correctAnswer: 0,
  },
  {
    id: 26,
    question: "Find the odd one out: Copper, Iron, Brass, Aluminum, Silver.",
    options: ["Copper", "Iron", "Aluminum", "Brass", "Silver"],
    correctAnswer: 3,
  },
  {
    id: 27,
    question: "Pointing to a photograph, Ram said, 'He is the only son of my grandfather's only son.' How is the boy in the photograph related to Ram?",
    options: ["Cousin", "Ram himself", "Brother", "Uncle", "Nephew"],
    correctAnswer: 1,
  },
  {
    id: 28,
    question: "Complete the analogy: Doctor : Hospital :: Teacher : ?",
    options: ["Student", "Book", "Classroom", "Blackboard", "School"],
    correctAnswer: 4,
  },
  {
    id: 29,
    question: "A clock shows 3:00. What is the angle between the hour hand and the minute hand?",
    options: ["60°", "120°", "90°", "45°", "180°"],
    correctAnswer: 2,
  },
  {
    id: 30,
    question: "Sita walks 10 meters North, turns right and walks 10 meters, then turns right again and walks 10 meters. Which direction is she facing now?",
    options: ["South", "North", "East", "West", "North-East"],
    correctAnswer: 0,
  },
  {
    id: 31,
    question: "Which number replaces the question mark: 3, 9, 27, 81, ?",
    options: ["162", "324", "216", "243", "189"],
    correctAnswer: 3,
  },
  {
    id: 32,
    question: "If yesterday was Tuesday, what day of the week will the day after tomorrow be?",
    options: ["Thursday", "Friday", "Saturday", "Sunday", "Wednesday"],
    correctAnswer: 1,
  },
  {
    id: 33,
    question: "In a row of 25 students, Ramesh is 12th from the left end. What is his position from the right end?",
    options: ["13th", "15th", "14th", "12th", "11th"],
    correctAnswer: 2,
  },
  {
    id: 34,
    question: "Find the missing letters: AZ, BY, CX, DW, ?",
    options: ["EV", "EU", "FV", "EX", "EW"],
    correctAnswer: 0,
  },
  {
    id: 35,
    question: "Which word CANNOT be formed using the letters of the word 'ENVIRONMENT'?",
    options: ["RIVER", "ENTER", "MOVIE", "MENTOR", "NATION"],
    correctAnswer: 4,
  },
  {
    id: 36,
    question: "If '+' means '×', '-' means '÷', '×' means '-', and '÷' means '+', what is the value of: 12 ÷ 4 + 3 - 2?",
    options: ["12", "18", "24", "15", "9"],
    correctAnswer: 1,
  },
  {
    id: 37,
    question: "A farmer had 17 sheep. All but 9 died. How many live sheep are left?",
    options: ["8", "0", "9", "17", "1"],
    correctAnswer: 2,
  },
  {
    id: 38,
    question: "Complete the number series: 1, 1, 2, 3, 5, 8, 13, ?",
    options: ["18", "20", "19", "21", "24"],
    correctAnswer: 3,
  },

  // ================= SCIENCE (39 - 54) =================
  {
    id: 39,
    question: "Which gas is most abundant in Earth's atmosphere?",
    options: ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon", "Hydrogen"],
    correctAnswer: 0,
  },
  {
    id: 40,
    question: "What is the chemical formula of common table salt?",
    options: ["KCl", "NaOH", "CaCO₃", "HCl", "NaCl"],
    correctAnswer: 4,
  },
  {
    id: 41,
    question: "Which vitamin is produced in the human skin when exposed to sunlight?",
    options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D", "Vitamin K"],
    correctAnswer: 3,
  },
  {
    id: 42,
    question: "What is the pH value of pure distilled water at 25°C?",
    options: ["5", "7", "0", "9", "14"],
    correctAnswer: 1,
  },
  {
    id: 43,
    question: "Which blood group is known as the 'Universal Donor'?",
    options: ["AB+", "A-", "O-", "B+", "O+"],
    correctAnswer: 2,
  },
  {
    id: 44,
    question: "Which planet in our solar system has the shortest day (fastest rotation)?",
    options: ["Jupiter", "Mercury", "Mars", "Earth", "Saturn"],
    correctAnswer: 0,
  },
  {
    id: 45,
    question: "What type of energy is stored in a stretched rubber band?",
    options: ["Kinetic energy", "Thermal energy", "Chemical energy", "Elastic potential energy", "Nuclear energy"],
    correctAnswer: 3,
  },
  {
    id: 46,
    question: "Which metal remains in a liquid state at room temperature?",
    options: ["Gallium", "Mercury", "Sodium", "Lead", "Zinc"],
    correctAnswer: 1,
  },
  {
    id: 47,
    question: "Which part of the brain controls balance, posture, and coordination of voluntary movements?",
    options: ["Cerebrum", "Medulla oblongata", "Cerebellum", "Hypothalamus", "Spinal cord"],
    correctAnswer: 2,
  },
  {
    id: 48,
    question: "What is the process by which a solid changes directly into a gas without becoming a liquid?",
    options: ["Evaporation", "Condensation", "Sublimation", "Deposition", "Melting"],
    correctAnswer: 2,
  },
  {
    id: 49,
    question: "Which acid is naturally found in lemons and oranges?",
    options: ["Citric acid", "Acetic acid", "Lactic acid", "Tartaric acid", "Formic acid"],
    correctAnswer: 0,
  },
  {
    id: 50,
    question: "What is the SI unit of electric current?",
    options: ["Volt", "Ohm", "Watt", "Coulomb", "Ampere"],
    correctAnswer: 4,
  },
  {
    id: 51,
    question: "Which tissue in plants transports water and minerals from the roots to the leaves?",
    options: ["Phloem", "Cambium", "Epidermis", "Xylem", "Cortex"],
    correctAnswer: 3,
  },
  {
    id: 52,
    question: "Why does the sky appear blue during a clear day?",
    options: ["Reflection of ocean water", "Scattering of shorter blue wavelengths of sunlight", "Absorption of red light by ozone", "Refraction through clouds", "Emission of blue gas by nitrogen"],
    correctAnswer: 1,
  },
  {
    id: 53,
    question: "How many pairs of chromosomes are present in a normal human body cell?",
    options: ["22 pairs", "46 pairs", "23 pairs", "24 pairs", "21 pairs"],
    correctAnswer: 2,
  },
  {
    id: 54,
    question: "Which layer of the atmosphere contains the ozone layer that absorbs harmful UV radiation?",
    options: ["Stratosphere", "Troposphere", "Mesosphere", "Thermosphere", "Exosphere"],
    correctAnswer: 0,
  },

  // ================= NEPAL GK, GEOGRAPHY, CULTURE & HISTORY (55 - 80) =================
  {
    id: 55,
    question: "Which is the largest national park in Nepal by area?",
    options: ["Chitwan National Park", "Bardiya National Park", "Sagarmatha National Park", "Langtang National Park", "Shey-Phoksundo National Park"],
    correctAnswer: 4,
  },
  {
    id: 56,
    question: "What is the national flower of Nepal?",
    options: ["Lotus", "Marigold", "Lali Gurans (Rhododendron)", "Sunflower", "Jasmine"],
    correctAnswer: 2,
  },
  {
    id: 57,
    question: "Who wrote the lyrics of Nepal's current national anthem, 'Sayaun Thunga Phoolka'?",
    options: ["Byakul Maila (Pradeep Kumar Rai)", "Amber Gurung", "Madhav Prasad Ghimire", "Laxmi Prasad Devkota", "Gopal Prasad Rimal"],
    correctAnswer: 0,
  },
  {
    id: 58,
    question: "Which river is the longest river flowing inside Nepal?",
    options: ["Koshi", "Gandaki", "Bagmati", "Karnali", "Trishuli"],
    correctAnswer: 3,
  },
  {
    id: 59,
    question: "In which district is the famous religious site Muktinath located?",
    options: ["Manang", "Mustang", "Myagdi", "Dolpa", "Gorkha"],
    correctAnswer: 1,
  },
  {
    id: 60,
    question: "How many eight-thousander peaks (mountains above 8,000 meters) are located wholly or partly in Nepal?",
    options: ["6", "7", "8", "9", "10"],
    correctAnswer: 2,
  },
  {
    id: 61,
    question: "Who was the first woman President of Nepal?",
    options: ["Bidya Devi Bhandari", "Onsari Gharti Magar", "Sushila Karki", "Sahana Pradhan", "Pasang Lhamu Sherpa"],
    correctAnswer: 0,
  },
  {
    id: 62,
    question: "Which festival in Nepal is celebrated by worshipping crows, dogs, cows, and oxen?",
    options: ["Dashain", "Chhath", "Teej", "Maghe Sankranti", "Tihar"],
    correctAnswer: 4,
  },
  {
    id: 63,
    question: "What is the official height of Mount Everest jointly announced by Nepal and China in 2020?",
    options: ["8,848 meters", "8,850 meters", "8,844.43 meters", "8,848.86 meters", "8,849.12 meters"],
    correctAnswer: 3,
  },
  {
    id: 64,
    question: "Which district of Nepal is known as the 'District of 52 Lakes and 53 Hills'?",
    options: ["Kaski", "Rukum East / Rukum", "Ilam", "Palpa", "Rolpa"],
    correctAnswer: 1,
  },
  {
    id: 65,
    question: "Who was the first Nepali woman to climb Mount Everest?",
    options: ["Lhakpa Sherpa", "Mira Rai", "Pasang Lhamu Sherpa", "Phura Dikku Sherpa", "Dawa Yangzum Sherpa"],
    correctAnswer: 2,
  },
  {
    id: 66,
    question: "Which treaty signed in 1816 ended the Anglo-Nepalese War?",
    options: ["Treaty of Sugauli", "Treaty of Betrawati", "Treaty of Thapathali", "Treaty of Peace and Friendship", "Treaty of Kerung"],
    correctAnswer: 0,
  },
  {
    id: 67,
    question: "Which is the largest lake in Nepal by surface area?",
    options: ["Phewa Lake", "Tilicho Lake", "Shey-Phoksundo Lake", "Ghodaghodi Lake", "Rara Lake"],
    correctAnswer: 4,
  },
  {
    id: 68,
    question: "In which district is Khaptad National Park located (spanning four districts of Sudurpashchim)?",
    options: ["Kailali", "Kanchanpur", "Darchula", "Bajhang (and Bajura, Achham, Doti)", "Baitadi"],
    correctAnswer: 3,
  },
  {
    id: 69,
    question: "Who is the author of the famous Nepali novel 'Muna Madan'?",
    options: ["Bhanubhakta Acharya", "Laxmi Prasad Devkota", "Balkrishna Sama", "Parijat", "Bishweshwar Prasad Koirala"],
    correctAnswer: 1,
  },
  {
    id: 70,
    question: "Which place in Nepal receives the highest average annual rainfall?",
    options: ["Mustang", "Dhangadhi", "Lumle (Kaski)", "Janakpur", "Biratnagar"],
    correctAnswer: 2,
  },
  {
    id: 71,
    question: "On which date (BS) was the current Constitution of Nepal promulgated?",
    options: ["Ashoj 3, 2072 BS", "Baisakh 11, 2063 BS", "Jestha 15, 2065 BS", "Falgun 7, 2007 BS", "Mangsir 5, 2063 BS"],
    correctAnswer: 0,
  },
  {
    id: 72,
    question: "Which ancient monument in Kathmandu is also known as the 'Monkey Temple'?",
    options: ["Boudhanath", "Pashupatinath", "Changu Narayan", "Dharahara", "Swayambhunath"],
    correctAnswer: 4,
  },
  {
    id: 73,
    question: "Which Nepali king started the Malla era of pagoda-style architecture and is credited with building Kasthamandap?",
    options: ["Pratap Malla", "Jayasthiti Malla", "Siddhi Narsingh Malla", "Laxmi Narsingh Malla", "Yaksha Malla"],
    correctAnswer: 3,
  },
  {
    id: 74,
    question: "What is the name of the traditional stringed musical instrument widely played by the Gandharva community of Nepal?",
    options: ["Madal", "Sarangi", "Bansuri", "Tungna", "Damphu"],
    correctAnswer: 1,
  },
  {
    id: 75,
    question: "Which highway is known as the longest highway in Nepal running from Mechi in the east to Mahakali in the west?",
    options: ["Prithvi Highway", "Araniko Highway", "Mahendra Highway (East-West Highway)", "Tribhuvan Highway", "BP Highway"],
    correctAnswer: 2,
  },
  {
    id: 76,
    question: "Which UNESCO World Heritage Site in Nepal is the oldest Hindu temple in the Kathmandu Valley?",
    options: ["Changu Narayan Temple", "Pashupatinath Temple", "Krishna Mandir", "Dakshinkali Temple", "Budhanilkantha"],
    correctAnswer: 0,
  },
  {
    id: 77,
    question: "How many local levels (municipalities and rural municipalities combined) are there in Nepal?",
    options: ["674", "744", "77", "753", "761"],
    correctAnswer: 3,
  },
  {
    id: 78,
    question: "Which district is famous as the 'Gateway to Mount Everest' because of Lukla Airport?",
    options: ["Taplejung", "Solukhumbu", "Sankhuwasabha", "Dolakha", "Ramechhap"],
    correctAnswer: 1,
  },
  {
    id: 79,
    question: "Who introduced the 'Nepal Sambat' calendar?",
    options: ["King Manadeva", "Amshuverma", "Shankhadhar Sakhwa", "Prithvi Narayan Shah", "Jayasthiti Malla"],
    correctAnswer: 2,
  },
  {
    id: 80,
    question: "Which wildlife reserve in Nepal is famous for conserving wild water buffaloes (Arna)?",
    options: ["Koshi Tappu Wildlife Reserve", "Parsa National Park", "Shuklaphanta National Park", "Banke National Park", "Dhorpatan Hunting Reserve"],
    correctAnswer: 0,
  },

  // ================= COMPUTER SCIENCE - INTERMEDIATE / HARD (81 - 100) =================
  {
    id: 81,
    question: "What is the binary equivalent of the decimal number 25?",
    options: ["10101", "11011", "10011", "11100", "11001"],
    correctAnswer: 4,
  },
  {
    id: 82,
    question: "Which type of memory is volatile and loses its stored data as soon as power is turned off?",
    options: ["ROM", "RAM", "SSD", "Hard Disk Drive", "Flash Memory"],
    correctAnswer: 1,
  },
  {
    id: 83,
    question: "In networking, which protocol is responsible for automatically assigning IP addresses to devices on a network?",
    options: ["DNS", "HTTP", "DHCP", "FTP", "SMTP"],
    correctAnswer: 2,
  },
  {
    id: 84,
    question: "What does SQL stand for in database management?",
    options: ["Structured Query Language", "Simple Question Language", "System Query Logic", "Sequential Query Link", "Standardized Queue Language"],
    correctAnswer: 0,
  },
  {
    id: 85,
    question: "Which logic gate outputs 1 (TRUE) ONLY when both of its inputs are 1 (TRUE)?",
    options: ["OR gate", "XOR gate", "NAND gate", "AND gate", "NOR gate"],
    correctAnswer: 3,
  },
  {
    id: 86,
    question: "How many megabytes (MB) are equal to 1 gigabyte (GB) in standard binary memory measurement?",
    options: ["1000 MB", "1024 MB", "512 MB", "2048 MB", "256 MB"],
    correctAnswer: 1,
  },
  {
    id: 87,
    question: "What is the primary function of DNS (Domain Name System) on the internet?",
    options: ["Encrypts passwords during login", "Blocks unauthorized firewall traffic", "Translates human-readable domain names into IP addresses", "Compresses large video files", "Assigns MAC addresses to hardware"],
    correctAnswer: 2,
  },
  {
    id: 88,
    question: "Which of the following is a hexadecimal digit that represents the decimal value 15?",
    options: ["F", "E", "D", "A", "C"],
    correctAnswer: 0,
  },
  {
    id: 89,
    question: "In cybersecurity, what is 'phishing'?",
    options: ["Scanning open network ports", "Overloading a server with fake traffic", "Guessing passwords using brute force", "Encrypting files for ransom", "Tricking users into revealing sensitive data via fake emails or websites"],
    correctAnswer: 4,
  },
  {
    id: 90,
    question: "Which CPU component performs arithmetic calculations and logical comparisons?",
    options: ["Control Unit (CU)", "Register", "Cache", "Arithmetic Logic Unit (ALU)", "Motherboard Bus"],
    correctAnswer: 3,
  },
  {
    id: 91,
    question: "What will be the output of the Python expression: `print(17 // 3)`?",
    options: ["5.66", "5", "2", "6", "5.0"],
    correctAnswer: 1,
  },
  {
    id: 92,
    question: "Which generation of computers introduced the use of Integrated Circuits (ICs)?",
    options: ["First Generation", "Second Generation", "Third Generation", "Fourth Generation", "Fifth Generation"],
    correctAnswer: 2,
  },
  {
    id: 93,
    question: "What is the main difference between HTTP and HTTPS?",
    options: ["HTTPS encrypts data using SSL/TLS", "HTTPS is only used for mobile apps", "HTTP is faster because it uses fiber optics", "HTTPS does not require an IP address", "HTTP cannot load images"],
    correctAnswer: 0,
  },
  {
    id: 94,
    question: "In a relational database, what is a 'Primary Key'?",
    options: ["A password used to open the database", "The first column of every table", "A backup copy of a table", "A key used to sort text alphabetically", "A column that uniquely identifies each record in a table"],
    correctAnswer: 4,
  },
  {
    id: 95,
    question: "Which data structure follows the LIFO (Last-In, First-Out) principle?",
    options: ["Queue", "Array", "Linked List", "Stack", "Tree"],
    correctAnswer: 3,
  },
  {
    id: 96,
    question: "What is the octal equivalent of the binary number `110101`?",
    options: ["55", "65", "75", "53", "63"],
    correctAnswer: 1,
  },
  {
    id: 97,
    question: "Which network topology connects every device to a single central hub or switch?",
    options: ["Bus topology", "Ring topology", "Star topology", "Mesh topology", "Tree topology"],
    correctAnswer: 2,
  },
  {
    id: 98,
    question: "What does BIOS stand for?",
    options: ["Basic Input Output System", "Binary Integrated Operating Software", "Boot Internal Operation Setup", "Basic Interface Output Service", "Built-In Operating System"],
    correctAnswer: 0,
  },
  {
    id: 99,
    question: "Which programming language is primarily used for styling and designing the layout of web pages?",
    options: ["SQL", "C++", "Python", "PHP", "CSS"],
    correctAnswer: 4,
  },
  {
    id: 100,
    question: "What is the decimal value of the binary number `10110`?",
    options: ["20", "18", "24", "22", "26"],
    correctAnswer: 3,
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