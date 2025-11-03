import React, { useState } from 'react';
import axios from 'axios';
export default function NeonRegisterPage() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // const handleRegister = () => {
  //   if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
  //     alert('Please fill in all fields');
  //     return;
  //   }
  //   if (formData.password !== formData.confirmPassword) {
  //     alert('Passwords do not match!');
  //     return;
  //   }
  //   console.log('Registration:', formData);
  //   alert('Registration successful!');
  // };

  

const handleRegister = async () => {
  if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
    alert('Please fill in all fields');
    return;
  }
  if (formData.password !== formData.confirmPassword) {
    alert('Passwords do not match!');
    return;
  }

  try {
    const response = await axios.post('http://localhost:5001/register', {
      username: formData.username,
      email: formData.email,
      password: formData.password,
    });

    alert(response.data.message);
    window.location.href = '/'; // Redirect to login page
  } catch (err) {
    if (err.response && err.response.status === 409) {
      alert("Email already registered!");
    } else {
      alert("Server error during registration!");
    }
  }
};


  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#000',
      padding: '20px',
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
          overflow: hidden !important;
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        
        @keyframes glow {
          0%, 100% { 
            filter: drop-shadow(0 0 20px rgba(255, 94, 0, 0.6));
          }
          50% { 
            filter: drop-shadow(0 0 40px rgba(255, 136, 0, 0.8));
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>

      {/* Animated Background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `
          radial-gradient(circle at 20% 30%, rgba(255, 94, 0, 0.2) 0%, transparent 40%),
          radial-gradient(circle at 80% 70%, rgba(255, 136, 0, 0.2) 0%, transparent 40%),
          radial-gradient(circle at 50% 50%, rgba(255, 68, 0, 0.1) 0%, transparent 50%)
        `,
        animation: 'pulse 6s ease-in-out infinite',
        zIndex: 0
      }} />

      {/* Registration Card */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        width: '100%',
        maxWidth: '420px',
        background: 'rgba(10, 10, 10, 0.95)',
        border: '2px solid #ff5e00',
        borderRadius: '24px',
        boxShadow: `
          0 0 30px rgba(255, 94, 0, 0.5),
          0 0 60px rgba(255, 94, 0, 0.3),
          inset 0 0 30px rgba(255, 94, 0, 0.05)
        `,
        backdropFilter: 'blur(10px)',
        overflow: 'hidden',
        animation: 'glow 3s ease-in-out infinite',
        margin: '20px 0'
      }}>
        
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #ff5e00 0%, #ff8800 100%)',
          padding: '40px 30px',
          textAlign: 'center',
          position: 'relative'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            margin: '0 auto 20px',
            background: 'rgba(0, 0, 0, 0.3)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '3px solid rgba(0, 0, 0, 0.5)',
            animation: 'float 3s ease-in-out infinite'
          }}>
            <div style={{
              fontSize: '40px',
              color: '#000',
              fontWeight: 'bold'
            }}>📝</div>
          </div>
          
          <h1 style={{
            margin: 0,
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: '#000',
            letterSpacing: '3px',
            textShadow: '0 2px 10px rgba(255, 255, 255, 0.3)'
          }}>REGISTER</h1>
          
          <p style={{
            margin: '10px 0 0',
            color: 'rgba(0, 0, 0, 0.7)',
            fontSize: '0.95rem',
            fontWeight: '500'
          }}>Create your account to get started</p>
        </div>

        {/* Form Body */}
        <div style={{ padding: '40px 30px' }}>
          
          {/* Username Input */}
          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              color: '#ff8800',
              fontSize: '0.9rem',
              fontWeight: '600',
              marginBottom: '10px',
              textShadow: '0 0 8px rgba(255, 136, 0, 0.4)',
              letterSpacing: '0.5px'
            }}>
              USERNAME
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Choose a username"
              style={{
                width: '100%',
                padding: '14px 18px',
                background: 'rgba(0, 0, 0, 0.7)',
                border: '2px solid #ff5e00',
                borderRadius: '12px',
                color: '#fff',
                fontSize: '1rem',
                outline: 'none',
                transition: 'all 0.3s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#ff8800';
                e.target.style.boxShadow = '0 0 15px rgba(255, 136, 0, 0.5), inset 0 0 10px rgba(255, 136, 0, 0.1)';
                e.target.style.background = 'rgba(0, 0, 0, 0.85)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#ff5e00';
                e.target.style.boxShadow = 'none';
                e.target.style.background = 'rgba(0, 0, 0, 0.7)';
              }}
            />
          </div>

          {/* Email Input */}
          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              color: '#ff8800',
              fontSize: '0.9rem',
              fontWeight: '600',
              marginBottom: '10px',
              textShadow: '0 0 8px rgba(255, 136, 0, 0.4)',
              letterSpacing: '0.5px'
            }}>
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              style={{
                width: '100%',
                padding: '14px 18px',
                background: 'rgba(0, 0, 0, 0.7)',
                border: '2px solid #ff5e00',
                borderRadius: '12px',
                color: '#fff',
                fontSize: '1rem',
                outline: 'none',
                transition: 'all 0.3s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#ff8800';
                e.target.style.boxShadow = '0 0 15px rgba(255, 136, 0, 0.5), inset 0 0 10px rgba(255, 136, 0, 0.1)';
                e.target.style.background = 'rgba(0, 0, 0, 0.85)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#ff5e00';
                e.target.style.boxShadow = 'none';
                e.target.style.background = 'rgba(0, 0, 0, 0.7)';
              }}
            />
          </div>

          {/* Password Input */}
          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              color: '#ff8800',
              fontSize: '0.9rem',
              fontWeight: '600',
              marginBottom: '10px',
              textShadow: '0 0 8px rgba(255, 136, 0, 0.4)',
              letterSpacing: '0.5px'
            }}>
              PASSWORD
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                style={{
                  width: '100%',
                  padding: '14px 50px 14px 18px',
                  background: 'rgba(0, 0, 0, 0.7)',
                  border: '2px solid #ff5e00',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#ff8800';
                  e.target.style.boxShadow = '0 0 15px rgba(255, 136, 0, 0.5), inset 0 0 10px rgba(255, 136, 0, 0.1)';
                  e.target.style.background = 'rgba(0, 0, 0, 0.85)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#ff5e00';
                  e.target.style.boxShadow = 'none';
                  e.target.style.background = 'rgba(0, 0, 0, 0.7)';
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '15px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#ff8800',
                  cursor: 'pointer',
                  fontSize: '1.2rem',
                  padding: '5px'
                }}
              >
                {showPassword ? '🔓' : '🔒'}
              </button>
            </div>
          </div>

          {/* Confirm Password Input */}
          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              color: '#ff8800',
              fontSize: '0.9rem',
              fontWeight: '600',
              marginBottom: '10px',
              textShadow: '0 0 8px rgba(255, 136, 0, 0.4)',
              letterSpacing: '0.5px'
            }}>
              CONFIRM PASSWORD
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                style={{
                  width: '100%',
                  padding: '14px 50px 14px 18px',
                  background: 'rgba(0, 0, 0, 0.7)',
                  border: '2px solid #ff5e00',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#ff8800';
                  e.target.style.boxShadow = '0 0 15px rgba(255, 136, 0, 0.5), inset 0 0 10px rgba(255, 136, 0, 0.1)';
                  e.target.style.background = 'rgba(0, 0, 0, 0.85)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#ff5e00';
                  e.target.style.boxShadow = 'none';
                  e.target.style.background = 'rgba(0, 0, 0, 0.7)';
                }}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                style={{
                  position: 'absolute',
                  right: '15px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#ff8800',
                  cursor: 'pointer',
                  fontSize: '1.2rem',
                  padding: '5px'
                }}
              >
                {showConfirmPassword ? '🔓' : '🔒'}
              </button>
            </div>
          </div>

          {/* Terms and Conditions */}
          <div style={{ marginBottom: '30px' }}>
            <label style={{
              display: 'flex',
              alignItems: 'flex-start',
              color: '#999',
              cursor: 'pointer',
              fontSize: '0.85rem'
            }}>
              <input 
                type="checkbox" 
                style={{ 
                  marginRight: '10px',
                  marginTop: '3px',
                  cursor: 'pointer',
                  accentColor: '#ff5e00'
                }} 
              />
              <span>
                I agree to the{' '}
                <a href="#" style={{
                  color: '#ff8800',
                  textDecoration: 'none',
                  fontWeight: '600'
                }}>Terms of Service</a>
                {' '}and{' '}
                <a href="#" style={{
                  color: '#ff8800',
                  textDecoration: 'none',
                  fontWeight: '600'
                }}>Privacy Policy</a>
              </span>
            </label>
          </div>

          {/* Register Button */}
          <button
            onClick={handleRegister}
            style={{
              width: '100%',
              padding: '16px',
              background: 'linear-gradient(135deg, #ff5e00 0%, #ff8800 100%)',
              border: '2px solid #ff5e00',
              borderRadius: '12px',
              color: '#000',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              letterSpacing: '2px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              textShadow: '0 1px 3px rgba(255, 255, 255, 0.3)',
              marginBottom: '25px'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #ff8800 0%, #ffaa00 100%)';
              e.target.style.boxShadow = '0 0 25px rgba(255, 136, 0, 0.8), 0 5px 15px rgba(255, 94, 0, 0.4)';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #ff5e00 0%, #ff8800 100%)';
              e.target.style.boxShadow = 'none';
              e.target.style.transform = 'translateY(0)';
            }}
            onMouseDown={(e) => {
              e.target.style.transform = 'translateY(0)';
            }}
          >
            CREATE ACCOUNT
          </button>

          {/* Divider */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            margin: '25px 0',
            color: '#666'
          }}>
            <div style={{ flex: 1, height: '1px', background: '#333' }}></div>
            <span style={{ padding: '0 15px', fontSize: '0.85rem' }}>OR</span>
            <div style={{ flex: 1, height: '1px', background: '#333' }}></div>
          </div>

          {/* Login Link */}
          <div style={{
            textAlign: 'center',
            color: '#999',
            fontSize: '0.95rem'
          }}>
            Already have an account?{' '}
            <a href="/" style={{
              color: '#ff8800',
              textDecoration: 'none',
              fontWeight: '600',
              textShadow: '0 0 5px rgba(255, 136, 0, 0.4)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.color = '#ffaa00';
              e.target.style.textShadow = '0 0 10px rgba(255, 170, 0, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = '#ff8800';
              e.target.style.textShadow = '0 0 5px rgba(255, 136, 0, 0.4)';
            }}>
              Login here
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}