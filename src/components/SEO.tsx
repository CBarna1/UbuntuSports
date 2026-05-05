import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords = 'African football, SADC sports, Southern Africa football, soccer news',
  image = '/og-image.png',
  url = '',
  type = 'website',
}) => {
  const siteUrl = 'https://ubuntusports.com';
  const fullUrl = url ? `${siteUrl}${url}` : siteUrl;
  const fullTitle = title.includes('UbuntuSports') ? title : `${title} | UbuntuSports`;

  const schemaOrg = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'UbuntuSports',
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    description:
      'Your premier source for African sports news, covering football, athletics, basketball, rugby and more across the SADC region.',
    sameAs: [
      'https://facebook.com/ubuntusports',
      'https://twitter.com/ubuntusports',
      'https://instagram.com/ubuntusports',
    ],
  };

  return (
    <Helmet>
      {/* Standard Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta charSet="utf-8" />
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="UbuntuSports" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:creator" content="@ubuntusports" />

      {/* Additional SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="author" content="UbuntuSports" />
      <meta name="theme-color" content="#ffb300" />

      {/* JSON-LD Schema */}
      <script type="application/ld+json">{JSON.stringify(schemaOrg)}</script>
    </Helmet>
  );
};

export default SEO;
