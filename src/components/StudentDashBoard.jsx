import React, { useState } from 'react';

export default function StudentDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Sample issued books data
  const [issuedBooks] = useState([
    {
      id: 1,
      title: 'Introduction to Algorithms',
      author: 'Thomas H. Cormen',
      issueDate: '2024-10-15',
      dueDate: '2024-11-15',
      status: 'active'
    },
    {
      id: 2,
      title: 'Clean Code',
      author: 'Robert C. Martin',
      issueDate: '2024-10-20',
      dueDate: '2024-11-20',
      status: 'active'
    },
    {
      id: 3,
      title: 'Design Patterns',
      author: 'Gang of Four',
      issueDate: '2024-10-10',
      dueDate: '2024-11-10',
      status: 'active'
    }
  ]);

  // Books that need to be returned (overdue)
  const [overdueBooks] = useState([
    {
      id: 4,
      title: 'Data Structures and Algorithms',
      author: 'Alfred V. Aho',
      issueDate: '2024-09-20',
      dueDate: '2024-10-20',
      daysOverdue: 13,
      fine: 130
    },
    {
      id: 5,
      title: 'Operating System Concepts',
      author: 'Abraham Silberschatz',
      issueDate: '2024-09-25',
      dueDate: '2024-10-25',
      daysOverdue: 8,
      fine: 80
    }
  ]);

  const calculateDaysLeft = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const filteredBooks = issuedBooks.filter(book =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      background: '#000',
      fontFamily: 'Arial, sans-serif',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      overflow: 'auto',
      margin: 0
    }}>
      <style>{`
        body {
          margin: 0 !important;
          padding: 0 !important;
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        
        @keyframes glow {
          0%, 100% { 
            box-shadow: 0 0 10px rgba(255, 94, 0, 0.3);
          }
          50% { 
            box-shadow: 0 0 20px rgba(255, 136, 0, 0.5);
          }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .book-card {
          animation: slideIn 0.5s ease-out;
        }
      `}</style>

      {/* Animated Background */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `
          radial-gradient(circle at 20% 30%, rgba(255, 94, 0, 0.15) 0%, transparent 40%),
          radial-gradient(circle at 80% 70%, rgba(255, 136, 0, 0.15) 0%, transparent 40%)
        `,
        animation: 'pulse 8s ease-in-out infinite',
        zIndex: 0,
        pointerEvents: 'none'
      }} />

      {/* Main Content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        
        {/* Header/Navigation Bar */}
        <div style={{
          background: 'rgba(20, 20, 20, 0.95)',
          borderBottom: '2px solid #ff5e00',
          padding: '20px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 4px 20px rgba(255, 94, 0, 0.3)',
          backdropFilter: 'blur(10px)',
          position: 'sticky',
          top: 0,
          zIndex: 100
        }}>
          
          {/* Logo/Title */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '15px'
          }}>
            <div style={{
              fontSize: '2rem',
              animation: 'glow 2s ease-in-out infinite'
            }}>📚</div>
            <h1 style={{
              margin: 0,
              color: '#ff8800',
              fontSize: '1.8rem',
              fontWeight: 'bold',
              textShadow: '0 0 10px rgba(255, 136, 0, 0.5)',
              letterSpacing: '1px'
            }}>LIBRARY PORTAL</h1>
          </div>

          {/* Search Bar */}
          <div style={{
            flex: 1,
            maxWidth: '500px',
            margin: '0 40px',
            position: 'relative'
          }}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search books..."
              style={{
                width: '100%',
                padding: '12px 45px 12px 20px',
                background: 'rgba(0, 0, 0, 0.7)',
                border: '2px solid #ff5e00',
                borderRadius: '25px',
                color: '#fff',
                fontSize: '1rem',
                outline: 'none',
                transition: 'all 0.3s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#ff8800';
                e.target.style.boxShadow = '0 0 15px rgba(255, 136, 0, 0.5)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#ff5e00';
                e.target.style.boxShadow = 'none';
              }}
            />
            <div style={{
              position: 'absolute',
              right: '20px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#ff8800',
              fontSize: '1.2rem'
            }}>🔍</div>
          </div>

          {/* Profile Icon */}
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #ff5e00 0%, #ff8800 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            border: '2px solid #ff5e00',
            transition: 'all 0.3s ease',
            animation: 'glow 3s ease-in-out infinite'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 0 20px rgba(255, 136, 0, 0.8)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = 'none';
          }}>
            <div style={{
              fontSize: '1.8rem',
              color: '#000'
            }}>👤</div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div style={{
          padding: '40px',
          maxWidth: '1400px',
          margin: '0 auto'
        }}>

          {/* Welcome Section */}
          <div style={{
            marginBottom: '40px'
          }}>
            <h2 style={{
              color: '#ff8800',
              fontSize: '2rem',
              marginBottom: '10px',
              textShadow: '0 0 10px rgba(255, 136, 0, 0.5)'
            }}>Welcome Back, Student! 👋</h2>
            <p style={{
              color: '#999',
              fontSize: '1.1rem'
            }}>Manage your borrowed books and track return dates</p>
          </div>

          {/* Books Issued Section */}
          <div style={{ marginBottom: '50px' }}>
            <h3 style={{
              color: '#ff8800',
              fontSize: '1.5rem',
              marginBottom: '25px',
              textShadow: '0 0 10px rgba(255, 136, 0, 0.5)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              📖 Books You Have Issued
            </h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
              gap: '25px'
            }}>
              {filteredBooks.map((book, index) => {
                const daysLeft = calculateDaysLeft(book.dueDate);
                return (
                  <div
                    key={book.id}
                    className="book-card"
                    style={{
                      background: 'rgba(20, 20, 20, 0.95)',
                      border: '2px solid #ff5e00',
                      borderRadius: '16px',
                      padding: '25px',
                      boxShadow: '0 0 20px rgba(255, 94, 0, 0.3)',
                      transition: 'all 0.3s ease',
                      animationDelay: `${index * 0.1}s`
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 0 30px rgba(255, 136, 0, 0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 0 20px rgba(255, 94, 0, 0.3)';
                    }}
                  >
                    <div style={{
                      fontSize: '2.5rem',
                      marginBottom: '15px'
                    }}>📕</div>
                    
                    <h4 style={{
                      color: '#ff8800',
                      fontSize: '1.2rem',
                      marginBottom: '8px',
                      fontWeight: 'bold'
                    }}>{book.title}</h4>
                    
                    <p style={{
                      color: '#999',
                      fontSize: '0.95rem',
                      marginBottom: '15px'
                    }}>by {book.author}</p>

                    <div style={{
                      borderTop: '1px solid #333',
                      paddingTop: '15px',
                      marginTop: '15px'
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: '10px',
                        color: '#ccc',
                        fontSize: '0.9rem'
                      }}>
                        <span>Issue Date:</span>
                        <span style={{ color: '#ff8800' }}>{book.issueDate}</span>
                      </div>
                      
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: '15px',
                        color: '#ccc',
                        fontSize: '0.9rem'
                      }}>
                        <span>Due Date:</span>
                        <span style={{ color: '#ff8800' }}>{book.dueDate}</span>
                      </div>

                      <div style={{
                        background: daysLeft > 5 ? 'rgba(0, 255, 0, 0.1)' : 'rgba(255, 165, 0, 0.1)',
                        border: `1px solid ${daysLeft > 5 ? '#00ff00' : '#ffa500'}`,
                        borderRadius: '8px',
                        padding: '10px',
                        textAlign: 'center',
                        color: daysLeft > 5 ? '#00ff00' : '#ffa500',
                        fontWeight: 'bold'
                      }}>
                        {daysLeft > 0 ? `${daysLeft} days left` : 'Due today!'}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Overdue Books / Fine Section */}
          {overdueBooks.length > 0 && (
            <div>
              <h3 style={{
                color: '#ff3333',
                fontSize: '1.5rem',
                marginBottom: '25px',
                textShadow: '0 0 10px rgba(255, 51, 51, 0.5)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                ⚠️ Books to Return - Fine Pending!
              </h3>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '25px'
              }}>
                {overdueBooks.map((book, index) => (
                  <div
                    key={book.id}
                    className="book-card"
                    style={{
                      background: 'rgba(40, 10, 10, 0.95)',
                      border: '2px solid #ff3333',
                      borderRadius: '16px',
                      padding: '25px',
                      boxShadow: '0 0 20px rgba(255, 51, 51, 0.3)',
                      transition: 'all 0.3s ease',
                      animationDelay: `${index * 0.1}s`
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 0 30px rgba(255, 51, 51, 0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 0 20px rgba(255, 51, 51, 0.3)';
                    }}
                  >
                    <div style={{
                      fontSize: '2.5rem',
                      marginBottom: '15px'
                    }}>📕</div>
                    
                    <h4 style={{
                      color: '#ff6666',
                      fontSize: '1.2rem',
                      marginBottom: '8px',
                      fontWeight: 'bold'
                    }}>{book.title}</h4>
                    
                    <p style={{
                      color: '#999',
                      fontSize: '0.95rem',
                      marginBottom: '15px'
                    }}>by {book.author}</p>

                    <div style={{
                      borderTop: '1px solid #442222',
                      paddingTop: '15px',
                      marginTop: '15px'
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: '10px',
                        color: '#ccc',
                        fontSize: '0.9rem'
                      }}>
                        <span>Due Date:</span>
                        <span style={{ color: '#ff6666' }}>{book.dueDate}</span>
                      </div>
                      
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: '15px',
                        color: '#ccc',
                        fontSize: '0.9rem'
                      }}>
                        <span>Days Overdue:</span>
                        <span style={{ 
                          color: '#ff3333',
                          fontWeight: 'bold'
                        }}>{book.daysOverdue} days</span>
                      </div>

                      <div style={{
                        background: 'rgba(255, 51, 51, 0.2)',
                        border: '2px solid #ff3333',
                        borderRadius: '8px',
                        padding: '12px',
                        textAlign: 'center',
                        marginBottom: '15px'
                      }}>
                        <div style={{
                          color: '#ff6666',
                          fontSize: '0.9rem',
                          marginBottom: '5px'
                        }}>Fine Amount</div>
                        <div style={{
                          color: '#ff3333',
                          fontSize: '1.8rem',
                          fontWeight: 'bold',
                          textShadow: '0 0 10px rgba(255, 51, 51, 0.5)'
                        }}>₹{book.fine}</div>
                      </div>

                      <button
                        style={{
                          width: '100%',
                          padding: '12px',
                          background: 'linear-gradient(135deg, #ff3333 0%, #ff5555 100%)',
                          border: '2px solid #ff3333',
                          borderRadius: '10px',
                          color: '#fff',
                          fontSize: '1rem',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.background = 'linear-gradient(135deg, #ff5555 0%, #ff7777 100%)';
                          e.target.style.boxShadow = '0 0 20px rgba(255, 51, 51, 0.6)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background = 'linear-gradient(135deg, #ff3333 0%, #ff5555 100%)';
                          e.target.style.boxShadow = 'none';
                        }}
                        onClick={() => alert(`Pay fine of ₹${book.fine} for "${book.title}"`)}
                      >
                        PAY FINE NOW
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}