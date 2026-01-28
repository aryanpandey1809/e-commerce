import { Helmet } from 'react-helmet';

const SEO = ({ title, description, keywords, url, image }) => {
  const defaultTitle = "QuickKart - Instant Grocery Delivery | Fresh Products Delivered in Minutes";
  const defaultDescription = "Shop fresh groceries, fruits, vegetables, dairy, and household essentials. Get instant delivery in minutes. Wide range of products at competitive prices.";
  const defaultUrl = "https://www.quickkart.com/";
  const defaultImage = "/og-image.jpg";

  return (
    <Helmet>
      {/* Standard Meta Tags */}
      <title>{title || defaultTitle}</title>
      <meta name="title" content={title || defaultTitle} />
      <meta name="description" content={description || defaultDescription} />
      <meta name="keywords" content={keywords || "grocery delivery, instant delivery, online shopping, fruits vegetables, dairy products, household essentials, blinkit clone, zepto clone"} />
      <meta name="author" content="QuickKart" />
      <meta name="robots" content="index, follow" />
      
      {/* Open Graph Tags */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url || defaultUrl} />
      <meta property="og:title" content={title || defaultTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      <meta property="og:image" content={image || defaultImage} />
      
      {/* Twitter Card Tags */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url || defaultUrl} />
      <meta property="twitter:title" content={title || defaultTitle} />
      <meta property="twitter:description" content={description || defaultDescription} />
      <meta property="twitter:image" content={image || defaultImage} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={url || defaultUrl} />
    </Helmet>
  );
};

export default SEO;