function Product({ sendData }) {
  const sendName = () => {
    sendData("Rahul");
  };

  return (
    <div>
      <h1>This is Product Component</h1>
      <button onClick={sendName}>Send Name to Sibling / Parent</button>
    </div>
  );
}

export default Product;