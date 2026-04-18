export function BackToTop({ visible }) {
  const handleClick = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <a href="#top" className={`back-to-top${visible ? ' show' : ''}`} aria-label="Back to top" onClick={handleClick}>
      <i className="ri-arrow-up-line"></i>
    </a>
  );
}