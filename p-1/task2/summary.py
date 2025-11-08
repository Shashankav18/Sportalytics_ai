import csv

total_goals = 0

# Step 1: Read the CSV file
with open("players.csv", "r") as file:
    reader = csv.DictReader(file)
    for row in reader:
        total_goals += int(row["goals"])

# Step 2: Write the summary to a new text file
with open("summary.txt", "w") as output:
    output.write(f"Total Goals Scored by All Players: {total_goals}\n")

print("✅ Summary saved to summary.txt")
q