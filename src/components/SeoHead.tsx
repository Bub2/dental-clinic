import { Helmet } from 'react-helmet-async';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
}

export default function SeoHead({ title, description, path }: SeoHeadProps) {
  const siteName = 'Afya Dental Care';
  const baseUrl = 'https://www.afyadental.co.ke';
  const canonical = `${baseUrl}${path}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={`${baseUrl}/og-image.jpg`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Dentist',
          name: siteName,
          image: `${baseUrl}/og-image.jpg`,
          url: baseUrl,
          telephone: '+254700123456',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Mbagathi Way',
            addressLocality: 'Nairobi',
            addressCountry: 'KE',
          },
          areaServed: 'Nairobi',
          paymentAccepted: ['Cash', 'Card', 'M-Pesa'],
        })}
      </script>
    </Helmet>
  );
}
