import React, { useState } from 'react';

export default function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [bookTitle, setBookTitle] = useState('');
  const [studentId, setStudentId] = useState('');
  const [dueDate, setDueDate] = useState('');
  
  // Sample students data
  const [students] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', booksIssued: 3 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', booksIssued: 2 },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', booksIssued: 1 },
    { id: 4, name: 'Sarah Williams', email: 'sarah@example.com', booksIssued: 4 },
    { id: 5, name: 'David Brown', email: 'david@example.com', booksIssued: 2 }
  ]);

  // Sample issued books data
  const [issuedBooks, setIssuedBooks] = useState([
    { id: 1, title: 'Introduction to Algorithms', student: 'John Doe', studentId: 1, issueDate: '2024-10-15', dueDate: '2024-11-15' },
    { id: 2, title: 'Clean Code', student: 'Jane Smith', studentId: 2, issueDate: '2024-10-20', dueDate: '2024-11-20' },
    { id: 3, title: 'Design Patterns', student: 'Mike Johnson', studentId: 3, issueDate: '2024-10-10', dueDate: '2024-11-10' },
    { id: 4, title: 'React Handbook', student: 'John Doe', studentId: 1, issueDate: '2024-10-18', dueDate: '2024-11-18' },
    { id: 5, title: 'Python Programming', student: 'Sarah Williams', studentId: 4, issueDate: '2024-10-22', dueDate: '2024-11-22' }
  ]);

  // Sample overdue books
  const [overdueBooks] = useState([
    { id: 1, title: 'Data Structures', student: 'Sarah Williams', dueDate: '2024-10-20', daysOverdue: 13, fine: 130 },
    { id: 2, title: 'Operating Systems', student: 'David Brown', dueDate: '2024-10-25', daysOverdue: 8, fine: 80 },
    { id: 3, title: 'Database Systems', student: 'John Doe', dueDate: '2024-10-28', daysOverdue: 5, fine: 50 }
  ]);

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleIssueBook = (student) => {
    setSelectedStudent(student);
    setStudentId(student?.id.toString() || '');
    setBookTitle('');
    setDueDate('');
    setShowIssueModal(true);
  };

  const confirmIssueBook = () => {
    if (!bookTitle.trim()) {
      alert('Please enter a book title');
      return;
    }
    if (!studentId.trim()) {
      alert('Please enter a student ID');
      return;
    }
    if (!dueDate) {
      alert('Please select a due date');
      return;
    }

    const student = students.find(s => s.id === parseInt(studentId));
    if (!student) {
      alert('Student not found');
      return;
    }

    const today = new Date().toISOString().split('T')[0];
    const newBook = {
      id: issuedBooks.length + 1,
      title: bookTitle,
      student: student.name,
      studentId: student.id,
      issueDate: today,
      dueDate: dueDate
    };

    setIssuedBooks([newBook, ...issuedBooks]);
    alert(`Book "${bookTitle}" issued to ${student.name} successfully!`);
    setShowIssueModal(false);
    setSelectedStudent(null);
    setBookTitle('');
    setStudentId('');
    setDueDate('');
    setActiveTab('issued');
  };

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

        @keyframes neonPulse {
          0%, 100% { 
            text-shadow: 0 0 10px #ff6600, 0 0 20px #ff6600, 0 0 30px #ff6600;
          }
          50% { 
            text-shadow: 0 0 20px #ff8800, 0 0 40px #ff8800, 0 0 60px #ff8800, 0 0 80px #ff8800;
          }
        }

        @keyframes neonGlow {
          0%, 100% { 
            box-shadow: 0 0 10px #ff6600, 0 0 20px #ff6600, 0 0 40px #ff6600, inset 0 0 10px #ff6600;
          }
          50% { 
            box-shadow: 0 0 20px #ff8800, 0 0 40px #ff8800, 0 0 60px #ff8800, 0 0 80px #ff8800, inset 0 0 20px #ff8800;
          }
        }

        @keyframes borderGlow {
          0%, 100% { 
            border-color: #ff6600;
            box-shadow: 0 0 15px #ff6600, inset 0 0 15px rgba(255, 102, 0, 0.3);
          }
          50% { 
            border-color: #ff8800;
            box-shadow: 0 0 30px #ff8800, inset 0 0 30px rgba(255, 136, 0, 0.5);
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

        .fade-in {
          animation: slideIn 0.5s ease-out;
        }

        .neon-text {
          animation: neonPulse 2s ease-in-out infinite;
        }

        .neon-border {
          animation: borderGlow 2s ease-in-out infinite;
        }

        ::-webkit-scrollbar {
          width: 12px;
        }

        ::-webkit-scrollbar-track {
          background: #000;
          border-left: 1px solid #ff6600;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #ff6600 0%, #ff8800 100%);
          border-radius: 6px;
          box-shadow: 0 0 10px #ff6600;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #ff8800 0%, #ffaa00 100%);
          box-shadow: 0 0 20px #ff8800;
        }
      `}</style>

      {/* Animated Neon Background */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `
          radial-gradient(circle at 20% 30%, rgba(255, 102, 0, 0.2) 0%, transparent 50%),
          radial-gradient(circle at 80% 70%, rgba(255, 136, 0, 0.2) 0%, transparent 50%),
          radial-gradient(circle at 50% 50%, rgba(255, 68, 0, 0.1) 0%, transparent 60%)
        `,
        zIndex: 0,
        pointerEvents: 'none'
      }} />

      {/* Neon Grid Pattern */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
          linear-gradient(rgba(255, 102, 0, 0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 102, 0, 0.1) 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px',
        opacity: 0.3,
        zIndex: 0,
        pointerEvents: 'none'
      }} />

      {/* Main Content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        
        {/* Header */}
        <div className="neon-border" style={{
          background: 'rgba(0, 0, 0, 0.95)',
          borderBottom: '3px solid #ff6600',
          padding: '20px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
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
            <div className="neon-text" style={{
              fontSize: '2rem'
            }}>👨‍💼</div>
            <h1 className="neon-text" style={{
              margin: 0,
              color: '#ff8800',
              fontSize: '1.8rem',
              fontWeight: 'bold',
              letterSpacing: '3px'
            }}>ADMIN DASHBOARD</h1>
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
              placeholder="Search students..."
              className="neon-border"
              style={{
                width: '100%',
                padding: '12px 45px 12px 20px',
                background: 'rgba(0, 0, 0, 0.9)',
                border: '2px solid #ff6600',
                borderRadius: '25px',
                color: '#fff',
                fontSize: '1rem',
                outline: 'none',
                transition: 'all 0.3s ease',
                boxSizing: 'border-box'
              }}
            />
            <div className="neon-text" style={{
              position: 'absolute',
              right: '20px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#ff8800',
              fontSize: '1.2rem'
            }}>🔍</div>
          </div>

          {/* Profile Icon */}
          <div className="neon-border" style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #ff6600 0%, #ff8800 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            border: '2px solid #ff6600',
            transition: 'all 0.3s ease'
          }}>
            <div style={{
              fontSize: '1.8rem',
              color: '#000',
              fontWeight: 'bold'
            }}>👤</div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div style={{
          padding: '40px',
          maxWidth: '1600px',
          margin: '0 auto'
        }}>

          {/* Stats Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '25px',
            marginBottom: '40px'
          }}>
            {/* Total Books Issued */}
            <div className="fade-in neon-border" style={{
              background: 'rgba(0, 0, 0, 0.95)',
              border: '2px solid #ff6600',
              borderRadius: '16px',
              padding: '25px',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}>
              <div className="neon-text" style={{ fontSize: '2.5rem', marginBottom: '10px' }}>📚</div>
              <h3 className="neon-text" style={{
                color: '#ff8800',
                fontSize: '2.5rem',
                margin: '10px 0'
              }}>{issuedBooks.length}</h3>
              <p style={{ color: '#ff9955', fontSize: '1rem', fontWeight: '500' }}>Total Books Issued</p>
            </div>

            {/* Total Students */}
            <div className="fade-in neon-border" style={{
              background: 'rgba(0, 0, 0, 0.95)',
              border: '2px solid #ff6600',
              borderRadius: '16px',
              padding: '25px',
              transition: 'all 0.3s ease',
              animationDelay: '0.1s',
              cursor: 'pointer'
            }}>
              <div className="neon-text" style={{ fontSize: '2.5rem', marginBottom: '10px' }}>👥</div>
              <h3 className="neon-text" style={{
                color: '#ff8800',
                fontSize: '2.5rem',
                margin: '10px 0'
              }}>{students.length}</h3>
              <p style={{ color: '#ff9955', fontSize: '1rem', fontWeight: '500' }}>Total Students</p>
            </div>

            {/* Overdue Books */}
            <div className="fade-in neon-border" style={{
              background: 'rgba(0, 0, 0, 0.95)',
              border: '2px solid #ff6600',
              borderRadius: '16px',
              padding: '25px',
              transition: 'all 0.3s ease',
              animationDelay: '0.2s',
              cursor: 'pointer'
            }}>
              <div className="neon-text" style={{ fontSize: '2.5rem', marginBottom: '10px' }}>⚠️</div>
              <h3 className="neon-text" style={{
                color: '#ff8800',
                fontSize: '2.5rem',
                margin: '10px 0'
              }}>{overdueBooks.length}</h3>
              <p style={{ color: '#ff9955', fontSize: '1rem', fontWeight: '500' }}>Books Overdue</p>
            </div>

            {/* Total Fines */}
            <div className="fade-in neon-border" style={{
              background: 'rgba(0, 0, 0, 0.95)',
              border: '2px solid #ff6600',
              borderRadius: '16px',
              padding: '25px',
              transition: 'all 0.3s ease',
              animationDelay: '0.3s',
              cursor: 'pointer'
            }}>
              <div className="neon-text" style={{ fontSize: '2.5rem', marginBottom: '10px' }}>💰</div>
              <h3 className="neon-text" style={{
                color: '#ff8800',
                fontSize: '2.5rem',
                margin: '10px 0'
              }}>₹{overdueBooks.reduce((sum, book) => sum + book.fine, 0)}</h3>
              <p style={{ color: '#ff9955', fontSize: '1rem', fontWeight: '500' }}>Total Fines</p>
            </div>
          </div>

          {/* Tabs */}
          <div style={{
            display: 'flex',
            gap: '15px',
            marginBottom: '30px',
            borderBottom: '2px solid #ff6600',
            flexWrap: 'wrap',
            boxShadow: '0 2px 15px rgba(255, 102, 0, 0.3)'
          }}>
            {['overview', 'issue-book', 'students', 'issued', 'overdue'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={activeTab === tab ? 'neon-border' : ''}
                style={{
                  padding: '15px 30px',
                  background: activeTab === tab ? 'linear-gradient(135deg, #ff6600 0%, #ff8800 100%)' : 'transparent',
                  border: activeTab === tab ? '2px solid #ff6600' : '2px solid transparent',
                  color: activeTab === tab ? '#000' : '#ff8800',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                  textShadow: activeTab === tab ? 'none' : '0 0 10px #ff6600'
                }}
              >
                {tab.replace('-', ' ')}
              </button>
            ))}
          </div>

          {/* Issue Book Tab */}
          {activeTab === 'issue-book' && (
            <div className="fade-in">
              <h2 className="neon-text" style={{
                color: '#ff8800',
                fontSize: '1.8rem',
                marginBottom: '25px'
              }}>📚 Issue New Book</h2>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '30px'
              }}>
                {/* Issue Book Form */}
                <div className="neon-border" style={{
                  background: 'rgba(0, 0, 0, 0.95)',
                  border: '2px solid #ff6600',
                  borderRadius: '16px',
                  padding: '30px'
                }}>
                  <h3 className="neon-text" style={{
                    color: '#ff8800',
                    fontSize: '1.4rem',
                    marginBottom: '25px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    <span style={{ fontSize: '1.8rem' }}>📖</span>
                    Book Details
                  </h3>

                  <div style={{ marginBottom: '25px' }}>
                    <label style={{
                      display: 'block',
                      color: '#ff8800',
                      fontSize: '0.95rem',
                      fontWeight: '600',
                      marginBottom: '10px',
                      textShadow: '0 0 10px #ff6600'
                    }}>
                      BOOK TITLE *
                    </label>
                    <input
                      type="text"
                      value={bookTitle}
                      onChange={(e) => setBookTitle(e.target.value)}
                      placeholder="Enter book title"
                      className="neon-border"
                      style={{
                        width: '100%',
                        padding: '14px 18px',
                        background: 'rgba(0, 0, 0, 0.9)',
                        border: '2px solid #ff6600',
                        borderRadius: '12px',
                        color: '#fff',
                        fontSize: '1rem',
                        outline: 'none',
                        boxSizing: 'border-box',
                        transition: 'all 0.3s ease'
                      }}
                    />
                  </div>

                  <div style={{ marginBottom: '25px' }}>
                    <label style={{
                      display: 'block',
                      color: '#ff8800',
                      fontSize: '0.95rem',
                      fontWeight: '600',
                      marginBottom: '10px',
                      textShadow: '0 0 10px #ff6600'
                    }}>
                      STUDENT ID *
                    </label>
                    <input
                      type="number"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      placeholder="Enter student ID"
                      className="neon-border"
                      style={{
                        width: '100%',
                        padding: '14px 18px',
                        background: 'rgba(0, 0, 0, 0.9)',
                        border: '2px solid #ff6600',
                        borderRadius: '12px',
                        color: '#fff',
                        fontSize: '1rem',
                        outline: 'none',
                        boxSizing: 'border-box',
                        transition: 'all 0.3s ease'
                      }}
                    />
                    {studentId && students.find(s => s.id === parseInt(studentId)) && (
                      <p style={{
                        color: '#00ff00',
                        fontSize: '0.9rem',
                        marginTop: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        textShadow: '0 0 10px #00ff00'
                      }}>
                        ✓ Student: {students.find(s => s.id === parseInt(studentId)).name}
                      </p>
                    )}
                    {studentId && !students.find(s => s.id === parseInt(studentId)) && (
                      <p style={{
                        color: '#ff3333',
                        fontSize: '0.9rem',
                        marginTop: '8px',
                        textShadow: '0 0 10px #ff3333'
                      }}>
                        ✗ Student not found
                      </p>
                    )}
                  </div>

                  <div style={{ marginBottom: '30px' }}>
                    <label style={{
                      display: 'block',
                      color: '#ff8800',
                      fontSize: '0.95rem',
                      fontWeight: '600',
                      marginBottom: '10px',
                      textShadow: '0 0 10px #ff6600'
                    }}>
                      DUE DATE *
                    </label>
                    <input
                      type="date"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="neon-border"
                      style={{
                        width: '100%',
                        padding: '14px 18px',
                        background: 'rgba(0, 0, 0, 0.9)',
                        border: '2px solid #ff6600',
                        borderRadius: '12px',
                        color: '#fff',
                        fontSize: '1rem',
                        outline: 'none',
                        boxSizing: 'border-box',
                        transition: 'all 0.3s ease'
                      }}
                    />
                  </div>

                  <button
                    onClick={confirmIssueBook}
                    className="neon-border"
                    style={{
                      width: '100%',
                      padding: '16px',
                      background: 'linear-gradient(135deg, #ff6600 0%, #ff8800 100%)',
                      border: '2px solid #ff6600',
                      borderRadius: '12px',
                      color: '#000',
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      textTransform: 'uppercase',
                      letterSpacing: '2px'
                    }}
                  >
                    <span style={{ fontSize: '1.3rem' }}>✓</span>
                    ISSUE BOOK
                  </button>
                </div>

                {/* Recent Issued Books List */}
                <div className="neon-border" style={{
                  background: 'rgba(0, 0, 0, 0.95)',
                  border: '2px solid #ff6600',
                  borderRadius: '16px',
                  padding: '30px',
                  maxHeight: '600px',
                  overflow: 'auto'
                }}>
                  <h3 className="neon-text" style={{
                    color: '#ff8800',
                    fontSize: '1.4rem',
                    marginBottom: '25px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    <span style={{ fontSize: '1.8rem' }}>📋</span>
                    Recently Issued ({issuedBooks.length})
                  </h3>

                  {issuedBooks.length === 0 ? (
                    <div style={{
                      textAlign: 'center',
                      padding: '40px 20px',
                      color: '#ff9955'
                    }}>
                      <div className="neon-text" style={{ fontSize: '3rem', marginBottom: '15px' }}>📚</div>
                      <p>No books issued yet</p>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                      {issuedBooks.slice(0, 8).map((book, index) => (
                        <div
                          key={book.id}
                          className="neon-border"
                          style={{
                            background: 'rgba(0, 0, 0, 0.8)',
                            border: '1px solid #ff6600',
                            borderRadius: '10px',
                            padding: '15px',
                            transition: 'all 0.3s ease'
                          }}
                        >
                          <div style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '12px'
                          }}>
                            <div className="neon-text" style={{ fontSize: '1.8rem' }}>📕</div>
                            <div style={{ flex: 1 }}>
                              <h4 style={{
                                color: '#ff8800',
                                fontSize: '1rem',
                                marginBottom: '6px',
                                fontWeight: 'bold',
                                textShadow: '0 0 10px #ff6600'
                              }}>{book.title}</h4>
                              <p style={{
                                color: '#ff9955',
                                fontSize: '0.85rem',
                                marginBottom: '4px'
                              }}>Student: {book.student} (ID: {book.studentId})</p>
                              <div style={{
                                display: 'flex',
                                gap: '15px',
                                fontSize: '0.8rem',
                                color: '#ff9955'
                              }}>
                                <span>Issued: {book.issueDate}</span>
                                <span>Due: {book.dueDate}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Students Tab */}
          {activeTab === 'students' && (
            <div className="fade-in">
              <h2 className="neon-text" style={{
                color: '#ff8800',
                fontSize: '1.8rem',
                marginBottom: '25px'
              }}>👥 Student Management</h2>

              <div className="neon-border" style={{
                background: 'rgba(0, 0, 0, 0.95)',
                border: '2px solid #ff6600',
                borderRadius: '16px',
                padding: '25px'
              }}>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{
                    width: '100%',
                    borderCollapse: 'collapse'
                  }}>
                    <thead>
                      <tr style={{
                        borderBottom: '2px solid #ff6600',
                        boxShadow: '0 2px 10px rgba(255, 102, 0, 0.3)'
                      }}>
                        <th style={{
                          padding: '15px',
                          textAlign: 'left',
                          color: '#ff8800',
                          fontSize: '1rem',
                          fontWeight: 'bold',
                          textShadow: '0 0 10px #ff6600'
                        }}>ID</th>
                        <th style={{
                          padding: '15px',
                          textAlign: 'left',
                          color: '#ff8800',
                          fontSize: '1rem',
                          fontWeight: 'bold',
                          textShadow: '0 0 10px #ff6600'
                        }}>Name</th>
                        <th style={{
                          padding: '15px',
                          textAlign: 'left',
                          color: '#ff8800',
                          fontSize: '1rem',
                          fontWeight: 'bold',
                          textShadow: '0 0 10px #ff6600'
                        }}>Email</th>
                        <th style={{
                          padding: '15px',
                          textAlign: 'center',
                          color: '#ff8800',
                          fontSize: '1rem',
                          fontWeight: 'bold',
                          textShadow: '0 0 10px #ff6600'
                        }}>Books Issued</th>
                        <th style={{
                          padding: '15px',
                          textAlign: 'center',
                          color: '#ff8800',
                          fontSize: '1rem',
                          fontWeight: 'bold',
                          textShadow: '0 0 10px #ff6600'
                        }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredStudents.map((student) => (
                        <tr key={student.id} style={{
                          borderBottom: '1px solid #ff6600',
                          transition: 'all 0.3s ease'
                        }}>
                          <td style={{
                            padding: '15px',
                            color: '#ff9955'
                          }}>{student.id}</td>
                          <td style={{
                            padding: '15px',
                            color: '#fff',
                            fontWeight: '500'
                          }}>{student.name}</td>
                          <td style={{
                            padding: '15px',
                            color: '#ff9955'
                          }}>{student.email}</td>
                          <td style={{
                            padding: '15px',
                            textAlign: 'center',
                            color: '#ff8800',
                            fontWeight: 'bold',
                            textShadow: '0 0 10px #ff6600'
                          }}>{student.booksIssued}</td>
                          <td style={{
                            padding: '15px',
                            textAlign: 'center'
                          }}>
                            <button
                              onClick={() => handleIssueBook(student)}
                              className="neon-border"
                              style={{
                                padding: '8px 20px',
                                background: 'linear-gradient(135deg, #ff6600 0%, #ff8800 100%)',
                                border: '2px solid #ff6600',
                                borderRadius: '8px',
                                color: '#000',
                                fontSize: '0.9rem',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                textTransform: 'uppercase',
                                letterSpacing: '1px'
                              }}
                            >
                              ISSUE BOOK
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Issued Books Tab */}
          {activeTab === 'issued' && (
            <div className="fade-in">
              <h2 className="neon-text" style={{
                color: '#ff8800',
                fontSize: '1.8rem',
                marginBottom: '25px'
              }}>📖 All Issued Books</h2>

              <div style={{
                display: 'grid',
                gap: '20px'
              }}>
                {issuedBooks.map((book, index) => (
                  <div
                    key={book.id}
                    className="fade-in neon-border"
                    style={{
                      background: 'rgba(0, 0, 0, 0.95)',
                      border: '2px solid #ff6600',
                      borderRadius: '16px',
                      padding: '25px',
                      display: 'grid',
                      gridTemplateColumns: '60px 1fr 200px 200px 200px',
                      alignItems: 'center',
                      gap: '20px',
                      transition: 'all 0.3s ease',
                      animationDelay: `${index * 0.1}s`,
                      cursor: 'pointer'
                    }}
                  >
                    <div className="neon-text" style={{ fontSize: '2.5rem' }}>📕</div>
                    <div>
                      <h4 style={{
                        color: '#ff8800',
                        fontSize: '1.2rem',
                        marginBottom: '5px',
                        textShadow: '0 0 10px #ff6600'
                      }}>{book.title}</h4>
                      <p style={{
                        color: '#ff9955',
                        fontSize: '0.95rem'
                      }}>Student: {book.student}</p>
                    </div>
                    <div>
                      <p style={{ color: '#ff9955', fontSize: '0.85rem', marginBottom: '3px' }}>Issue Date</p>
                      <p style={{ color: '#ff8800', fontWeight: 'bold', textShadow: '0 0 10px #ff6600' }}>{book.issueDate}</p>
                    </div>
                    <div>
                      <p style={{ color: '#ff9955', fontSize: '0.85rem', marginBottom: '3px' }}>Due Date</p>
                      <p style={{ color: '#ff8800', fontWeight: 'bold', textShadow: '0 0 10px #ff6600' }}>{book.dueDate}</p>
                    </div>
                    <div>
                      <div className="neon-border" style={{
                        background: 'rgba(0, 255, 0, 0.1)',
                        border: '2px solid #00ff00',
                        borderRadius: '8px',
                        padding: '8px',
                        textAlign: 'center',
                        color: '#00ff00',
                        fontWeight: 'bold',
                        fontSize: '0.9rem',
                        textShadow: '0 0 10px #00ff00'
                      }}>
                        ACTIVE
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Overdue Books Tab */}
          {activeTab === 'overdue' && (
            <div className="fade-in">
              <h2 className="neon-text" style={{
                color: '#ff8800',
                fontSize: '1.8rem',
                marginBottom: '25px'
              }}>⚠️ Overdue Books</h2>

              <div style={{
                display: 'grid',
                gap: '20px'
              }}>
                {overdueBooks.map((book, index) => (
                  <div
                    key={book.id}
                    className="fade-in neon-border"
                    style={{
                      background: 'rgba(0, 0, 0, 0.95)',
                      border: '2px solid #ff6600',
                      borderRadius: '16px',
                      padding: '25px',
                      display: 'grid',
                      gridTemplateColumns: '60px 1fr 180px 180px 180px',
                      alignItems: 'center',
                      gap: '20px',
                      transition: 'all 0.3s ease',
                      animationDelay: `${index * 0.1}s`,
                      cursor: 'pointer'
                    }}
                  >
                    <div className="neon-text" style={{ fontSize: '2.5rem' }}>📕</div>
                    <div>
                      <h4 style={{
                        color: '#ff8800',
                        fontSize: '1.2rem',
                        marginBottom: '5px',
                        textShadow: '0 0 10px #ff6600'
                      }}>{book.title}</h4>
                      <p style={{
                        color: '#ff9955',
                        fontSize: '0.95rem'
                      }}>Student: {book.student}</p>
                    </div>
                    <div>
                      <p style={{ color: '#ff9955', fontSize: '0.85rem', marginBottom: '3px' }}>Due Date</p>
                      <p style={{ color: '#ff8800', fontWeight: 'bold', textShadow: '0 0 10px #ff6600' }}>{book.dueDate}</p>
                    </div>
                    <div>
                      <p style={{ color: '#ff9955', fontSize: '0.85rem', marginBottom: '3px' }}>Days Overdue</p>
                      <p className="neon-text" style={{ color: '#ff8800', fontWeight: 'bold', fontSize: '1.2rem' }}>{book.daysOverdue} days</p>
                    </div>
                    <div>
                      <p style={{ color: '#ff9955', fontSize: '0.85rem', marginBottom: '3px' }}>Fine Amount</p>
                      <p className="neon-text" style={{ 
                        color: '#ff8800', 
                        fontWeight: 'bold', 
                        fontSize: '1.5rem'
                      }}>₹{book.fine}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="fade-in">
              <h2 className="neon-text" style={{
                color: '#ff8800',
                fontSize: '1.8rem',
                marginBottom: '25px'
              }}>📊 System Overview</h2>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: '25px'
              }}>
                {/* Recent Issued Books */}
                <div className="neon-border" style={{
                  background: 'rgba(0, 0, 0, 0.95)',
                  border: '2px solid #ff6600',
                  borderRadius: '16px',
                  padding: '25px'
                }}>
                  <h3 className="neon-text" style={{
                    color: '#ff8800',
                    fontSize: '1.3rem',
                    marginBottom: '20px'
                  }}>📚 Recent Issues</h3>
                  {issuedBooks.slice(0, 3).map((book) => (
                    <div key={book.id} style={{
                      borderBottom: '1px solid #ff6600',
                      padding: '15px 0',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <div>
                        <p style={{ color: '#fff', fontWeight: 'bold', marginBottom: '5px' }}>{book.title}</p>
                        <p style={{ color: '#ff9955', fontSize: '0.85rem' }}>{book.student}</p>
                      </div>
                      <div className="neon-border" style={{
                        background: 'rgba(0, 255, 0, 0.1)',
                        border: '1px solid #00ff00',
                        borderRadius: '6px',
                        padding: '5px 10px',
                        color: '#00ff00',
                        fontSize: '0.8rem',
                        fontWeight: 'bold',
                        textShadow: '0 0 10px #00ff00'
                      }}>
                        ACTIVE
                      </div>
                    </div>
                  ))}
                </div>

                {/* Recent Overdue */}
                <div className="neon-border" style={{
                  background: 'rgba(0, 0, 0, 0.95)',
                  border: '2px solid #ff6600',
                  borderRadius: '16px',
                  padding: '25px'
                }}>
                  <h3 className="neon-text" style={{
                    color: '#ff8800',
                    fontSize: '1.3rem',
                    marginBottom: '20px'
                  }}>⚠️ Critical Overdues</h3>
                  {overdueBooks.slice(0, 3).map((book) => (
                    <div key={book.id} style={{
                      borderBottom: '1px solid #ff6600',
                      padding: '15px 0',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <div>
                        <p style={{ color: '#fff', fontWeight: 'bold', marginBottom: '5px' }}>{book.title}</p>
                        <p style={{ color: '#ff9955', fontSize: '0.85rem' }}>{book.student}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p className="neon-text" style={{ color: '#ff8800', fontWeight: 'bold', fontSize: '1.2rem' }}>₹{book.fine}</p>
                        <p style={{ color: '#ff9955', fontSize: '0.8rem' }}>{book.daysOverdue} days</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Issue Book Modal */}
      {showIssueModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.9)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          backdropFilter: 'blur(5px)'
        }}
        onClick={() => setShowIssueModal(false)}>
          <div
            className="neon-border"
            style={{
              background: 'rgba(0, 0, 0, 0.98)',
              border: '3px solid #ff6600',
              borderRadius: '20px',
              padding: '40px',
              maxWidth: '500px',
              width: '90%',
              animation: 'slideIn 0.3s ease-out'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="neon-text" style={{
              color: '#ff8800',
              fontSize: '1.8rem',
              marginBottom: '10px'
            }}>📚 Issue Book</h2>
            
            <p style={{
              color: '#ff9955',
              marginBottom: '30px',
              fontSize: '1rem'
            }}>Issue a new book to: <strong style={{ color: '#fff', textShadow: '0 0 10px #ff6600' }}>{selectedStudent?.name}</strong></p>

            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                color: '#ff8800',
                fontSize: '0.9rem',
                fontWeight: '600',
                marginBottom: '10px',
                textShadow: '0 0 10px #ff6600'
              }}>
                BOOK TITLE
              </label>
              <input
                type="text"
                placeholder="Enter book title"
                className="neon-border"
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  background: 'rgba(0, 0, 0, 0.9)',
                  border: '2px solid #ff6600',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '1rem',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div style={{ marginBottom: '30px' }}>
              <label style={{
                display: 'block',
                color: '#ff8800',
                fontSize: '0.9rem',
                fontWeight: '600',
                marginBottom: '10px',
                textShadow: '0 0 10px #ff6600'
              }}>
                DUE DATE
              </label>
              <input
                type="date"
                className="neon-border"
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  background: 'rgba(0, 0, 0, 0.9)',
                  border: '2px solid #ff6600',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '1rem',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div style={{
              display: 'flex',
              gap: '15px'
            }}>
              <button
                onClick={confirmIssueBook}
                className="neon-border"
                style={{
                  flex: 1,
                  padding: '14px',
                  background: 'linear-gradient(135deg, #ff6600 0%, #ff8800 100%)',
                  border: '2px solid #ff6600',
                  borderRadius: '12px',
                  color: '#000',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '2px'
                }}
              >
                CONFIRM ISSUE
              </button>
              
              <button
                onClick={() => setShowIssueModal(false)}
                className="neon-border"
                style={{
                  flex: 1,
                  padding: '14px',
                  background: 'rgba(0, 0, 0, 0.8)',
                  border: '2px solid #ff6600',
                  borderRadius: '12px',
                  color: '#ff8800',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '2px'
                }}
              >
                CANCEL
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}