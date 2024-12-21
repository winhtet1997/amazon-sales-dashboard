import os
import pandas as pd
from flask import Flask, jsonify, render_template, request

app = Flask(__name__)

# csv file path
csv_path = 'data/amazonsale.csv'

# file exists check
if not os.path.isfile(csv_path):
    raise FileNotFoundError("The csv file  is missing.")

# read csv data
df = pd.read_csv(csv_path)

# preprocessing data
df['discounted_price'] = df['discounted_price'].replace({'₹': '', ',': ''}, regex=True).astype(float)
df['actual_price'] = df['actual_price'].replace({'₹': '', ',': ''}, regex=True).astype(float)
df['discount_percentage'] = df['discount_percentage'].replace({'%': ''}, regex=True).astype(float)
df['rating_count'] = df['rating_count'].replace({',': ''}, regex=True).fillna(0).astype(int)

# remove characters from rating column and convert to float
df['rating'] = df['rating'].replace(r'[^0-9.]', '', regex=True)
df['rating'] = pd.to_numeric(df['rating'], errors='coerce')

@app.route('/')
def index():
    # get unique categories
    categories = df['category'].unique()
    return render_template('index.html', categories=categories)

@app.route('/filter', methods=['POST'])
def filter_data():
    category = request.form.get('category', 'all')
    min_price = float(request.form.get('min_price', 0))
    max_price = float(request.form.get('max_price', 1000000))
    rating_range = request.form.get('rating_range', '0-3.5')
    
    # set rating based on selected range
    if rating_range == '0-3.5':
        min_rating, max_rating = 0, 3.5
    elif rating_range == '3.6-4.5':
        min_rating, max_rating = 3.6, 4.5
    elif rating_range == '4.6-5':
        min_rating, max_rating = 4.6, 5
    else:
        min_rating, max_rating = 0, 5  # default to all ratings
    
    # apply filters
    if category == 'all':
        filtered_df = df[(df['discounted_price'] >= min_price) & 
                         (df['discounted_price'] <= max_price) & 
                         (df['rating'] >= min_rating) & 
                         (df['rating'] <= max_rating)]
    else:
        filtered_df = df[(df['category'] == category) & 
                         (df['discounted_price'] >= min_price) & 
                         (df['discounted_price'] <= max_price) & 
                         (df['rating'] >= min_rating) & 
                         (df['rating'] <= max_rating)]
    
    # return filtered data
    return jsonify(filtered_data=filtered_df.to_dict(orient='records'))

if __name__ == '__main__':
    app.run(debug=True)
