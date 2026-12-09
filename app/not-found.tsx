export default function NotFound() {
  return (
    <header className="page-head">
      <p className="kick">404</p>
      <h1 className="page-title">Page not found</h1>
      <p className="lead">This address doesn’t match any page. Check the link, or go back to the home page.</p>
      <div className="cta">
        <a className="btn primary" href="/">Go to the home page <b>→</b></a>
      </div>
    </header>
  );
}
