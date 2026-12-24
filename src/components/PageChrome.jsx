
export function PageHeader({ page }) {
  return (
    <header className="shared-page-header">
      <span>DEEPAK T D</span>
      <span>PORTFOLIO · {page}</span>
    </header>
  );
}

export function PageFooter({ page }) {
  return (
    <footer className="shared-page-footer">
      <span>DESIGNED & DEVELOPED BY DEEPAK</span>
      <span>{page}</span>
    </footer>
  );
}
