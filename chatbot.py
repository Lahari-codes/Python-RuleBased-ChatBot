import json
import random
from datetime import datetime

from rapidfuzz import fuzz

from preprocess import preprocess

with open("intents.json", "r") as file:
    data = json.load(file)


def get_response(user_input):

    original = user_input.lower()
    processed = preprocess(user_input)

    # Dynamic Time
    if "time" in original:
        return f"The current time is {datetime.now().strftime('%I:%M %p')}"

    # Dynamic Date
    if "date" in original or "today" in original:
        return f"Today's date is {datetime.now().strftime('%d %B %Y')}"

    best_score = 0
    best_intent = None

    for intent in data["intents"]:
        for pattern in intent["patterns"]:
            score = fuzz.ratio(processed, preprocess(pattern))

            if score > best_score:
                best_score = score
                best_intent = intent

    if best_score >= 60:
        return random.choice(best_intent["responses"])

    return "Sorry, I don't understand that. Try asking about Python, AI, AWS, Flask, HTML, CSS, or JavaScript."