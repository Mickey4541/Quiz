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

// const questions: Question[] = [
//   {
//     id: 1,
//     question: "What does CPU stand for?",
//     options: [
//       "Central Processing Unit",
//       "Computer Personal Unit",
//       "Central Program Unit",
//       "Computer Processing Unit",
//       "Central Performance Unit",
//     ],
//     correctAnswer: 0,
//   },
//   {
//     id: 2,
//     question: "Which of the following is an input device?",
//     options: ["Monitor", "Printer", "Keyboard", "Speaker", "Projector"],
//     correctAnswer: 2,
//   },
//   {
//     id: 3,
//     question: "What does RAM stand for?",
//     options: [
//       "Read Access Memory",
//       "Random Access Memory",
//       "Rapid Access Memory",
//       "Real Access Memory",
//       "Remote Access Memory",
//     ],
//     correctAnswer: 1,
//   },
//   {
//     id: 4,
//     question: "Which is the brain of the computer?",
//     options: ["Hard Drive", "RAM", "CPU", "Monitor", "Keyboard"],
//     correctAnswer: 2,
//   },
//   {
//     id: 5,
//     question: "What does WWW stand for?",
//     options: ["World Wide Web", "World Web Wide", "Wide World Web", "Web World Wide", "World Wide Website"],
//     correctAnswer: 0,
//   },
//   {
//     id: 6,
//     question: "Which of the following is system software?",
//     options: ["MS Word", "Operating System", "Calculator", "Media Player", "Web Browser"],
//     correctAnswer: 1,
//   },
//   {
//     id: 7,
//     question: "What is the full form of USB?",
//     options: [
//       "Universal Serial Bus",
//       "Universal System Bus",
//       "United Serial Bus",
//       "Universal Service Bus",
//       "United System Bus",
//     ],
//     correctAnswer: 0,
//   },
//   {
//     id: 8,
//     question: "Which device is used to connect to the internet?",
//     options: ["Printer", "Scanner", "Modem", "Speaker", "Webcam"],
//     correctAnswer: 2,
//   },
//   {
//     id: 9,
//     question: "What does GUI stand for?",
//     options: [
//       "General User Interface",
//       "Graphical User Interface",
//       "Global User Interface",
//       "Generic User Interface",
//       "Guided User Interface",
//     ],
//     correctAnswer: 1,
//   },
//   {
//     id: 10,
//     question: "Which is a volatile memory?",
//     options: ["Hard Disk", "CD-ROM", "RAM", "DVD", "Flash Drive"],
//     correctAnswer: 2,
//   },
//   {
//     id: 11,
//     question: "What is the smallest unit of data in a computer?",
//     options: ["Byte", "Bit", "Kilobyte", "Megabyte", "Word"],
//     correctAnswer: 1,
//   },
//   {
//     id: 12,
//     question: "Which programming language is known as the mother of all languages?",
//     options: ["Java", "Python", "C", "BASIC", "Assembly"],
//     correctAnswer: 2,
//   },
//   {
//     id: 13,
//     question: "What does HTML stand for?",
//     options: [
//       "Hyper Text Markup Language",
//       "High Tech Modern Language",
//       "Home Tool Markup Language",
//       "Hyperlink and Text Markup Language",
//       "Hyper Transfer Markup Language",
//     ],
//     correctAnswer: 0,
//   },
//   {
//     id: 14,
//     question: "Which is an example of application software?",
//     options: ["Windows", "Linux", "MS Excel", "Device Drivers", "BIOS"],
//     correctAnswer: 2,
//   },
//   {
//     id: 15,
//     question: "What is the main function of an operating system?",
//     options: ["Run applications", "Manage hardware and software", "Browse internet", "Create documents", "Play games"],
//     correctAnswer: 1,
//   },
//   {
//     id: 16,
//     question: "Which storage device has the largest capacity?",
//     options: ["Floppy Disk", "CD-ROM", "DVD", "Hard Disk", "Pen Drive"],
//     correctAnswer: 3,
//   },
//   {
//     id: 17,
//     question: "What does PDF stand for?",
//     options: [
//       "Portable Document Format",
//       "Personal Document Format",
//       "Public Document Format",
//       "Protected Document Format",
//       "Printed Document Format",
//     ],
//     correctAnswer: 0,
//   },
//   {
//     id: 18,
//     question: "Which is the fastest type of memory?",
//     options: ["Hard Disk", "RAM", "Cache Memory", "ROM", "CD-ROM"],
//     correctAnswer: 2,
//   },
//   {
//     id: 19,
//     question: "What is a firewall used for?",
//     options: ["Speed up internet", "Security protection", "Data storage", "Print documents", "Play videos"],
//     correctAnswer: 1,
//   },
//   {
//     id: 20,
//     question: "Which protocol is used for sending emails?",
//     options: ["HTTP", "FTP", "SMTP", "TCP", "UDP"],
//     correctAnswer: 2,
//   },
//   {
//     id: 21,
//     question: "What does BIOS stand for?",
//     options: [
//       "Basic Input Output System",
//       "Binary Input Output System",
//       "Basic Internal Operating System",
//       "Binary Internal Operating System",
//       "Basic Input Operating System",
//     ],
//     correctAnswer: 0,
//   },
//   {
//     id: 22,
//     question: "Which is an example of a search engine?",
//     options: ["Microsoft Word", "Google", "Windows", "Photoshop", "Excel"],
//     correctAnswer: 1,
//   },
//   {
//     id: 23,
//     question: "What is malware?",
//     options: ["Good software", "Malicious software", "System software", "Application software", "Hardware component"],
//     correctAnswer: 1,
//   },
//   {
//     id: 24,
//     question: "Which key combination is used to copy text?",
//     options: ["Ctrl + V", "Ctrl + C", "Ctrl + X", "Ctrl + Z", "Ctrl + A"],
//     correctAnswer: 1,
//   },
//   {
//     id: 25,
//     question: "What is the function of a router?",
//     options: ["Store data", "Print documents", "Connect networks", "Run programs", "Display images"],
//     correctAnswer: 2,
//   },
//   {
//     id: 26,
//     question: "Which file extension is used for executable files in Windows?",
//     options: [".txt", ".doc", ".exe", ".jpg", ".mp3"],
//     correctAnswer: 2,
//   },
//   {
//     id: 27,
//     question: "What does LAN stand for?",
//     options: [
//       "Large Area Network",
//       "Local Area Network",
//       "Long Area Network",
//       "Limited Area Network",
//       "Linear Area Network",
//     ],
//     correctAnswer: 1,
//   },
//   {
//     id: 28,
//     question: "Which is a programming language?",
//     options: ["Windows", "Java", "Excel", "PowerPoint", "Photoshop"],
//     correctAnswer: 1,
//   },
//   {
//     id: 29,
//     question: "What is phishing?",
//     options: [
//       "A type of fish",
//       "A cyber attack",
//       "A programming language",
//       "A hardware component",
//       "A software application",
//     ],
//     correctAnswer: 1,
//   },
//   {
//     id: 30,
//     question: "Which device is used to take hard copy of a document?",
//     options: ["Scanner", "Monitor", "Printer", "Speaker", "Webcam"],
//     correctAnswer: 2,
//   },
//   {
//     id: 31,
//     question: "What does IP stand for in IP address?",
//     options: [
//       "Internet Protocol",
//       "Internal Protocol",
//       "International Protocol",
//       "Internet Program",
//       "Internal Program",
//     ],
//     correctAnswer: 0,
//   },
//   {
//     id: 32,
//     question: "Which is the most common type of computer memory?",
//     options: ["ROM", "RAM", "Cache", "Register", "Hard Disk"],
//     correctAnswer: 1,
//   },
//   {
//     id: 33,
//     question: "What is a virus in computer terms?",
//     options: ["Hardware problem", "Software problem", "Malicious program", "System error", "Network issue"],
//     correctAnswer: 2,
//   },
//   {
//     id: 34,
//     question: "Which company developed Windows operating system?",
//     options: ["Apple", "Google", "Microsoft", "IBM", "Oracle"],
//     correctAnswer: 2,
//   },
//   {
//     id: 35,
//     question: "What is the purpose of a UPS?",
//     options: ["Speed up computer", "Backup power supply", "Connect to internet", "Store data", "Print documents"],
//     correctAnswer: 1,
//   },
//   {
//     id: 36,
//     question: "Which is an example of cloud storage?",
//     options: ["Hard Drive", "CD-ROM", "Google Drive", "RAM", "Cache"],
//     correctAnswer: 2,
//   },
//   {
//     id: 37,
//     question: "What does SQL stand for?",
//     options: [
//       "Structured Query Language",
//       "Simple Query Language",
//       "Standard Query Language",
//       "System Query Language",
//       "Secure Query Language",
//     ],
//     correctAnswer: 0,
//   },
//   {
//     id: 38,
//     question: "Which is used to create presentations?",
//     options: ["MS Word", "MS Excel", "MS PowerPoint", "Notepad", "Paint"],
//     correctAnswer: 2,
//   },
//   {
//     id: 39,
//     question: "What is bandwidth?",
//     options: ["Computer speed", "Data transfer rate", "Memory size", "Screen resolution", "Processor speed"],
//     correctAnswer: 1,
//   },
//   {
//     id: 40,
//     question: "Which is an antivirus software?",
//     options: ["MS Word", "Norton", "Excel", "PowerPoint", "Paint"],
//     correctAnswer: 1,
//   },
//   {
//     id: 41,
//     question: "What does FTP stand for?",
//     options: [
//       "File Transfer Protocol",
//       "Fast Transfer Protocol",
//       "File Transport Protocol",
//       "Fast Transport Protocol",
//       "File Transmission Protocol",
//     ],
//     correctAnswer: 0,
//   },
//   {
//     id: 42,
//     question: "Which is a web browser?",
//     options: ["MS Word", "Chrome", "Excel", "PowerPoint", "Paint"],
//     correctAnswer: 1,
//   },
//   {
//     id: 43,
//     question: "What is the function of ALU in CPU?",
//     options: [
//       "Store data",
//       "Arithmetic and Logic operations",
//       "Control operations",
//       "Input/Output operations",
//       "Memory management",
//     ],
//     correctAnswer: 1,
//   },
//   {
//     id: 44,
//     question: "Which is a database management system?",
//     options: ["MS Word", "MySQL", "Paint", "Calculator", "Media Player"],
//     correctAnswer: 1,
//   },
//   {
//     id: 45,
//     question: "What does HTTPS stand for?",
//     options: [
//       "Hyper Text Transfer Protocol Secure",
//       "High Text Transfer Protocol Secure",
//       "Hyper Text Transport Protocol Secure",
//       "High Text Transport Protocol Secure",
//       "Hyper Transfer Text Protocol Secure",
//     ],
//     correctAnswer: 0,
//   },
//   {
//     id: 46,
//     question: "Which is used for video calling?",
//     options: ["MS Word", "Skype", "Excel", "PowerPoint", "Paint"],
//     correctAnswer: 1,
//   },
//   {
//     id: 47,
//     question: "What is the full form of WiFi?",
//     options: ["Wireless Fidelity", "Wide Fidelity", "Wireless Frequency", "Wide Frequency", "Wireless Function"],
//     correctAnswer: 0,
//   },
//   {
//     id: 48,
//     question: "Which is an image editing software?",
//     options: ["MS Word", "Photoshop", "Excel", "PowerPoint", "Notepad"],
//     correctAnswer: 1,
//   },
//   {
//     id: 49,
//     question: "What does URL stand for?",
//     options: [
//       "Uniform Resource Locator",
//       "Universal Resource Locator",
//       "Uniform Resource Link",
//       "Universal Resource Link",
//       "Uniform Reference Locator",
//     ],
//     correctAnswer: 0,
//   },
//   {
//     id: 50,
//     question: "Which is used to compress files?",
//     options: ["MS Word", "WinRAR", "Excel", "PowerPoint", "Paint"],
//     correctAnswer: 1,
//   },
//   {
//     id: 51,
//     question: "Which key is used to delete characters to the left of the cursor?",
//     options: ["Delete", "Backspace", "Insert", "Shift", "Tab"],
//     correctAnswer: 1,
//   },
//   {
//     id: 52,
//     question: "What is the shortcut for 'Paste' in Windows?",
//     options: ["Ctrl + X", "Ctrl + V", "Ctrl + C", "Ctrl + P", "Ctrl + Z"],
//     correctAnswer: 1,
//   },
//   {
//     id: 53,
//     question: "Which of the following is NOT an input device?",
//     options: ["Mouse", "Keyboard", "Monitor", "Scanner", "Microphone"],
//     correctAnswer: 2,
//   },
//   {
//     id: 54,
//     question: "Who is known as the father of computers?",
//     options: ["Alan Turing", "Charles Babbage", "Bill Gates", "Steve Jobs", "Ada Lovelace"],
//     correctAnswer: 1,
//   },
//   {
//     id: 55,
//     question: "Which of these is an example of an output device?",
//     options: ["CPU", "Monitor", "Keyboard", "Mouse", "Scanner"],
//     correctAnswer: 1,
//   },
//   {
//     id: 56,
//     question: "What is the main function of the Control Unit in the CPU?",
//     options: [
//       "Store data",
//       "Perform calculations",
//       "Manage input/output",
//       "Direct operations",
//       "Display images",
//     ],
//     correctAnswer: 3,
//   },
//   {
//     id: 57,
//     question: "Which of the following is a primary memory device?",
//     options: ["RAM", "Hard Disk", "CD-ROM", "Pen Drive", "DVD"],
//     correctAnswer: 0,
//   },
//   {
//     id: 58,
//     question: "Which language is used to create web pages?",
//     options: ["C++", "HTML", "Python", "Java", "SQL"],
//     correctAnswer: 1,
//   },
//   {
//     id: 59,
//     question: "Which of the following is not a programming language?",
//     options: ["Python", "Java", "Linux", "C", "BASIC"],
//     correctAnswer: 2,
//   },
//   {
//     id: 60,
//     question: "What is the function of a scanner?",
//     options: [
//       "Print documents",
//       "Convert images to digital form",
//       "Store data",
//       "Display images",
//       "Play music",
//     ],
//     correctAnswer: 1,
//   },
//   {
//     id: 61,
//     question: "Which device is used to store large amounts of data permanently?",
//     options: ["RAM", "ROM", "Hard Disk", "Cache", "Register"],
//     correctAnswer: 2,
//   },
//   {
//     id: 62,
//     question: "Which of these is NOT a type of computer network?",
//     options: ["LAN", "WAN", "MAN", "PAN", "CAN"],
//     correctAnswer: 4,
//   },
//   {
//     id: 63,
//     question: "Which company is known as 'Big Blue'?",
//     options: ["Microsoft", "IBM", "Apple", "Google", "Intel"],
//     correctAnswer: 1,
//   },
//   {
//     id: 64,
//     question: "What does OS stand for?",
//     options: [
//       "Operating System",
//       "Open Source",
//       "Office Suite",
//       "Output System",
//       "Online Service",
//     ],
//     correctAnswer: 0,
//   },
//   {
//     id: 65,
//     question: "Which of the following is not an operating system?",
//     options: ["Linux", "Windows", "Android", "Photoshop", "iOS"],
//     correctAnswer: 3,
//   },
//   {
//     id: 66,
//     question: "Which is the first electronic computer?",
//     options: ["ENIAC", "UNIVAC", "EDVAC", "IBM PC", "Apple I"],
//     correctAnswer: 0,
//   },
//   {
//     id: 67,
//     question: "What is the full form of ALU?",
//     options: [
//       "Arithmetic Logic Unit",
//       "Application Logic Unit",
//       "Array Logic Unit",
//       "Arithmetic List Unit",
//       "Analog Logic Unit",
//     ],
//     correctAnswer: 0,
//   },
//   {
//     id: 68,
//     question: "Which of the following is a web browser?",
//     options: ["Excel", "Firefox", "Word", "PowerPoint", "Access"],
//     correctAnswer: 1,
//   },
//   {
//     id: 69,
//     question: "Which is the shortcut key to 'Undo'?",
//     options: ["Ctrl + X", "Ctrl + V", "Ctrl + Z", "Ctrl + A", "Ctrl + S"],
//     correctAnswer: 2,
//   },
//   {
//     id: 70,
//     question: "What does 'booting' mean?",
//     options: [
//       "Shutting down the computer",
//       "Starting the computer",
//       "Installing software",
//       "Connecting to the internet",
//       "Formatting a disk",
//     ],
//     correctAnswer: 1,
//   },
//   {
//     id: 71,
//     question: "Which device is used to connect multiple computers in a network?",
//     options: ["Printer", "Switch", "Monitor", "Keyboard", "Scanner"],
//     correctAnswer: 1,
//   },
//   {
//     id: 72,
//     question: "What is the full form of DVD?",
//     options: [
//       "Digital Versatile Disc",
//       "Dynamic Video Disc",
//       "Data Video Disc",
//       "Digital Video Device",
//       "Dynamic Versatile Device",
//     ],
//     correctAnswer: 0,
//   },
//   {
//     id: 73,
//     question: "Which one is not a type of computer virus?",
//     options: ["Worm", "Trojan", "Spyware", "Firewall", "Ransomware"],
//     correctAnswer: 3,
//   },
//   {
//     id: 74,
//     question: "Which of these is NOT a search engine?",
//     options: ["Google", "Bing", "Yahoo", "Facebook", "DuckDuckGo"],
//     correctAnswer: 3,
//   },
//   {
//     id: 75,
//     question: "Which company developed the Android operating system?",
//     options: ["Apple", "Google", "Microsoft", "IBM", "Intel"],
//     correctAnswer: 1,
//   },
//   {
//     id: 76,
//     question: "Which of the following is a mobile operating system?",
//     options: ["Windows", "Linux", "Android", "DOS", "macOS"],
//     correctAnswer: 2,
//   },
//   {
//     id: 77,
//     question: "Which key is used to refresh a webpage?",
//     options: ["F1", "F2", "F5", "F10", "F12"],
//     correctAnswer: 2,
//   },
//   {
//     id: 78,
//     question: "What is the main function of a modem?",
//     options: [
//       "Print documents",
//       "Play music",
//       "Convert digital signals to analog",
//       "Store data",
//       "Display images",
//     ],
//     correctAnswer: 2,
//   },
//   {
//     id: 79,
//     question: "Which is NOT a type of printer?",
//     options: ["Laser", "Inkjet", "Dot Matrix", "LED", "Monitor"],
//     correctAnswer: 4,
//   },
//   {
//     id: 80,
//     question: "What does 'bit' stand for?",
//     options: [
//       "Binary digit",
//       "Binary integer",
//       "Basic integer",
//       "Basic input",
//       "Binary input",
//     ],
//     correctAnswer: 0,
//   },
//   {
//     id: 81,
//     question: "Which is the main circuit board of a computer?",
//     options: ["Motherboard", "Processor", "RAM", "Hard Disk", "Monitor"],
//     correctAnswer: 0,
//   },
//   {
//     id: 82,
//     question: "Which of the following is NOT a storage device?",
//     options: ["CD-ROM", "RAM", "Printer", "Hard Disk", "Pen Drive"],
//     correctAnswer: 2,
//   },
//   {
//     id: 83,
//     question: "What is the function of the 'Recycle Bin'?",
//     options: [
//       "Store temporary files",
//       "Store deleted files",
//       "Store system files",
//       "Store program files",
//       "Store backup files",
//     ],
//     correctAnswer: 1,
//   },
//   {
//     id: 84,
//     question: "Which of these is an example of open-source software?",
//     options: ["Windows", "Linux", "MS Office", "Photoshop", "CorelDRAW"],
//     correctAnswer: 1,
//   },
//   {
//     id: 85,
//     question: "What does 'Ctrl + S' do in most applications?",
//     options: [
//       "Save the file",
//       "Open a file",
//       "Close the application",
//       "Print the file",
//       "Select all",
//     ],
//     correctAnswer: 0,
//   },
//   {
//     id: 86,
//     question: "Which of the following is NOT a web browser?",
//     options: ["Safari", "Opera", "Chrome", "Linux", "Edge"],
//     correctAnswer: 3,
//   },
//   {
//     id: 87,
//     question: "Which of the following is a spreadsheet application?",
//     options: ["MS Word", "MS Excel", "MS PowerPoint", "Notepad", "Paint"],
//     correctAnswer: 1,
//   },
//   {
//     id: 88,
//     question: "Which of these is used to measure computer speed?",
//     options: ["Hertz", "Bytes", "Inches", "Dots", "Watts"],
//     correctAnswer: 0,
//   },
//   {
//     id: 89,
//     question: "Which is the function key to open help in most programs?",
//     options: ["F1", "F2", "F5", "F12", "F10"],
//     correctAnswer: 0,
//   },
//   {
//     id: 90,
//     question: "Which of these is a feature of cloud computing?",
//     options: [
//       "Local storage",
//       "Remote access",
//       "Manual backup",
//       "Physical delivery",
//       "Offline only",
//     ],
//     correctAnswer: 1,
//   },
//   {
//     id: 91,
//     question: "Which of the following is NOT a valid file extension for images?",
//     options: [".jpg", ".png", ".gif", ".doc", ".bmp"],
//     correctAnswer: 3,
//   },
//   {
//     id: 92,
//     question: "What is the main function of a compiler?",
//     options: [
//       "Edit code",
//       "Run programs",
//       "Translate source code to machine code",
//       "Store data",
//       "Display output",
//     ],
//     correctAnswer: 2,
//   },
//   {
//     id: 93,
//     question: "Which of these is NOT a type of computer?",
//     options: ["Supercomputer", "Mainframe", "Microcontroller", "Calculator", "Smartphone"],
//     correctAnswer: 3,
//   },
//   {
//     id: 94,
//     question: "Which is the most common pointing device?",
//     options: ["Keyboard", "Mouse", "Monitor", "Printer", "Scanner"],
//     correctAnswer: 1,
//   },
//   {
//     id: 95,
//     question: "Which of these is an example of hardware?",
//     options: ["Windows", "Keyboard", "MS Word", "Excel", "Linux"],
//     correctAnswer: 1,
//   },
//   {
//     id: 96,
//     question: "Which of the following is a programming paradigm?",
//     options: [
//       "Object-Oriented",
//       "Spreadsheet",
//       "Presentation",
//       "Database",
//       "Word Processing",
//     ],
//     correctAnswer: 0,
//   },
//   {
//     id: 97,
//     question: "Which key is used to move to the beginning of a line in a document?",
//     options: ["End", "Home", "Insert", "Delete", "Tab"],
//     correctAnswer: 1,
//   },
//   {
//     id: 98,
//     question: "Which of these is NOT a function of an operating system?",
//     options: [
//       "Memory management",
//       "Process management",
//       "Application development",
//       "File management",
//       "Device management",
//     ],
//     correctAnswer: 2,
//   },
//   {
//     id: 99,
//     question: "Which of the following is a type of network topology?",
//     options: ["Star", "Circle", "Square", "Triangle", "Rectangle"],
//     correctAnswer: 0,
//   },
//   {
//     id: 100,
//     question: "What is the full form of ICT?",
//     options: [
//       "Information and Communication Technology",
//       "Internet and Computer Technology",
//       "Integrated Computer Technology",
//       "Information Computer Technology",
//       "International Communication Technology",
//     ],
//     correctAnswer: 0,
//   },
// ];

// Replace your existing questions array with this one.
// It keeps the same structure: id, question, five options, and correctAnswer (zero-based index).
const questions: Question[] = [
  {
    id: 1,
    question: "What is the main function of the lungs?",
    options: ["Pump blood", "Help us breathe", "Digest food", "Filter waste", "Control movement"],
    correctAnswer: 1,
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Jupiter", "Mars", "Mercury", "Saturn"],
    correctAnswer: 2,
  },
  {
    id: 3,
    question: "What is 125 + 275?",
    options: ["300", "350", "375", "400", "425"],
    correctAnswer: 3,
  },
  {
    id: 4,
    question: "Which part of a computer is called its brain?",
    options: ["Monitor", "Keyboard", "CPU", "Mouse", "Printer"],
    correctAnswer: 2,
  },
  {
    id: 5,
    question: "What is the capital city of Nepal?",
    options: ["Pokhara", "Biratnagar", "Kathmandu", "Butwal", "Dhangadhi"],
    correctAnswer: 2,
  },
  {
    id: 6,
    question: "Which gas do plants absorb during photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen", "Helium"],
    correctAnswer: 2,
  },
  {
    id: 7,
    question: "How many sides does a hexagon have?",
    options: ["Five", "Six", "Seven", "Eight", "Nine"],
    correctAnswer: 1,
  },
  {
    id: 8,
    question: "Who is known as the founder of modern Nepal?",
    options: ["King Tribhuvan", "Prithvi Narayan Shah", "Jung Bahadur Rana", "Bhimsen Thapa", "Araniko"],
    correctAnswer: 1,
  },
  {
    id: 9,
    question: "Which device is used to type text into a computer?",
    options: ["Monitor", "Speaker", "Keyboard", "Printer", "Projector"],
    correctAnswer: 2,
  },
  {
    id: 10,
    question: "At what temperature does water freeze on the Celsius scale?",
    options: ["0°C", "10°C", "32°C", "50°C", "100°C"],
    correctAnswer: 0,
  },
  {
    id: 11,
    question: "Which is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean", "Southern Ocean"],
    correctAnswer: 3,
  },
  {
    id: 12,
    question: "What is 9 × 8?",
    options: ["64", "72", "81", "70", "98"],
    correctAnswer: 1,
  },
  {
    id: 13,
    question: "Which organ pumps blood around the human body?",
    options: ["Lungs", "Brain", "Heart", "Kidney", "Stomach"],
    correctAnswer: 2,
  },
  {
    id: 14,
    question: "Which file extension is commonly used for a TypeScript file?",
    options: [".js", ".html", ".css", ".ts", ".jpg"],
    correctAnswer: 3,
  },
  {
    id: 15,
    question: "Which continent is the Sahara Desert located in?",
    options: ["Asia", "Africa", "Europe", "Australia", "South America"],
    correctAnswer: 1,
  },
  {
    id: 16,
    question: "What is the value of 3²?",
    options: ["6", "8", "9", "12", "15"],
    correctAnswer: 2,
  },
  {
    id: 17,
    question: "Which is the national flower of Nepal?",
    options: ["Lotus", "Rose", "Sunflower", "Rhododendron", "Marigold"],
    correctAnswer: 3,
  },
  {
    id: 18,
    question: "Which force pulls objects towards Earth?",
    options: ["Friction", "Magnetism", "Gravity", "Electricity", "Pressure"],
    correctAnswer: 2,
  },
  {
    id: 19,
    question: "What does WWW stand for?",
    options: ["World Wide Web", "Wide World Web", "World Web Window", "Web World Wide", "World Wireless Web"],
    correctAnswer: 0,
  },
  {
    id: 20,
    question: "How many degrees are in a right angle?",
    options: ["45°", "60°", "90°", "120°", "180°"],
    correctAnswer: 2,
  },
  {
    id: 21,
    question: "Which is the smallest continent by land area?",
    options: ["Europe", "Antarctica", "Australia", "South America", "Africa"],
    correctAnswer: 2,
  },
  {
    id: 22,
    question: "Which blood cells help the body fight infections?",
    options: ["Red blood cells", "White blood cells", "Platelets", "Plasma cells only", "Nerve cells"],
    correctAnswer: 1,
  },
  {
    id: 23,
    question: "Who wrote the national anthem of Nepal, 'Sayaun Thunga Phool Ka'?",
    options: ["Laxmi Prasad Devkota", "Byakul Maila", "Madhav Prasad Ghimire", "Bhanubhakta Acharya", "Parijat"],
    correctAnswer: 1,
  },
  {
    id: 24,
    question: "What is the perimeter of a square with each side 5 cm?",
    options: ["10 cm", "15 cm", "20 cm", "25 cm", "30 cm"],
    correctAnswer: 2,
  },
  {
    id: 25,
    question: "Which of these is an input device?",
    options: ["Printer", "Monitor", "Speaker", "Mouse", "Projector"],
    correctAnswer: 3,
  },
  {
    id: 26,
    question: "Which layer of the Earth is the outermost solid layer?",
    options: ["Core", "Mantle", "Crust", "Inner core", "Outer core"],
    correctAnswer: 2,
  },
  {
    id: 27,
    question: "Which instrument measures temperature?",
    options: ["Barometer", "Thermometer", "Anemometer", "Rain gauge", "Compass"],
    correctAnswer: 1,
  },
  {
    id: 28,
    question: "What is the chemical symbol for water?",
    options: ["CO₂", "O₂", "H₂O", "NaCl", "H₂"],
    correctAnswer: 2,
  },
  {
    id: 29,
    question: "Which country is famous for the Great Wall?",
    options: ["India", "China", "Japan", "Thailand", "Egypt"],
    correctAnswer: 1,
  },
  {
    id: 30,
    question: "What is 15% of 200?",
    options: ["15", "20", "25", "30", "35"],
    correctAnswer: 3,
  },
  {
    id: 31,
    question: "Which shortcut is commonly used to copy selected text on Windows?",
    options: ["Ctrl + X", "Ctrl + C", "Ctrl + V", "Ctrl + Z", "Ctrl + P"],
    correctAnswer: 1,
  },
  {
    id: 32,
    question: "Which is the longest river in Nepal?",
    options: ["Koshi", "Karnali", "Bagmati", "Rapti", "Mechi"],
    correctAnswer: 1,
  },
  {
    id: 33,
    question: "Which vitamin can the human body make when skin is exposed to sunlight?",
    options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D", "Vitamin K"],
    correctAnswer: 3,
  },
  {
    id: 34,
    question: "Who was the first person to walk on the Moon?",
    options: ["Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin", "Michael Collins", "John Glenn"],
    correctAnswer: 1,
  },
  {
    id: 35,
    question: "What is the area of a rectangle 8 cm long and 4 cm wide?",
    options: ["12 cm²", "24 cm²", "32 cm²", "36 cm²", "40 cm²"],
    correctAnswer: 2,
  },
  {
    id: 36,
    question: "Which software is mainly used to create spreadsheets?",
    options: ["MS Word", "MS Excel", "MS Paint", "PowerPoint", "Notepad"],
    correctAnswer: 1,
  },
  {
    id: 37,
    question: "Which imaginary line divides Earth into the Northern and Southern Hemispheres?",
    options: ["Prime Meridian", "Tropic of Cancer", "Equator", "Arctic Circle", "International Date Line"],
    correctAnswer: 2,
  },
  {
    id: 38,
    question: "What is the boiling point of pure water at sea level?",
    options: ["0°C", "50°C", "75°C", "100°C", "150°C"],
    correctAnswer: 3,
  },
  {
    id: 39,
    question: "Which ancient civilization built the pyramids at Giza?",
    options: ["Romans", "Greeks", "Egyptians", "Mayans", "Persians"],
    correctAnswer: 2,
  },
  {
    id: 40,
    question: "What is the value of 1/2 + 1/4?",
    options: ["1/4", "1/2", "2/3", "3/4", "1"],
    correctAnswer: 3,
  },
  {
    id: 41,
    question: "Which part of a plant absorbs most water from the soil?",
    options: ["Flower", "Leaf", "Stem", "Root", "Fruit"],
    correctAnswer: 3,
  },
  {
    id: 42,
    question: "What does URL stand for?",
    options: ["Uniform Resource Locator", "Universal Reading Link", "United Resource Location", "Uniform Record List", "User Reference Link"],
    correctAnswer: 0,
  },
  {
    id: 43,
    question: "Which mountain is the highest in the world above sea level?",
    options: ["K2", "Kangchenjunga", "Mount Everest", "Lhotse", "Makalu"],
    correctAnswer: 2,
  },
  {
    id: 44,
    question: "Which date is observed as World Environment Day?",
    options: ["22 April", "5 June", "8 March", "1 May", "10 December"],
    correctAnswer: 1,
  },
  {
    id: 45,
    question: "What is the formula for the area of a triangle?",
    options: ["Base × height", "2 × (length + breadth)", "½ × base × height", "Side × side", "Length × breadth"],
    correctAnswer: 2,
  },
  {
    id: 46,
    question: "Which gas is most abundant in Earth's atmosphere?",
    options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen", "Argon"],
    correctAnswer: 2,
  },
  {
    id: 47,
    question: "Who invented the printing press in Europe?",
    options: ["Isaac Newton", "Johannes Gutenberg", "Galileo Galilei", "Alexander Graham Bell", "Thomas Edison"],
    correctAnswer: 1,
  },
  {
    id: 48,
    question: "Which computer memory loses its data when the power is turned off?",
    options: ["ROM", "Hard disk", "RAM", "DVD", "Flash drive"],
    correctAnswer: 2,
  },
  {
    id: 49,
    question: "What is the value of π (pi) approximately to two decimal places?",
    options: ["2.14", "3.14", "3.41", "4.13", "4.31"],
    correctAnswer: 1,
  },
  {
    id: 50,
    question: "Which is the largest planet in our solar system?",
    options: ["Earth", "Saturn", "Neptune", "Jupiter", "Uranus"],
    correctAnswer: 3,
  },
  {
    id: 51,
    question: "Which organ is mainly responsible for filtering waste from the blood to make urine?",
    options: ["Heart", "Kidney", "Liver", "Lungs", "Pancreas"],
    correctAnswer: 1,
  },
  {
    id: 52,
    question: "Which international organization was founded in 1945 to promote peace and cooperation?",
    options: ["WHO", "UN", "NATO", "WTO", "UNICEF"],
    correctAnswer: 1,
  },
  {
    id: 53,
    question: "Which is the correct formula for the speed of an object?",
    options: ["Time ÷ distance", "Distance × time", "Distance ÷ time", "Mass × acceleration", "Force ÷ area"],
    correctAnswer: 2,
  },
  {
    id: 54,
    question: "What is the main purpose of a computer operating system?",
    options: ["Design websites only", "Manage computer hardware and software", "Print books only", "Create electricity", "Repair hardware physically"],
    correctAnswer: 1,
  },
  {
    id: 55,
    question: "Which country hosted the 2024 Summer Olympic Games?",
    options: ["Japan", "France", "Brazil", "China", "Australia"],
    correctAnswer: 1,
  },
  {
    id: 56,
    question: "Which movement of the Earth causes day and night?",
    options: ["Revolution", "Rotation", "Orbit change", "Tilt only", "Precession"],
    correctAnswer: 1,
  },
  {
    id: 57,
    question: "What is the sum of the interior angles of a triangle?",
    options: ["90°", "180°", "270°", "360°", "540°"],
    correctAnswer: 1,
  },
  {
    id: 58,
    question: "Which metal is liquid at ordinary room temperature?",
    options: ["Iron", "Copper", "Aluminium", "Mercury", "Silver"],
    correctAnswer: 3,
  },
  {
    id: 59,
    question: "Who was the first woman to climb Mount Everest?",
    options: ["Pasang Lhamu Sherpa", "Junko Tabei", "Bachendri Pal", "Tenzing Norgay", "Edmund Hillary"],
    correctAnswer: 1,
  },
  {
    id: 60,
    question: "Which river is often called the longest river in the world in traditional geography references?",
    options: ["Amazon", "Nile", "Yangtze", "Mississippi", "Danube"],
    correctAnswer: 1,
  },
  {
    id: 61,
    question: "What is the full form of HTML?",
    options: ["HyperText Markup Language", "HighText Machine Language", "Hyper Transfer Main Link", "Home Tool Markup Language", "Hyperlink Text Management Language"],
    correctAnswer: 0,
  },
  {
    id: 62,
    question: "If x + 7 = 15, what is x?",
    options: ["6", "7", "8", "9", "22"],
    correctAnswer: 2,
  },
  {
    id: 63,
    question: "Which part of the human brain helps control balance and coordination?",
    options: ["Cerebrum", "Cerebellum", "Medulla", "Hypothalamus", "Spinal cord"],
    correctAnswer: 1,
  },
  {
    id: 64,
    question: "Which historical event began in France in 1789?",
    options: ["Industrial Revolution", "French Revolution", "Renaissance", "American Civil War", "Russian Revolution"],
    correctAnswer: 1,
  },
  {
    id: 65,
    question: "Which map feature explains the meaning of symbols?",
    options: ["Scale", "Compass rose", "Legend or key", "Grid", "Border"],
    correctAnswer: 2,
  },
  {
    id: 66,
    question: "What is the chemical symbol for sodium?",
    options: ["S", "So", "Na", "N", "Sd"],
    correctAnswer: 2,
  },
  {
    id: 67,
    question: "Which formula gives the circumference of a circle?",
    options: ["πr²", "2πr", "πd²", "r²", "2r²"],
    correctAnswer: 1,
  },
  {
    id: 68,
    question: "Which country is home to the city of Istanbul?",
    options: ["Greece", "Turkey", "Italy", "Iran", "Spain"],
    correctAnswer: 1,
  },
  {
    id: 69,
    question: "Which renewable energy source uses moving air to generate electricity?",
    options: ["Coal power", "Wind power", "Diesel power", "Natural gas", "Petrol"],
    correctAnswer: 1,
  },
  {
    id: 70,
    question: "Who is traditionally credited with writing the Ramayana in Sanskrit?",
    options: ["Ved Vyasa", "Valmiki", "Kalidasa", "Tulsidas", "Chanakya"],
    correctAnswer: 1,
  },
  {
    id: 71,
    question: "Which data unit is made up of 8 bits?",
    options: ["Nibble", "Byte", "Kilobyte", "Megabyte", "Word"],
    correctAnswer: 1,
  },
  {
    id: 72,
    question: "What is 7 × 12 − 14?",
    options: ["56", "60", "70", "74", "84"],
    correctAnswer: 2,
  },
  {
    id: 73,
    question: "Which planet is famous for its prominent ring system?",
    options: ["Mars", "Venus", "Saturn", "Mercury", "Earth"],
    correctAnswer: 2,
  },
  {
    id: 74,
    question: "Which is the largest hot desert in the world?",
    options: ["Gobi", "Sahara", "Kalahari", "Arabian", "Thar"],
    correctAnswer: 1,
  },
  {
    id: 75,
    question: "What is the process by which liquid water changes into water vapour?",
    options: ["Condensation", "Freezing", "Evaporation", "Melting", "Precipitation"],
    correctAnswer: 2,
  },
  {
    id: 76,
    question: "Which Nepali festival is widely known as the festival of lights?",
    options: ["Dashain", "Tihar", "Holi", "Teej", "Chhath"],
    correctAnswer: 1,
  },
  {
    id: 77,
    question: "What is the value of 5! (5 factorial)?",
    options: ["25", "60", "100", "120", "125"],
    correctAnswer: 3,
  },
  {
    id: 78,
    question: "Which device connects different networks and directs data between them?",
    options: ["Keyboard", "Router", "Scanner", "Monitor", "Plotter"],
    correctAnswer: 1,
  },
  {
    id: 79,
    question: "Which branch of government generally interprets laws?",
    options: ["Legislature", "Executive", "Judiciary", "Election commission", "Cabinet"],
    correctAnswer: 2,
  },
  {
    id: 80,
    question: "What is the SI unit of force?",
    options: ["Joule", "Watt", "Newton", "Pascal", "Volt"],
    correctAnswer: 2,
  },
  {
    id: 81,
    question: "Which scientist proposed the three laws of motion?",
    options: ["Albert Einstein", "Isaac Newton", "Marie Curie", "Charles Darwin", "Nikola Tesla"],
    correctAnswer: 1,
  },
  {
    id: 82,
    question: "Which ocean lies between Africa, Asia and Australia?",
    options: ["Atlantic Ocean", "Pacific Ocean", "Indian Ocean", "Arctic Ocean", "Southern Ocean"],
    correctAnswer: 2,
  },
  {
    id: 83,
    question: "What is the probability of getting a head when a fair coin is tossed once?",
    options: ["0", "1/4", "1/2", "3/4", "1"],
    correctAnswer: 2,
  },
  {
    id: 84,
    question: "Which layer of the atmosphere contains most of the weather we experience?",
    options: ["Stratosphere", "Mesosphere", "Thermosphere", "Troposphere", "Exosphere"],
    correctAnswer: 3,
  },
  {
    id: 85,
    question: "What does the 'https' at the beginning of a website address indicate?",
    options: ["The website is always free", "A secure connection is being used", "The site has no images", "The site works offline", "The page is a video"],
    correctAnswer: 1,
  },
  {
    id: 86,
    question: "Which ancient trade route connected China with regions in Europe and Asia?",
    options: ["Spice Route only", "Silk Road", "Royal Road", "Amber Road", "Appian Way"],
    correctAnswer: 1,
  },
  {
    id: 87,
    question: "What is the median of 3, 5, 7, 9 and 11?",
    options: ["5", "6", "7", "8", "9"],
    correctAnswer: 2,
  },
  {
    id: 88,
    question: "Which blood group is commonly called the universal red-cell donor type?",
    options: ["AB positive", "A positive", "B negative", "O negative", "AB negative"],
    correctAnswer: 3,
  },
  {
    id: 89,
    question: "Which country gifted the Statue of Liberty to the United States?",
    options: ["United Kingdom", "France", "Canada", "Germany", "Spain"],
    correctAnswer: 1,
  },
  {
    id: 90,
    question: "What is the chemical formula of common table salt?",
    options: ["H₂O", "CO₂", "NaCl", "CaCO₃", "HCl"],
    correctAnswer: 2,
  },
  {
    id: 91,
    question: "Which type of rock forms when magma or lava cools and solidifies?",
    options: ["Sedimentary", "Metamorphic", "Igneous", "Limestone", "Chalk"],
    correctAnswer: 2,
  },
  {
    id: 92,
    question: "What is the value of 2³ × 3?",
    options: ["12", "18", "24", "36", "48"],
    correctAnswer: 2,
  },
  {
    id: 93,
    question: "Which organization leads international public health work within the United Nations system?",
    options: ["UNESCO", "WHO", "ILO", "WMO", "FAO"],
    correctAnswer: 1,
  },
  {
    id: 94,
    question: "Which Nepali historical figure is associated with the unification of many small kingdoms into Nepal?",
    options: ["Bhanubhakta Acharya", "Prithvi Narayan Shah", "Amar Singh Thapa", "Araniko", "Motiram Bhatta"],
    correctAnswer: 1,
  },
  {
    id: 95,
    question: "Which instrument is used to measure atmospheric pressure?",
    options: ["Thermometer", "Barometer", "Hygrometer", "Seismograph", "Speedometer"],
    correctAnswer: 1,
  },
  {
    id: 96,
    question: "What is the slope of the line y = 3x + 2?",
    options: ["2", "3", "5", "-3", "-2"],
    correctAnswer: 1,
  },
  {
    id: 97,
    question: "Which computer language is mainly used to structure the content of web pages?",
    options: ["CSS", "HTML", "SQL", "Python", "C"],
    correctAnswer: 1,
  },
  {
    id: 98,
    question: "Which imaginary line passes through Greenwich, England, at 0° longitude?",
    options: ["Equator", "Prime Meridian", "International Date Line", "Tropic of Capricorn", "Tropic of Cancer"],
    correctAnswer: 1,
  },
  {
    id: 99,
    question: "Which process in the Sun releases energy by joining small atomic nuclei?",
    options: ["Combustion", "Nuclear fission", "Nuclear fusion", "Evaporation", "Radioactive cooling"],
    correctAnswer: 2,
  },
  {
    id: 100,
    question: "What is the square root of 196?",
    options: ["12", "13", "14", "15", "16"],
    correctAnswer: 2,
  },
  {
    id: 101,
    question: "Which agreement is widely associated with the end of apartheid and the transition to democratic elections in South Africa?",
    options: ["Treaty of Versailles", "1993 Interim Constitution", "Treaty of Paris", "Camp David Accords", "Kyoto Protocol"],
    correctAnswer: 1,
  },
  {
    id: 102,
    question: "Which scale is commonly used to describe the magnitude of earthquakes in basic school geography?",
    options: ["Beaufort scale", "Richter scale", "Celsius scale", "pH scale", "Decibel scale"],
    correctAnswer: 1,
  },
  {
    id: 103,
    question: "Which gas is released by green plants during photosynthesis?",
    options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Methane", "Hydrogen"],
    correctAnswer: 1,
  },
  {
    id: 104,
    question: "If a = 4 and b = 3, what is a² + b²?",
    options: ["12", "18", "25", "49", "7"],
    correctAnswer: 2,
  },
  {
    id: 105,
    question: "Which institution in Nepal is responsible for making federal laws?",
    options: ["Supreme Court", "Federal Parliament", "Election Commission", "National Planning Commission", "Office of the Auditor General"],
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
            <p className="text-lg text-gray-600">4 - Team Competition • 100 Questions • Turn-Based Gameplay</p>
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
