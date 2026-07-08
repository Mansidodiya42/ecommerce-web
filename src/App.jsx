import React, { useState, useEffect } from 'react';
import './App.css';

// Sample product data
const PRODUCTS = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 99.99,
    category: "Electronics",
    image: "https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aGVhZHBob25lc3xlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000",
    description: "Premium wireless headphones with noise cancellation",
    rating: 4.5,
    stock: 25,
    featured: true
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 199.99,
    category: "Electronics",
    image: "https://media.istockphoto.com/id/939659044/photo/fasion-watch.jpg?s=612x612&w=0&k=20&c=2LUnlsW5rBD52cNcVY7h0K7YpA88QAKVIpAvyB8z2u0=",
    description: "Advanced fitness tracking and notifications",
    rating: 4.3,
    stock: 15,
    featured: true
  },
  {
    id: 3,
    name: "Cotton T-Shirt",
    price: 24.99,
    category: "Clothing",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSfBTbo4ctpEkvHKZKDlnAvCtJ2oX4c8VXGd5PuyK-onr-J17o2b9rfFpiWQtozIsxdmAUrKIvN8KDGArYpdSbhG9h78SUakCiPvr8cFiTJlGygyV729TR145A",
    description: "100% organic cotton, comfortable fit",
    rating: 4.7,
    stock: 50,
    featured: false
  },
  {
    id: 4,
    name: "Running Shoes",
    price: 89.99,
    category: "Sports",
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ7AiNsOYjXcOlHly7v7IVm9fkW86ttaAPLrBNkmVIgeOlobxpS2WWpLilhupMhwo8CGp9ht-RcccNwpVremHCqVFsEzhRCwm_eAKyysgs",
    description: "Lightweight running shoes with excellent grip",
    rating: 4.4,
    stock: 30,
    featured: true
  },
  {
    id: 5,
    name: "Coffee Maker",
    price: 149.99,
    category: "Home",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTQPq_LyAjiKvSRStt_wgOmHriZqRPNc84ndyVS9Zz0ggZzEo7Y3phc-HiHEnCzFCU4TMFyxzoHFRVUjVIuSsGiUuWg1ynbYkBexACZS1Y",
    description: "Programmable coffee maker with thermal carafe",
    rating: 4.6,
    stock: 12,
    featured: false
  },
  {
    id: 6,
    name: "Backpack",
    price: 59.99,
    category: "Accessories",
    image: "https://img.freepik.com/premium-psd/backpack-isolated-transparent-background_943194-9822.jpg?semt=ais_hybrid&w=740&q=80",
    description: "Durable laptop backpack with multiple compartments",
    rating: 4.2,
    stock: 40,
    featured: false
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    price: 79.99,
    category: "Electronics",
    image: "https://m.media-amazon.com/images/I/718mnMXpj5L.jpg",
    description: "Portable speaker with 360-degree sound",
    rating: 4.5,
    stock: 20,
    featured: true
  },
  {
    id: 8,
    name: "Yoga Mat",
    price: 34.99,
    category: "Sports",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrFIWRTKj9ZvZ6UzdYIqnt3tF9JtYOxPSwug&s",
    description: "Non-slip yoga mat with carrying strap",
    rating: 4.8,
    stock: 35,
    featured: false
  }
];

// Header Component
const Header = ({ cartItems, toggleCart, searchTerm, setSearchTerm }) => {
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h1>🛒 ShopEasy</h1>
          </div>
          
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <button className="search-btn">🔍</button>
          </div>
          
          <div className="header-actions">
            <button className="cart-btn" onClick={toggleCart}>
              🛒 Cart ({cartItemCount})
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

// Product Card Component
const ProductCard = ({ product, addToCart }) => {
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(product);
    setTimeout(() => setIsAdding(false), 500);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star">⭐</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="star">⭐</span>);
    }
    return stars;
  };

  return (
    <div className="product-card">
      {product.featured && <div className="featured-badge">Featured</div>}
      <div className="product-image">
        <img src={product.image || "/placeholder.svg"} alt={product.name} />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-rating">
          {renderStars(product.rating)}
          <span className="rating-text">({product.rating})</span>
        </div>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <div className="product-price">${product.price}</div>
          <div className="product-stock">Stock: {product.stock}</div>
        </div>
        <button 
          className={`add-to-cart-btn ${isAdding ? 'adding' : ''}`}
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          {isAdding ? 'Added!' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

// Product Filter Component
const ProductFilter = ({ categories, selectedCategory, setSelectedCategory, sortBy, setSortBy }) => {
  return (
    <div className="product-filter">
      <div className="filter-section">
        <label>Category:</label>
        <select 
          value={selectedCategory} 
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>
      
      <div className="filter-section">
        <label>Sort by:</label>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="name">Name</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Rating</option>
          <option value="featured">Featured First</option>
        </select>
      </div>
    </div>
  );
};

// Shopping Cart Component
const ShoppingCart = ({ isOpen, toggleCart, cartItems, updateQuantity, removeFromCart, clearCart }) => {
  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08; // 8% tax
  const shipping = subtotal > 50 ? 0 : 9.99; // Free shipping over $50
  const total = subtotal + tax + shipping;

  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onClick={toggleCart}>
      <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button className="close-cart" onClick={toggleCart}>✕</button>
        </div>
        
        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty</p>
              <button className="continue-shopping" onClick={toggleCart}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map(item => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image || "/placeholder.svg"} alt={item.name} className="cart-item-image" />
                    <div className="cart-item-details">
                      <h4>{item.name}</h4>
                      <p className="cart-item-price">${item.price}</p>
                      <div className="quantity-controls">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                          +
                        </button>
                      </div>
                    </div>
                    <div className="cart-item-total">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                    <button 
                      className="remove-item"
                      onClick={() => removeFromCart(item.id)}
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="cart-summary">
                <div className="summary-line">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-line">
                  <span>Tax:</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="summary-line">
                  <span>Shipping:</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="summary-line total">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                
                <div className="cart-actions">
                  <button className="clear-cart" onClick={clearCart}>
                    Clear Cart
                  </button>
                  <button className="checkout-btn">
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// Hero Section Component
const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2>Welcome to ShopEasy</h2>
        <p>Discover amazing products at unbeatable prices</p>
        <div className="hero-features">
          <div className="feature">
            <span className="feature-icon">🚚</span>
            <span>Free Shipping Over $50</span>
          </div>
          <div className="feature">
            <span className="feature-icon">↩️</span>
            <span>30-Day Returns</span>
          </div>
          <div className="feature">
            <span className="feature-icon">🔒</span>
            <span>Secure Checkout</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main App Component
const App = () => {
  const [products] = useState(PRODUCTS);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  // Get unique categories
  const categories = [...new Set(products.map(product => product.category))];

  // Filter and sort products
  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === '' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'featured':
          return b.featured - a.featured;
        default:
          return 0;
      }
    });

  // Load cart from localStorage on component mount
  useEffect(() => {
    const savedCart = localStorage.getItem('shoppingCart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem('shoppingCart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      setCartItems([]);
    }
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  return (
    <div className="App">
      <Header 
        cartItems={cartItems}
        toggleCart={toggleCart}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      
      <main>
        <HeroSection />
        
        <div className="container">
          <ProductFilter
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
          
          <div className="products-section">
            <h2 className="section-title">
              {searchTerm ? `Search results for "${searchTerm}"` : 'Our Products'}
              <span className="product-count">({filteredProducts.length} items)</span>
            </h2>
            
            {filteredProducts.length === 0 ? (
              <div className="no-products">
                <p>No products found matching your criteria.</p>
                <button onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('');
                }}>
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="products-grid">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    addToCart={addToCart}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      
      <ShoppingCart
        isOpen={isCartOpen}
        toggleCart={toggleCart}
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
      />
      
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>ShopEasy</h3>
              <p>Your one-stop shop for everything you need.</p>
            </div>
            <div className="footer-section">
              <h4>Customer Service</h4>
              <ul>
                <li><a href="#contact">Contact Us</a></li>
                <li><a href="#shipping">Shipping Info</a></li>
                <li><a href="#returns">Returns</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="#facebook">📘 Facebook</a>
                <a href="#twitter">🐦 Twitter</a>
                <a href="#instagram">📷 Instagram</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 ShopEasy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;