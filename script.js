document.addEventListener('DOMContentLoaded', () => {
    // Check if the current page is the dashboard and initialize the chart
    if (document.getElementById('wasteChart')) {
        const ctx = document.getElementById('wasteChart').getContext('2d');
        const wasteChart = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: ['Organic', 'Recyclable', 'Hazardous'],
                datasets: [{
                    label: 'Waste Segregation',
                    data: [55, 35, 10], // Sample data (Organic, Recyclable, Hazardous)
                    backgroundColor: [
                        'rgba(76, 175, 80, 0.8)',  // Green for Organic
                        'rgba(33, 150, 243, 0.8)', // Blue for Recyclable
                        'rgba(255, 193, 7, 0.8)'   // Yellow for Hazardous
                    ],
                    borderColor: [
                        'rgba(76, 175, 80, 1)',
                        'rgba(33, 150, 243, 1)',
                        'rgba(255, 193, 7, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: '#e0e0e0'
                        }
                    },
                    title: {
                        display: true,
                        text: 'Current Waste Segregation Ratio',
                        color: '#e0e0e0'
                    }
                }
            }
        });
    }

    // Check if the current page is the rewards page and add event listener
    const redeemButton = document.getElementById('redeemButton');
    if (redeemButton) {
        redeemButton.addEventListener('click', () => {
            alert('Congratulations! Your 50 Green Points have been redeemed!');
        });
    }
});