import Image from 'next/image';

export default function NotFound() {
  return (
    <div className="awp-container">
      <div className="awp-page-title">Page Not Found</div>
      <div className="awp-grid-2 awp-grid-2--center">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Image
            src="https://assets.boxingoctop.us/img/eeby-deeby-404.jpg"
            alt="404"
            width={500}
            height={500}
            className="awp-img-contained"
          />
        </div>
        <div className="awp-page-content awp-not-found-copy">
          Oh No, You seem to have taken a wrong turn.
        </div>
      </div>
    </div>
  );
}
