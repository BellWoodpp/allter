export default function AppFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="app-footer__inner">
        <div className="app-footer__about">
          <h2 className="app-footer__heading">Letter Boxed Answers</h2>
          <p className="app-footer__description">
            Daily helper for solving the New York Times Letter Boxed puzzle with clear instructions, quick strategies, and a
            responsive solver.
          </p>
        </div>
      </div>
      <p className="app-footer__meta">© {year} Letter Boxed Answers. All rights reserved.</p>
    </footer>
  );
}
