import React, { useState, useEffect } from "react";
import "./App.css";

const toysData = [
  // Stuffed Toys
  { 
    id: 1, 
    name: "Teddy Bear", 
    price: 2500, 
    category: "stuffed", 
    image: "https://images.unsplash.com/photo-1648311203209-da34f7d0d800?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.5 
  },
  { 
    id: 2, 
    name: "Bunny Rabbit", 
    price: 2200, 
    category: "stuffed", 
    image: "https://images.unsplash.com/photo-1762006496601-9be82cae28af?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.3 
  },
  { 
    id: 3, 
    name: "Elephant Plush", 
    price: 2800, 
    category: "stuffed", 
    image: "https://images.unsplash.com/photo-1759004543851-ee3c44f6582c?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.7 
  },
  
  // Remote Control
  { 
    id: 4, 
    name: "Remote Car", 
    price: 4500, 
    category: "remote", 
    image: "https://images.unsplash.com/photo-1758964087156-0eac97044f84?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.6 
  },
  { 
    id: 5, 
    name: "Drone", 
    price: 8500, 
    category: "remote", 
    image: "https://images.unsplash.com/photo-1599568845941-9cf49acd70ed?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.8 
  },
  { 
    id: 6, 
    name: "RC Boat", 
    price: 3800, 
    category: "remote", 
    image: "https://images.unsplash.com/photo-1542571686655-3bb91ed49080?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.4 
  },
  
  // Puzzles
  { 
    id: 7, 
    name: "Lego Set", 
    price: 6000, 
    category: "puzzles", 
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600", 
    rating: 4.9 
  },
  { 
    id: 8, 
    name: "Puzzle Game", 
    price: 1800, 
    category: "puzzles", 
    image: "https://plus.unsplash.com/premium_photo-1726783362305-0582cc6dceef?q=80&w=1102&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.2 
  },
  { 
    id: 9, 
    name: "3D Puzzle", 
    price: 3200, 
    category: "puzzles", 
    image: "https://images.unsplash.com/photo-1684773585761-fde68b4ece42?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.5 
  },
  
  // Dolls
  { 
    id: 10, 
    name: "Barbie Doll", 
    price: 3500, 
    category: "dolls", 
    image: "https://images.unsplash.com/photo-1563475454428-db1b68095419?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.6 
  },
  { 
    id: 11, 
    name: "Baby Doll", 
    price: 2800, 
    category: "dolls", 
    image: "https://images.unsplash.com/photo-1651383139211-4e2bbccecbf2?q=80&w=737&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.4 
  },
  { 
    id: 12, 
    name: "Fashion Doll", 
    price: 4200, 
    category: "dolls", 
    image: "https://images.unsplash.com/photo-1758084029765-5cd659527a62?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.7 
  },
  
  // Action Figures
  { 
    id: 13, 
    name: "Superhero", 
    price: 3200, 
    category: "action", 
    image: "https://images.unsplash.com/photo-1558679908-541bcf1249ff?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.8 
  },
  { 
    id: 14, 
    name: "Robot Toy", 
    price: 4800, 
    category: "action", 
    image: "https://images.unsplash.com/photo-1608889622453-cc5752d291d3?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.5 
  },
  { 
    id: 15, 
    name: "Monster Truck", 
    price: 3900, 
    category: "action", 
    image: "https://images.unsplash.com/photo-1630029546304-981fdadbb842?q=80&w=761&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.6 
  },
  
  // Board Games
  { 
    id: 16, 
    name: "Monopoly", 
    price: 2800, 
    category: "board", 
    image: "https://images.unsplash.com/photo-1585504198199-20277593b94f?q=80&w=1317&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.7 
  },
  { 
    id: 17, 
    name: "Chess Set", 
    price: 3500, 
    category: "board", 
    image: "https://images.unsplash.com/photo-1664944485848-106ba842e385?q=80&w=2004&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.8 
  },
  { 
    id: 18, 
    name: "Scrabble", 
    price: 2400, 
    category: "board", 
    image: "https://images.unsplash.com/photo-1621243545234-a6b0bae02a68?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.5 
  },
  
  // Train Sets
  { 
    id: 19, 
    name: "Train Set", 
    price: 5500, 
    category: "trains", 
    image: "https://images.unsplash.com/photo-1654426875983-a441ea09ad80?q=80&w=1113&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.9 
  },
  { 
    id: 20, 
    name: "Railway Station", 
    price: 7200, 
    category: "trains", 
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    rating: 4.6 
  },
];

const categories = [
  { id: "all", name: "All Toys", icon: "📦", count: toysData.length },
  { id: "stuffed", name: "Stuffed Toys", icon: "🧸", count: toysData.filter(t => t.category === "stuffed").length },
  { id: "remote", name: "Remote Control", icon: "🚗", count: toysData.filter(t => t.category === "remote").length },
  { id: "puzzles", name: "Puzzles", icon: "🧩", count: toysData.filter(t => t.category === "puzzles").length },
  { id: "dolls", name: "Dolls", icon: "👗", count: toysData.filter(t => t.category === "dolls").length },
  { id: "action", name: "Action Figures", icon: "🦸", count: toysData.filter(t => t.category === "action").length },
  { id: "board", name: "Board Games", icon: "🎲", count: toysData.filter(t => t.category === "board").length },
  { id: "trains", name: "Train Sets", icon: "🚂", count: toysData.filter(t => t.category === "trains").length },
];

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("foxCart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  
  const [user, setUser] = useState(() => {
    return localStorage.getItem("foxUser") || "";
  });
  
  const [showLogin, setShowLogin] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [contactSuccess, setContactSuccess] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    localStorage.setItem("foxCart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (toy) => {
    const existingItemIndex = cart.findIndex(item => item.id === toy.id);
    
    if (existingItemIndex >= 0) {
      const updatedCart = [...cart];
      updatedCart[existingItemIndex] = {
        ...updatedCart[existingItemIndex],
        quantity: (updatedCart[existingItemIndex].quantity || 1) + 1
      };
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...toy, quantity: 1 }]);
    }
    
    setShowCart(true);
  };

  const removeFromCart = (toyId) => {
    setCart(cart.filter(item => item.id !== toyId));
  };

  const updateQuantity = (toyId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(toyId);
      return;
    }
    
    setCart(cart.map(item => 
      item.id === toyId 
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0);
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + (item.quantity || 1), 0);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem("foxUser", form.email);
    setUser(form.email);
    setShowLogin(false);
    setForm({ email: "", password: "" });
  };

  const logout = () => {
    localStorage.removeItem("foxUser");
    setUser("");
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSuccess(true);
    setContactForm({ name: "", email: "", message: "" });
    setTimeout(() => setContactSuccess(false), 5000);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const filteredToys = toysData.filter(toy => {
    const matchesCategory = selectedCategory === "all" || toy.category === selectedCategory;
    const matchesSearch = toy.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="app">
      {/* Navbar */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <div className="logo">
            <h2 className="logo-text" onClick={() => scrollToSection('home')}>
              <span className="logo-icon">🦊</span>
              Fox Toys
            </h2>
          </div>

          {/* Desktop Navigation */}
          <nav className="nav-menu desktop-menu">
            <button className="nav-link" onClick={() => scrollToSection('home')}>Home</button>
            <button className="nav-link" onClick={() => scrollToSection('products')}>Products</button>
            <button className="nav-link" onClick={() => scrollToSection('categories')}>Categories</button>
            <button className="nav-link" onClick={() => setShowAbout(true)}>About</button>
            <button className="nav-link" onClick={() => setShowContact(true)}>Contact</button>
          </nav>

          <div className="nav-controls">
            {/* Search Bar */}
            <div className="search-container">
              <input
                type="text"
                placeholder="Search toys..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <span className="search-icon">🔍</span>
            </div>

            <button 
              className={`cart-button ${getCartItemCount() > 0 ? 'has-items' : ''}`}
              onClick={() => setShowCart(true)}
            >
              <span className="cart-icon">🛒</span>
              <span className="cart-count">{getCartItemCount()}</span>
            </button>

            {user ? (
              <div className="user-info">
                <span className="welcome-message">
                  {user.split('@')[0]}
                </span>
                <button onClick={logout} className="logout-button">
                  Logout
                </button>
              </div>
            ) : (
              <button onClick={() => setShowLogin(true)} className="login-button">
                Login
              </button>
            )}

            {/* Mobile Menu Button */}
            <button 
              className={`mobile-menu-button ${mobileMenuOpen ? 'open' : ''}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`mobile-menu-container ${mobileMenuOpen ? 'open' : ''}`}>
          <nav className="nav-menu mobile-menu">
            <button className="nav-link" onClick={() => { scrollToSection('home'); setMobileMenuOpen(false); }}>Home</button>
            <button className="nav-link" onClick={() => { scrollToSection('products'); setMobileMenuOpen(false); }}>Products</button>
            <button className="nav-link" onClick={() => { scrollToSection('categories'); setMobileMenuOpen(false); }}>Categories</button>
            <button className="nav-link" onClick={() => { setShowAbout(true); setMobileMenuOpen(false); }}>About</button>
            <button className="nav-link" onClick={() => { setShowContact(true); setMobileMenuOpen(false); }}>Contact</button>
          </nav>
        </div>
      </header>

      {/* Cart Sidebar */}
      <div className={`cart-sidebar ${showCart ? 'open' : ''}`}>
        <div className="cart-header">
          <h3>Your Cart</h3>
          <button className="close-cart" onClick={() => setShowCart(false)}>×</button>
        </div>
        
        {cart.length === 0 ? (
          <div className="empty-cart">
            <span className="empty-cart-icon">🛒</span>
            <p>Your cart is empty</p>
            <button className="continue-shopping" onClick={() => setShowCart(false)}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  <div className="cart-item-details">
                    <h4>{item.name}</h4>
                    <p className="cart-item-price">{formatPrice(item.price)}</p>
                    <div className="cart-item-quantity">
                      <button onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}>-</button>
                      <span>{item.quantity || 1}</span>
                      <button onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}>+</button>
                    </div>
                  </div>
                  <button className="remove-item" onClick={() => removeFromCart(item.id)}>🗑️</button>
                </div>
              ))}
            </div>
            <div className="cart-footer">
              <div className="cart-total">
                <span>Total:</span>
                <strong>{formatPrice(getCartTotal())}</strong>
              </div>
              <button className="checkout-button">Proceed to Checkout</button>
            </div>
          </>
        )}
      </div>

      {/* Cart Overlay */}
      {showCart && <div className="cart-overlay" onClick={() => setShowCart(false)}></div>}

      {/* Login Modal */}
      {showLogin && (
        <div className="login-modal-overlay" onClick={() => setShowLogin(false)}>
          <div className="login-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setShowLogin(false)}>×</button>
            <form onSubmit={handleLogin} className="login-form">
              <h3>Welcome Back!</h3>
              <p className="form-note">Demo: Any email/password works</p>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  autoFocus
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter any password"
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </div>
              <button type="submit" className="login-submit">Login</button>
            </form>
          </div>
        </div>
      )}

      {/* About Modal */}
      {showAbout && (
        <div className="about-modal-overlay" onClick={() => setShowAbout(false)}>
          <div className="about-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setShowAbout(false)}>×</button>
            
            <div className="about-content">
              <h2>About Fox Toys</h2>
              <div className="about-section">
                <h3>Our Story</h3>
                <p>Founded in 2026, Fox Toys has been dedicated to bringing joy and imagination to children everywhere. We believe that every child deserves quality toys that inspire creativity and learning.</p>
              </div>
              <div className="about-section">
                <h3>Our Mission</h3>
                <p>To provide safe, educational, and fun toys that help children develop essential skills while having the time of their lives.</p>
              </div>
              <div className="about-values">
                <h3>Why Choose Us</h3>
                <ul>
                  <li>✅ Premium quality toys</li>
                  <li>✅ Safe and non-toxic materials</li>
                  <li>✅ Educational value in every toy</li>
                  <li>✅ Excellent customer service</li>
                  <li>✅ Fast shipping worldwide</li>
                </ul>
              </div>
              <div className="about-stats">
                <div className="stat">
                  <span className="stat-number">20K+</span>
                  <span className="stat-label">Happy Customers</span>
                </div>
                <div className="stat">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Toys</span>
                </div>
                <div className="stat">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Countries</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Modal */}
      {showContact && (
        <div className="contact-modal-overlay" onClick={() => setShowContact(false)}>
          <div className="contact-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setShowContact(false)}>×</button>
            
            <div className="contact-content">
              <h2>Contact Us</h2>
              
              {contactSuccess ? (
                <div className="contact-success">
                  <span className="success-icon">✅</span>
                  <h3>Message Sent!</h3>
                  <p>We'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="contact-form">
                  <div className="form-group">
                    <label>Name</label>
                    <input
                      type="text"
                      placeholder="Your name"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      placeholder="Your email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea
                      placeholder="How can we help you?"
                      required
                      rows="5"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    ></textarea>
                  </div>
                  <button type="submit" className="contact-submit">Send Message</button>
                </form>
              )}
              
              <div className="contact-info">
                <h3>Other Ways to Reach Us</h3>
                <p>📧 support@foxtoys.com</p>
                <p>📞 +1 (555) 123-4567</p>
                <p>📍 123 Toy Street, Imagination Land</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <main>
        {/* Hero Section */}
        <section id="home" className="hero-section">
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <h1>Welcome to Fox Toys</h1>
            <p>Discover the perfect toys for your little ones</p>
            <button className="shop-now-button" onClick={() => scrollToSection('products')}>
              Shop Now
            </button>
          </div>
        </section>

        {/* Categories Section */}
        <section id="categories" className="categories-section">
          <h2>Shop by Category</h2>
          <div className="categories-grid">
            {categories.map(category => (
              <div 
                key={category.id} 
                className={`category-card ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <div className="category-icon-wrapper">
                  <span className="category-icon">
                    {category.id === 'all' && '📦'}
                    {category.id === 'stuffed' && '🧸'}
                    {category.id === 'remote' && '🚗'}
                    {category.id === 'puzzles' && '🧩'}
                    {category.id === 'dolls' && '👗'}
                    {category.id === 'action' && '🦸'}
                    {category.id === 'board' && '🎲'}
                    {category.id === 'trains' && '🚂'}
                  </span>
                </div>
                <h3>{category.name}</h3>
                <div className="category-count-badge">
                  <span className="count-number">{category.count}</span>
                  <span className="count-text">items</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="products-section">
          <h2>Featured Products</h2>
          {filteredToys.length === 0 ? (
            <div className="no-results">
              <p>No toys found matching your search</p>
            </div>
          ) : (
            <div className="products-grid">
              {filteredToys.map((toy) => (
                <div key={toy.id} className="product-card">
                  <div className="product-image-container">
                    <img src={toy.image} alt={toy.name} className="product-image" />
                    <div className="product-rating">
                      <span className="rating-star">★</span>
                      <span>{toy.rating}</span>
                    </div>
                    <button onClick={() => addToCart(toy)} className="quick-add-button">+</button>
                  </div>
                  <div className="product-info">
                    <h3>{toy.name}</h3>
                    <p className="product-price">{formatPrice(toy.price)}</p>
                    <button onClick={() => addToCart(toy)} className="add-to-cart-button">
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Newsletter Section */}
        <section className="newsletter-section">
          <div className="newsletter-content">
            <h2>Stay Updated!</h2>
            <p>Subscribe for exclusive offers and new arrivals</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>🦊 Fox Toys</h4>
            <p>Making childhood magical since 2026</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><button onClick={() => scrollToSection('home')}>Home</button></li>
              <li><button onClick={() => scrollToSection('products')}>Products</button></li>
              <li><button onClick={() => setShowAbout(true)}>About Us</button></li>
              <li><button onClick={() => setShowContact(true)}>Contact</button></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook"></i></a>
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="#" aria-label="WhatsApp"><i className="fab fa-whatsapp"></i></a>
              <a href="#" aria-label="TikTok"><i className="fab fa-tiktok"></i></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 Fox Toys. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
