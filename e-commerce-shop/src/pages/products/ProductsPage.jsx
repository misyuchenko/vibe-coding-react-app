const Products = () => {
  return (
    <div className="container">
      <section className="mt-lg mb-lg">
        <h1>All Products</h1>
        <p className="text-secondary mt-sm">
          Browse our complete collection
        </p>
      </section>

      <div className="flex gap-lg">
        {/* Filters sidebar will go here */}
        <aside style={{ width: '250px' }}>
          <div className="card">
            <h3 className="mb-md">Filters</h3>
            {/* Filter components */}
          </div>
        </aside>

        {/* Products grid */}
        <main style={{ flex: 1 }}>
          <div className="flex-between mb-md">
            <p className="text-secondary">Showing all products</p>
            {/* Sort dropdown will go here */}
          </div>
          <div className="grid-3">
            {/* Product cards will go here */}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Products;
