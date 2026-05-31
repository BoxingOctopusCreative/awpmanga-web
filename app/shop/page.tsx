import Link from 'next/link';

export const metadata = {
  title: 'Shop',
};

export default function ShopPage() {
  return (
    <div className="awp-container">
      <p className="awp-page-content awp-mb-6">
        Our online store is coming soon. Browse titles in the meantime on the{' '}
        <Link href="/books" className="awp-link-plain">
          Books
        </Link>{' '}
        pages, or find us on the social links in the navigation.
      </p>
    </div>
  );
}
