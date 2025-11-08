import pandas as pd

# Load dataset (replace with your downloaded file path)
df = pd.read_csv("olympic_history.csv")

# Quick inspection
print(df.info())
print(df.head())

# Example cleaning steps:
#  - Drop rows with key missing values
df = df.dropna(subset=["Year", "Athlete", "Medal"])
#  - Convert Year to integer type
df["Year"] = df["Year"].astype(int)
#  - Fill missing numeric fields with 0 (example)
numeric_cols = ["Age", "Height", "Weight"]
for col in numeric_cols:
    if col in df.columns:
        df[col] = df[col].fillna(0)
        df[col] = df[col].astype(float)

# Save cleaned data
df.to_csv("olympic_history_cleaned.csv", index=False)
print("Cleaned data saved.")
