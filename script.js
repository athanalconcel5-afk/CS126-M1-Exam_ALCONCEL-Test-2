const { useState } = React;

function App() {
  const [name, setName] = useState('');

  const imgElement = React.createElement('img', {
    src: 'https://picsum.photos/150',
    alt: 'Profile',
    className: 'photo'
  });

  const inputElement = React.createElement('input', {
    type: 'text',
    placeholder: 'Type your name...',
    value: name,
    onChange: (e) => setName(e.target.value),
    className: 'text-input'
  });

  const textElement = React.createElement('h2', { 
    className: 'name' 
  }, `Hello, ${name || 'dasdsadad'}!`);

  return React.createElement('div', { className: 'screen' }, 
    imgElement, 
    inputElement, 
    textElement
  );
}

ReactDOM.render(
  React.createElement(App), 
  document.getElementById('root')
);