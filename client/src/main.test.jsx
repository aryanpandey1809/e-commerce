import React from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  return React.createElement('div', {
    style: {
      minHeight: '100vh',
      backgroundColor: '#f0fdf4',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'sans-serif'
    }
  }, 
    React.createElement('div', {
      style: {
        textAlign: 'center',
        padding: '2rem',
        backgroundColor: 'white',
        borderRadius: '1rem',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }
    },
      React.createElement('h1', {style: {color: '#16a34a'}}, 'QuickKart is Working! 🚀'),
      React.createElement('p', {style: {color: '#6b7280'}}, 'React is successfully loaded')
    )
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));