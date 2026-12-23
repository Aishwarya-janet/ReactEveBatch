import { useNavigate } from 'react-router-dom';

export function Home() {
  const navigate = useNavigate();

  const goToCart = () => {
    navigate('/cart');
  };

  return (
    <div>
      <h2>Welcome to Home Page</h2>
      <button onClick={goToCart}>Go to Cart Page</button>
    </div>
  );
}

export function Laptop() {
  return (
    <div>
      <h2>This is Laptop Component</h2>
    </div>
  );
}