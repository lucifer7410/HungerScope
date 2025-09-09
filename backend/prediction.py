import random

# List of sample hunger scores (0 = low hunger, 100 = extreme hunger)
def predict_hunger(city: str) -> int:
    """
    Dummy hunger prediction function.
    Returns a random hunger score between 10 and 100 for a given city.
    """
    # For now, just return a random score
    hunger_score = random.randint(10, 100)
    return hunger_score
