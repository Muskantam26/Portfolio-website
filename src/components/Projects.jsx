import React, { useState } from 'react'
import { SVGIcon } from './SVGIcons'

const Projects = () => {
  const [activeTabs, setActiveTabs] = useState({
    project1: 'overview',
    project2: 'overview',
    project3: 'overview'
  })

  // State for E-Commerce Mock Demo
  const [cart, setCart] = useState([])
  const [products] = useState([
    { id: 1, name: 'Wireless Headphones', price: 99 },
    { id: 2, name: 'Mechanical Keyboard', price: 149 },
    { id: 3, name: 'Ergonomic Gaming Mouse', price: 79 }
  ])

  // State for Hotel Booking Mock Demo
  const [bookings, setBookings] = useState([])
  const [bookingSuccess, setBookingSuccess] = useState('')
  const [rooms] = useState([
    { id: 'deluxe', name: 'Deluxe Suite', price: 150 },
    { id: 'standard', name: 'Standard Room', price: 90 }
  ])

  // State for Responsive Apps Mock Demo
  const [users, setUsers] = useState([
    { id: 1, name: 'Aarav Sharma', role: 'UI Designer' },
    { id: 2, name: 'Priya Patel', role: 'Backend Developer' }
  ])
  const [isApiLoading, setIsApiLoading] = useState(false)

  const handleTabChange = (projectId, tab) => {
    setActiveTabs(prev => ({ ...prev, [projectId]: tab }))
  }

  // E-Commerce actions
  const addToCart = (product) => {
    setCart(prev => [...prev, product])
  }
  const clearCart = () => setCart([])

  // Hotel actions
  const bookRoom = (roomName) => {
    const newBooking = {
      id: Date.now(),
      room: roomName,
      date: new Date().toLocaleDateString()
    }
    setBookings(prev => [newBooking, ...prev])
    setBookingSuccess(`Successfully booked ${roomName}!`)
    setTimeout(() => setBookingSuccess(''), 3000)
  }

  // Responsive API actions
  const fetchMockUsers = () => {
    setIsApiLoading(true)
    setTimeout(() => {
      const extraUsers = [
        { id: 3, name: 'Muskan Tamrakar', role: 'Full Stack Dev' },
        { id: 4, name: 'Rohan Gupta', role: 'DevOps Engineer' }
      ]
      setUsers(prev => {
        // filter duplicates
        const unique = [...prev]
        extraUsers.forEach(u => {
          if (!unique.some(x => x.id === u.id)) unique.push(u)
        })
        return unique
      })
      setIsApiLoading(false)
    }, 1200)
  }

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>

        <div className="projects-grid">
          
          {/* Project 1: MERN Stack E-Commerce */}
          <div className="project-card glass-panel">
            <div className="browser-header">
              <div className="browser-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <div className="browser-address">localhost:3000/ecommerce</div>
            </div>
            
            <div className="project-body">
              <div className="project-tab-controls">
                <button 
                  className={`tab-btn ${activeTabs.project1 === 'overview' ? 'active' : ''}`}
                  onClick={() => handleTabChange('project1', 'overview')}
                >
                  Overview
                </button>
                <button 
                  className={`tab-btn ${activeTabs.project1 === 'demo' ? 'active' : ''}`}
                  onClick={() => handleTabChange('project1', 'demo')}
                >
                  Interactive Demo
                </button>
              </div>

              {activeTabs.project1 === 'overview' ? (
                <div className="project-overview-tab">
                  <h3>MERN Stack E-Commerce Website</h3>
                  <p className="project-tech-summary">React.js, Node.js, Express.js, MongoDB, JWT</p>
                  
                  <ul className="project-features-list">
                    <li>Built a full-stack, single-vendor online store with secure checkout flows.</li>
                    <li>Implemented stateful cart, dynamic wishlist, and comprehensive order management systems.</li>
                    <li>Created an extensive admin dashboard for product uploads, stock management, and tracking sales order states.</li>
                    <li>Integrated secure JWT user registration, password encryption, and route authorizations.</li>
                  </ul>
                  
                  <div className="project-tags">
                    <span className="tag">Full Stack</span>
                    <span className="tag">Authentication</span>
                    <span className="tag">Dashboard</span>
                  </div>
                </div>
              ) : (
                <div className="project-demo-tab ecommerce-demo">
                  <h4>Interactive Cart Simulation</h4>
                  <div className="cart-status">
                    <span>Cart Items: <strong>{cart.length}</strong></span>
                    {cart.length > 0 && (
                      <button className="btn-text" onClick={clearCart}>Clear All</button>
                    )}
                  </div>
                  
                  <div className="demo-products-grid">
                    {products.map(p => (
                      <div key={p.id} className="demo-product-card">
                        <h5>{p.name}</h5>
                        <div className="price-row">
                          <span>${p.price}</span>
                          <button className="btn btn-primary btn-sm" onClick={() => addToCart(p)}>
                            + Add
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  {cart.length > 0 && (
                    <div className="checkout-summary">
                      Total: ${cart.reduce((sum, item) => sum + item.price, 0)}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Project 2: Hotel Management System */}
          <div className="project-card glass-panel">
            <div className="browser-header">
              <div className="browser-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <div className="browser-address">localhost:3000/hotel-manager</div>
            </div>

            <div className="project-body">
              <div className="project-tab-controls">
                <button 
                  className={`tab-btn ${activeTabs.project2 === 'overview' ? 'active' : ''}`}
                  onClick={() => handleTabChange('project2', 'overview')}
                >
                  Overview
                </button>
                <button 
                  className={`tab-btn ${activeTabs.project2 === 'demo' ? 'active' : ''}`}
                  onClick={() => handleTabChange('project2', 'demo')}
                >
                  Interactive Demo
                </button>
              </div>

              {activeTabs.project2 === 'overview' ? (
                <div className="project-overview-tab">
                  <h3>Hotel & Room Booking System</h3>
                  <p className="project-tech-summary">React.js, Node.js, Express.js, MongoDB</p>
                  
                  <ul className="project-features-list">
                    <li>Designed an online booking platform for real-time room reservations.</li>
                    <li>Developed an admin panel enabling creation, deletion, and status modification of room inventory.</li>
                    <li>Structured secure role-based routes distinguishing between user clients and manager/admin privileges.</li>
                    <li>Optimized page layout styles achieving seamless performance scores on both tablet and smartphone screens.</li>
                  </ul>

                  <div className="project-tags">
                    <span className="tag">Reservations</span>
                    <span className="tag">REST API</span>
                    <span className="tag">Security</span>
                  </div>
                </div>
              ) : (
                <div className="project-demo-tab hotel-demo">
                  <h4>Mock Room Booker</h4>
                  {bookingSuccess && <div className="alert-success">{bookingSuccess}</div>}
                  
                  <div className="demo-rooms-list">
                    {rooms.map(room => (
                      <div key={room.id} className="demo-room-item">
                        <div>
                          <h5>{room.name}</h5>
                          <span className="room-price">${room.price} / night</span>
                        </div>
                        <button className="btn btn-secondary btn-sm" onClick={() => bookRoom(room.name)}>
                          Book
                        </button>
                      </div>
                    ))}
                  </div>

                  {bookings.length > 0 && (
                    <div className="active-bookings">
                      <h5>Recent Bookings:</h5>
                      <ul>
                        {bookings.map(b => (
                          <li key={b.id}>
                            <SVGIcon name="certification" size={12} /> {b.room} (Booked on {b.date})
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Project 3: React.js Responsive Web Applications */}
          <div className="project-card glass-panel">
            <div className="browser-header">
              <div className="browser-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <div className="browser-address">localhost:3000/responsive-ui</div>
            </div>

            <div className="project-body">
              <div className="project-tab-controls">
                <button 
                  className={`tab-btn ${activeTabs.project3 === 'overview' ? 'active' : ''}`}
                  onClick={() => handleTabChange('project3', 'overview')}
                >
                  Overview
                </button>
                <button 
                  className={`tab-btn ${activeTabs.project3 === 'demo' ? 'active' : ''}`}
                  onClick={() => handleTabChange('project3', 'demo')}
                >
                  Interactive Demo
                </button>
              </div>

              {activeTabs.project3 === 'overview' ? (
                <div className="project-overview-tab">
                  <h3>React.js Responsive UI Dashboard</h3>
                  <p className="project-tech-summary">React.js, Tailwind CSS, REST APIs</p>
                  
                  <ul className="project-features-list">
                    <li>Developed responsive layout applications demonstrating fluid layouts across multiple break-points.</li>
                    <li>Connected components with dynamic mockup endpoints using clean fetch handlers.</li>
                    <li>Wrote reusable utility components ensuring consistent padding, typography, and card-elevation grids.</li>
                    <li>Optimized asset loading states and bundle configurations to maximize user speed.</li>
                  </ul>

                  <div className="project-tags">
                    <span className="tag">Tailwind UI</span>
                    <span className="tag">API Integration</span>
                    <span className="tag">Reusability</span>
                  </div>
                </div>
              ) : (
                <div className="project-demo-tab api-demo">
                  <h4>Simulated API Client</h4>
                  <p className="demo-hint">Simulate fetching dynamic data through asynchronous React rendering:</p>
                  
                  <button 
                    className="btn btn-primary btn-sm" 
                    onClick={fetchMockUsers}
                    disabled={isApiLoading}
                  >
                    {isApiLoading ? 'Fetching Data...' : 'Sync API Database'}
                  </button>

                  <div className="api-user-grid">
                    {isApiLoading ? (
                      <div className="spinner-container">
                        <div className="api-spinner"></div>
                      </div>
                    ) : (
                      <ul className="api-users-list">
                        {users.map(u => (
                          <li key={u.id} className="api-user-item">
                            <span className="avatar-dot"></span>
                            <div>
                              <strong>{u.name}</strong>
                              <span>{u.role}</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Projects
