const products = [
  { name: 'Fresh Tomatoes', price: '₹40/kg', farmer: 'Ramesh Farm', tag: 'Organic', image: '🍅' },
  { name: 'Green Spinach', price: '₹25/bunch', farmer: 'Patil Greens', tag: 'Leafy', image: '🥬' },
  { name: 'Sweet Mangoes', price: '₹120/kg', farmer: 'Konkan Fruits', tag: 'Seasonal', image: '🥭' },
  { name: 'Farm Bananas', price: '₹50/dozen', farmer: 'Shinde Farm', tag: 'Fresh', image: '🍌' },
  { name: 'Red Apples', price: '₹180/kg', farmer: 'Hill Orchard', tag: 'Premium', image: '🍎' },
  { name: 'Carrots', price: '₹35/kg', farmer: 'Nature Crop', tag: 'Healthy', image: '🥕' }
];

const productsGrid = document.getElementById('productsGrid');

products.forEach(product => {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-top">
      <span class="tag">${product.tag}</span>
      <span class="emoji">${product.image}</span>
    </div>
    <h4>${product.name}</h4>
    <p>Seller: ${product.farmer}</p>
    <div class="product-bottom">
      <span class="price">${product.price}</span>
      <button class="buy-btn">Buy Now</button>
    </div>
  `;
  productsGrid.appendChild(card);
});

document.getElementById('farmerForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Farmer registration submitted successfully!');
  this.reset();
});
