import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container">
      <section className="flex-center flex-col" style={{ minHeight: '60vh' }}>
        <h1 style={{ fontSize: 'var(--font-size-5xl)', marginBottom: 'var(--spacing-md)' }}>
          404
        </h1>
        <p className="text-secondary mb-lg" style={{ fontSize: 'var(--font-size-xl)' }}>
          Page not found
        </p>
        <Link to="/" className="btn btn-primary">
          Go back home
        </Link>
      </section>
    </div>
  );
};

export default NotFound;
