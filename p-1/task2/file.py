import csv

# Read player stats from CSV
players = []

with open("players.csv", "r") as file:
    reader = csv.DictReader(file)
    for row in reader:
        players.append(row)

# Display data
for player in players:
    print(player)
