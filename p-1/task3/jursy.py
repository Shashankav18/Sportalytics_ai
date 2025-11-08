import numpy as np

# Create an array of player jersey numbers
jersey_numbers = np.array([7, 10, 18, 23, 45, 11, 9, 5, 21, 30])

# Calculate statistics
mean = np.mean(jersey_numbers)
median = np.median(jersey_numbers)
std_dev = np.std(jersey_numbers)

# Display results
print("Jersey Numbers:", jersey_numbers)
print(f"Mean: {mean}")
print(f"Median: {median}")
print(f"Standard Deviation: {std_dev:.2f}")
