// Get orders from storage
function getOrders() {
    return JSON.parse(localStorage.getItem('orders')) || [];
}

// Generate report for selected month
function generateReport() {
    const monthInput = document.getElementById('reportMonth').value;
    if (!monthInput) {
        alert('Please select a month');
        return;
    }
    
    const [year, month] = monthInput.split('-');
    const orders = getOrders();
    
    // Filter orders for selected month
    const filteredOrders = orders.filter(order => {
        const orderDate = new Date(order.date);
        return orderDate.getFullYear() == year && (orderDate.getMonth() + 1) == month;
    });
    
    if (filteredOrders.length === 0) {
        document.getElementById('statsGrid').style.display = 'none';
        document.getElementById('ordersTable').style.display = 'none';
        document.getElementById('noData').style.display = 'block';
        return;
    }
    
    document.getElementById('noData').style.display = 'none';
    document.getElementById('statsGrid').style.display = 'grid';
    document.getElementById('ordersTable').style.display = 'block';
    
    // Calculate statistics
    const totalOrders = filteredOrders.length;
    const totalRevenue = filteredOrders.reduce((sum, order) => sum + order.total, 0);
    const averageOrder = totalRevenue / totalOrders;
    
    // Update statistics
    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('totalRevenue').textContent = `₹${totalRevenue.toFixed(2)}`;
    document.getElementById('averageOrder').textContent = `₹${averageOrder.toFixed(2)}`;
    
    // Render orders table
    const tbody = document.getElementById('ordersTableBody');
    tbody.innerHTML = filteredOrders.map(order => {
        const orderDate = new Date(order.date);
        const itemsList = order.items.map(item => 
            `${item.name} (${item.quantity}x)`
        ).join(', ');
        
        return `
            <tr>
                <td>${orderDate.toLocaleString()}</td>
                <td style="text-transform: capitalize;">${itemsList}</td>
                <td>₹${order.subtotal.toFixed(2)}</td>
                <td>₹${order.tax.toFixed(2)}</td>
                <td style="font-weight: 700; color: #667eea;">₹${order.total.toFixed(2)}</td>
            </tr>
        `;
    }).join('');
}

// Set current month as default
document.addEventListener('DOMContentLoaded', function() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    document.getElementById('reportMonth').value = `${year}-${month}`;
    generateReport();
    
    // Make generateReport available globally
    window.generateReport = generateReport;
});

