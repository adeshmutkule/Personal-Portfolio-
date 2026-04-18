export function PageLoader({ visible }) {
  return (
    <div className={`page-loader${visible ? '' : ' hidden'}`} aria-hidden={!visible}>
      <div className="loader-ring"></div>
    </div>
  );
}