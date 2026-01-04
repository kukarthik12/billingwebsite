// Get menu items from storage
function getMenuItems() {
    return JSON.parse(localStorage.getItem('menuItems')) || [];
}

// Save menu items to storage
function saveMenuItems(items) {
    localStorage.setItem('menuItems', JSON.stringify(items));
}

// Render menu items table
function renderMenuTable() {
    const tbody = document.getElementById('menuTableBody');
    const menuItems = getMenuItems();
    
    if (menuItems.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; padding: 40px;">No menu items. Add your first item above!</td></tr>';
        return;
    }
    
    tbody.innerHTML = menuItems.map(item => `
        <tr>
            <td>
                <img src="${item.image}" alt="${item.name}" 
                     style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;"
                     onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'80\' height=\'80\'%3E%3Crect fill=\'%23f0f0f0\' width=\'80\' height=\'80\'/%3E%3Ctext fill=\'%23999\' font-family=\'Arial\' font-size=\'12\' x=\'50%25\' y=\'50%25\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3E${item.name}%3C/text%3E%3C/svg%3E'">
            </td>
            <td style="text-transform: capitalize; font-weight: 600;">${item.name}</td>
            <td>₹${item.price.toFixed(2)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-primary btn-sm" onclick="editItem(${item.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteItem(${item.id})">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Add new item
function addItem() {
    const name = document.getElementById('itemName').value.trim();
    const price = parseFloat(document.getElementById('itemPrice').value);
    const image = document.getElementById('itemImage').value.trim() || `images/${name.toLowerCase()}.jpg`;
    
    const menuItems = getMenuItems();
    const newId = menuItems.length > 0 ? Math.max(...menuItems.map(i => i.id)) + 1 : 1;
    
    menuItems.push({
        id: newId,
        name: name.toLowerCase(),
        price: price,
        image: image
    });
    
    saveMenuItems(menuItems);
    renderMenuTable();
    document.getElementById('menuForm').reset();
}

// Edit item
function editItem(id) {
    const menuItems = getMenuItems();
    const item = menuItems.find(i => i.id === id);
    
    if (!item) return;
    
    document.getElementById('itemId').value = item.id;
    document.getElementById('itemName').value = item.name;
    document.getElementById('itemPrice').value = item.price;
    document.getElementById('itemImage').value = item.image;
    document.getElementById('formTitle').textContent = 'Edit Menu Item';
    document.getElementById('cancelEdit').style.display = 'inline-block';
    
    document.getElementById('menuForm').scrollIntoView({ behavior: 'smooth' });
}

// Update item
function updateItem() {
    const id = parseInt(document.getElementById('itemId').value);
    const name = document.getElementById('itemName').value.trim();
    const price = parseFloat(document.getElementById('itemPrice').value);
    const image = document.getElementById('itemImage').value.trim() || `images/${name.toLowerCase()}.jpg`;
    
    const menuItems = getMenuItems();
    const index = menuItems.findIndex(i => i.id === id);
    
    if (index !== -1) {
        menuItems[index] = {
            id: id,
            name: name.toLowerCase(),
            price: price,
            image: image
        };
        saveMenuItems(menuItems);
        renderMenuTable();
        cancelEdit();
    }
}

// Delete item
function deleteItem(id) {
    if (!confirm('Are you sure you want to delete this menu item?')) {
        return;
    }
    
    const menuItems = getMenuItems();
    const filtered = menuItems.filter(i => i.id !== id);
    saveMenuItems(filtered);
    renderMenuTable();
}

// Cancel edit
function cancelEdit() {
    document.getElementById('menuForm').reset();
    document.getElementById('itemId').value = '';
    document.getElementById('formTitle').textContent = 'Add New Menu Item';
    document.getElementById('cancelEdit').style.display = 'none';
}

// Form submission
document.addEventListener('DOMContentLoaded', function() {
    renderMenuTable();
    
    document.getElementById('menuForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const itemId = document.getElementById('itemId').value;
        if (itemId) {
            updateItem();
        } else {
            addItem();
        }
    });
    
    document.getElementById('cancelEdit').addEventListener('click', cancelEdit);
    
    // Make functions available globally
    window.editItem = editItem;
    window.deleteItem = deleteItem;
});

