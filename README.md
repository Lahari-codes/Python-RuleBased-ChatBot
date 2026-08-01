# 🤖 Python-Based Intelligent NLP Chatbot

A Python-based Intelligent Chatbot developed using **Natural Language Processing (NLP)** and **Flask**. The chatbot processes user queries, identifies user intent using NLP preprocessing and fuzzy matching, and provides relevant responses in real time. It supports technical questions, general conversations, and educational assistance through a structured knowledge base and rule-based response generation.

---

# 📌 Project Overview

This chatbot is designed to simulate human conversation by understanding user input and generating meaningful responses. It uses NLP techniques such as text preprocessing, stop-word removal, lemmatization, and fuzzy intent matching to recognize user queries.

The application provides an interactive web interface where users can communicate with the chatbot. All conversations are stored in a SQLite database for future reference.

---

# ✨ Features

- Interactive chatbot interface
- Natural Language Processing (NLP)
- Rule-based intent recognition
- Fuzzy string matching using RapidFuzz
- Technical knowledge base
- Real-time responses
- Dynamic Date and Time responses
- SQLite chat history storage
- Responsive and modern user interface
- Enter key support
- Typing animation
- Clear chat option

---

# 🛠 Technologies Used

## Backend
- Python
- Flask

## Frontend
- HTML5
- CSS3
- JavaScript

## Database
- SQLite

## Python Libraries
- Flask
- NLTK
- RapidFuzz
- SQLite3
- JSON
- Regular Expressions (re)
- Random
- Datetime

---

# 📂 Project Structure

```
Python-ChatBot/
│
├── app.py
├── chatbot.py
├── preprocess.py
├── database.py
├── intents.json
├── requirements.txt
├── README.md
├── chat_history.db
│
├── static/
│   ├── style.css
│   └── script.js
│
└── templates/
    └── index.html
```

---

# ⚙️ Working Principle

The chatbot follows the steps below:

1. User enters a message.
2. Flask receives the request.
3. Text is preprocessed using NLP.
4. Stop words are removed.
5. Words are lemmatized.
6. User intent is identified using RapidFuzz similarity matching.
7. Best matching response is selected.
8. Dynamic responses are generated for date and time queries.
9. Conversation is stored in SQLite.
10. Response is displayed on the webpage.

---

# 🧠 NLP Techniques Used

- Lowercase Conversion
- Tokenization
- Stop-word Removal
- Lemmatization
- Regular Expression Cleaning
- Intent Matching
- Fuzzy String Matching

---

# 📚 Supported Topics

The chatbot can answer questions related to:

- Python
- Java
- C
- C++
- HTML
- CSS
- JavaScript
- SQL
- DBMS
- SQLite
- MySQL
- Flask
- Django
- Artificial Intelligence
- Machine Learning
- Deep Learning
- Natural Language Processing
- Large Language Models (LLMs)
- Retrieval-Augmented Generation (RAG)
- Data Science
- TensorFlow
- PyTorch
- NumPy
- Pandas
- Matplotlib
- Cloud Computing
- Amazon Web Services (AWS)
- Microsoft Azure
- Google Cloud Platform
- EC2
- S3
- Lambda
- IAM
- DynamoDB
- RDS
- CloudWatch
- Docker
- Kubernetes
- Git
- GitHub
- Linux
- Networking
- Cybersecurity
- Operating Systems
- Data Structures
- Algorithms
- OOP Concepts

---

# 💾 Database

The chatbot stores conversations in a SQLite database.

### Table: Chats

| Column | Description |
|----------|-------------|
| id | Chat ID |
| user_message | User Input |
| bot_response | Chatbot Response |
| timestamp | Date and Time |

---

# 🚀 Installation

Clone the repository

```bash
git clone https://github.com/yourusername/Python-ChatBot.git
```

Go to project folder

```bash
cd Python-ChatBot
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run the application

```bash
python app.py
```

Open your browser

```
http://127.0.0.1:5000
```

---

# 📖 Sample Questions

- What is Python?
- Explain Machine Learning.
- What is NLP?
- What is AWS?
- Explain EC2.
- What is Cloud Computing?
- What is Git?
- Explain Docker.
- What is Kubernetes?
- Tell me today's date.
- What is the current time?
- What is SQL?
- Explain Artificial Intelligence.

---

# 🔮 Future Enhancements

- Voice Input
- Speech-to-Text
- Text-to-Speech
- User Authentication
- Chat History Dashboard
- Multi-language Support
- PDF Document Question Answering
- RAG-based Knowledge Retrieval
- AI Model Integration
- Sentiment Analysis
- Feedback System

---

# 🎯 Applications

- Student Learning Assistant
- Educational Chatbot
- Technical Support Bot
- Customer Support
- FAQ Automation
- Information Retrieval
- Beginner Programming Assistant



---

# 📄 License

This project is developed for educational and academic purposes.
