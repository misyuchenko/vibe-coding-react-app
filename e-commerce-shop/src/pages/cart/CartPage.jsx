const Cart = () => {
  return (
    <div className="container">
      <section className="mt-lg mb-lg">
        <h1>Shopping Cart</h1>
      </section>

      <div className="flex gap-lg">
        {/* Cart items */}
        <main style={{ flex: 2 }}>
          <div className="card">
            <p className="text-secondary">Your cart is empty</p>
          </div>
        </main>

        {/* Order summary */}
        <aside style={{ flex: 1 }}>
          <div className="card">
            <h3 className="mb-md">Order Summary</h3>
            <div className="flex-between mb-sm">
              <span>Subtotal</span>
              <span className="font-semibold">$0.00</span>
            </div>
            <div className="flex-between mb-sm">
              <span>Shipping</span>
              <span className="font-semibold">$0.00</span>
            </div>
            <hr style={{ margin: 'var(--spacing-md) 0', border: 'none', borderTop: '1px solid var(--border-primary)' }} />
            <div className="flex-between mb-md">
              <span className="font-semibold">Total</span>
              <span className="font-bold text-xl">$0.00</span>
            </div>
            <button className="btn btn-primary" style={{ width: '100%' }}>
              Proceed to Checkout
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
