import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import useDocumentMeta from '../hooks/useDocumentMeta';

export default function NotFound() {
  useDocumentMeta(
    'Page not found | Full-stack developer',
    'The requested page could not be found. Return home or open one of the live demos.'
  );

  return (
    <div className="page page--not-found">
      <Header />
      <main id="main" className="not-found">
        <div className="not-found__grid" aria-hidden="true" />
        <div className="not-found__inner">
          <p className="not-found__spec">404 / ROUTE NOT FOUND</p>
          <h1>Page not found</h1>
          <p className="not-found__copy">
            This address does not match a page or a demo. Head back to the home page to see the
            services and the eight showcase routes.
          </p>
          <Link className="button button--accent" to="/">
            Back to home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
