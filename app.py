import os
import pandas as pd
from flask import Flask, render_template

app = Flask(__name__)

# csv file path
csv_path = 'data/amazonsale.csv'

# file exists check
if not os.path.isfile(csv_path):
    raise FileNotFoundError("The csv file  is missing.")

# read csv data
df = pd.read_csv(csv_path)

@app.route('/')
def index():
    # get unique categories
    categories = df['category'].unique()
    return render_template('index.html', categories=categories)

if __name__ == '__main__':
    app.run(debug=True)
