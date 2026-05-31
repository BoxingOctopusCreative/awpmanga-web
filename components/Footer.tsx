export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="awp-footer">
      <div className="awp-footer-inner">
        Site Designed and Developed by {' '}
        <a
          href="https://boxingoctop.us"
          target="_blank"
          rel="noreferrer"
          className="awp-link-plain"
        >
          Boxing Octopus Creative
        </a>{' '}
        | All images, content, and assets herein are © {year} Alpha-Wave Productions. All rights reserved.
      </div>
    </footer>
  );
}
