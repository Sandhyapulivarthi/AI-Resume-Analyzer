import re

def clean_text(text):

    text = text.lower()

    text = re.sub(r'[^a-zA-Z0-9\s]', '', text)

    return text


def calculate_ats_score(resume_text, jd_keywords):

    resume_text = clean_text(resume_text)

    resume_words = set(resume_text.split())

    jd_words = set(jd_keywords)

    matched_words = list(resume_words.intersection(jd_words))

    missing_words = list(jd_words - resume_words)

    score = 0

    if len(jd_words) > 0:
        score = (len(matched_words) / len(jd_words)) * 100

    return matched_words, missing_words, round(score, 2)