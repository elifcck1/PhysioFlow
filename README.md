# PhysioFlow - Patient Tracking & Exercise Management Platform

PhysioFlow is a dual-sided (Therapist and Patient) **HealthTech** web application designed to digitalize communication between physiotherapists and physical therapy patients, tracking the efficiency and adherence of out-of-clinic rehabilitation processes.

## 🎯 Project Goal
To increase patient adherence to home exercises, guide patients through exercise forms using voice-assistant technology, and enable physiotherapists to monitor patients' progress remotely.

## 🖥️ User Interface & Features

### 👨‍⚕️ Therapist Dashboard
* **Patient Management:** Easily search, filter, and add new patients to the clinical portal.
* **SOAP Clinical Notes:** Record session notes using the clinical standard Subjective, Objective, Assessment, and Plan (SOAP) framework.
* **Progress Graphs:** Native SVG charts that dynamically visualize pain and difficulty metrics submitted by patients without external library bloat.
* **Accessibility Printout:** A one-click, high-contrast, large-font printable exercise chart (`window.print()`) for elderly or visually impaired patients.

### 📱 Patient Portal (Mobile Simulator)
* **PIN Access:** A simple, elderly-friendly 4-digit PIN login screen.
* **Voice-Assistant Guidance (Web Speech API):** A Turkish-speaking voice assistant that counts down exercise times, provides warnings, and encourages patients.
* **Circular Timer:** A clean SVG circular progress timer providing real-time feedback during exercises.
* **Pain & Difficulty Survey:** A quick slider questionnaire completed after each exercise to send immediate feedback to the therapist.

## 🛠️ Tech Stack
* **Frontend:** React, Vite, CSS3
* **API:** Web Speech API (Speech Synthesis)

## 🚀 Quick Start
```bash
npm install
npm run dev
```
Open `http://localhost:5173/` in your browser.
