const Home = () => {
  return (
    <div className="container">
      <section className="mt-lg mb-lg">
        <h1>Welcome to E-Commerce Shop</h1>
        <p className="text-secondary mt-md">
          Discover amazing products at great prices
        </p>
      </section>

      <section className="mb-lg">
        <h2 className="mb-md">Featured Products</h2>
        <div className="grid-4">
          {/* Product cards will go here */}
        </div>
      </section>
    </div>
  );
};

export default Home;
