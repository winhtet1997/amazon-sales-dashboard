document.addEventListener('DOMContentLoaded', function () {
    // add event listeners to filters to update the chart on change
    document.getElementById('category').addEventListener('change', updateChartData);
    document.getElementById('price_range').addEventListener('input', updateChartData);
    document.getElementById('rating_range').addEventListener('input', updateChartData);

    // initial load
    updateChartData();

    // fetch and update chart with filtered data
    function updateChartData() {
        // get filtered values
        const selectedCategory = document.getElementById('category').value;
        const priceRange = document.getElementById('price_range').value.split('-');
        const minPrice = priceRange[0] === '>' ? 10000 : (isNaN(parseInt(priceRange[0])) ? 0 : parseInt(priceRange[0])); // I use chatgpt for this line
        const maxPrice = priceRange[0] === '>' ? Infinity : (isNaN(parseInt(priceRange[1])) ? 1000000 : parseInt(priceRange[1])); // I use chatgpt for this line
    
        const ratingRange = document.getElementById('rating_range').value;
    
        // prepare data to pass to Flask
        const formData = new FormData();
        formData.append('category', selectedCategory);
        formData.append('min_price', minPrice);
        formData.append('max_price', maxPrice);
        formData.append('rating_range', ratingRange);
    
        // send filtered data to backend and update the chart
        fetch('/filter', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(responseData => {
            const productNames = responseData.filtered_data.map(product => product.product_name);
            const productPrices = responseData.filtered_data.map(product => product.discounted_price);
            const productRatings = responseData.filtered_data.map(product => product.rating);

            // colors based on rating
            let colors = [];
            productRatings.forEach((rating, index) => {
                if (rating >= 4.5) colors[index] = 'green';    // High ratings -> Green
                else if (rating >= 3.5) colors[index] = 'yellow';  // Mid ratings -> Yellow
                else if (rating < 3.5) colors[index] = 'red';    // Low ratings -> Red
            });
    
            // create a bar chart by using Plotly with filtered data
            const chartData = {
                x: productNames.map(name => name.length > 10 ? name.slice(0, 10) + '...' : name),
                y: productPrices,
                type: 'bar',
                text: productNames,
                hoverinfo: 'text',
                marker: {
                    color: colors,
                },
            };
    
            const chartLayout = {
                title: 'Sales Price by Product',
                xaxis: {
                    title: 'Product Name',
                    tickangle: -45, // Tilt x-axis labels for easy to read
                },
                yaxis: {
                    title: 'Price',
                    range: [minPrice, maxPrice],
                },
                margin: {
                    b: 100,
                },
            };
    
            Plotly.newPlot('chart', [chartData], chartLayout);

            // update summary
            const summary = responseData.summary;
            document.getElementById('summary').innerHTML = `
                <p>Total Items: ${summary.total_items}</p>
                <p>Average Price: ₹${summary.average_price.toFixed(2)}</p>
                <p>Average Rating: ${summary.average_rating.toFixed(2)}</p>
                <p>Most Popular Category: ${summary.most_popular_category}</p>
                <p>Price Range: ₹${summary.price_range[0].toFixed(2)} - ₹${summary.price_range[1].toFixed(2)}</p>
            `;
        })
        .catch(error => console.error('Error fetching data:', error));
    }
});
