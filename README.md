# Amazon Product Analytics Dashboard

This project is a web-based dashboard designed for analyzing Amazon product data. It allows users to filter and visualize product information, providing insights into product prices, ratings, and categories. The dashboard is built using Flask for the backend and Plotly for interactive data visualizations on the frontend.

## Features

- **Product Filtering:** Users can filter products by category, price range, and rating.
- **Interactive Data Visualizations:** A bar chart displays the product sales price, with color-coded ratings.
- **Summary Metrics:** Displays summary information about the filtered products:
  - Total number of products.
  - Average price and rating.
  - Most popular category.
  - Price range of filtered products.
- **Responsive UI:** The dashboard is responsive and works seamlessly on both desktop and mobile devices.

## Setup Instructions

### 1. Clone the Repository

Clone the project repository to your local machine:

```
git clone git@gitlab.com:amazon-sales-dashboard/amazon-sales-dashboard.git
cd amazon-product-analytics-dashboard
```

### 2. Create and Activate a Virtual Environment
It's recommended to use a virtual environment to manage project dependencies.
#### Create a Virtual Environment
```
python3 -m venv venv
```
#### Activate the Virtual Environment (on windows)
```
venv\Scripts\activate
```

### 3. Install the Required Dependencies
After activating the virtual environment, install the necessary Python libraries by running:
```
pip install -r requirements.txt
```

### 4. Run the Flask App
Start the Flask server by running:
```
python app.py
```

## How the Project Works

### Backend (Flask)
The backend is built using Flask. It handles filtering product data based on user input (category, price, and rating) and calculates summary metrics like average price and most popular category. The filtered data and metrics are then sent to the frontend for display.

### Frontend (JavaScript & Plotly)
The frontend uses Plotly to display an interactive bar chart of the filtered products. The chart visualizes product prices with different colors representing their ratings. The frontend dynamically updates as users apply filters to the product list.


---

### Acknowledgments

This `README.md` file was created with the help of ChatGPT. As this is my first time writing a `README.md`, ChatGPT assisted in structuring and drafting the content for a clear and professional presentation.
