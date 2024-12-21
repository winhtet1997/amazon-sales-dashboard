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
        const minPrice = priceRange[0] === '>' ? 50000 : parseInt(priceRange[0]);
        const maxPrice = priceRange[0] === '>' ? Infinity : parseInt(priceRange[1]);

        const ratingRange = document.getElementById('rating_range').value.split('-');
        const minRating = parseFloat(ratingRange[0]);
        const maxRating = parseFloat(ratingRange[1]);

        // prepare data to pass to Flask
        const formData = new FormData();
        formData.append('category', selectedCategory);
        formData.append('min_price', minPrice);
        formData.append('max_price', maxPrice);
        formData.append('min_rating', minRating);
        formData.append('max_rating', maxRating);

        // send filtered data to backend and update the chart
        fetch('/filter', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(responseData => {
            const productNames = responseData.filtered_data.map(product => product.product_name);
            const productPrices = responseData.filtered_data.map(product => product.discounted_price);

            // create a bar chart by using Plotly with filtered data
            const chartData = {
                x: productNames,
                y: productPrices,
                type: 'bar'
            };

            const chartLayout = {
                title: 'Sales Price by Product',
                xaxis: { title: 'Product Name' },
                yaxis: { title: 'Price' }
            };

            Plotly.newPlot('chart', [chartData], chartLayout);
        })
        .catch(error => console.error('Error fetching data:', error));
    }
});
