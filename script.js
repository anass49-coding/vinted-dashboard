const ctx = document.getElementById('profitChart').getContext('2d');
new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Bas Division', 'Pull Nike', 'Thermafit', 'Ensemble'],
        datasets: [{
            label: 'Bénéfice (€)',
            data: [18.20, 15.00, 10.00, 12.00],
            backgroundColor: '#2ecc71'
        }]
    }
});