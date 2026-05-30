import spacy

nlp = spacy.load("en_core_web_sm")

SKILLS = [

    "python",
    "java",
    "c",
    "cpp",
    "flask",
    "django",
    "fastapi",
    "mysql",
    "mongodb",
    "sql",
    "git",
    "github",
    "rest",
    "apis",
    "debugging",
    "testing",
    "aws",
    "docker",
    "react",
    "nodejs",
    "machine",
    "learning",
    "oop",
    "object",
    "oriented",
    "programming"
]

def extract_keywords(jd_text):

    doc = nlp(jd_text.lower())

    keywords = []

    for token in doc:

        word = token.text.strip()

        if word in SKILLS:

            keywords.append(word)

    return " ".join(set(keywords))