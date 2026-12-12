import React from 'react';

const FONT_URL = 'https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap';

// Without JavaScript the entrance animations never run, so keep the content visible and skip the preloader.
const NO_JS_CSS = '.preloader{display:none!important}[style*="opacity:0;"],[style$="opacity:0"]{opacity:1!important;transform:none!important}';

// `gatsby serve` cannot issue server redirects, so the bare root hops to the canonical /en/ page before first paint.
const ROOT_REDIRECT = "if(location.pathname==='/'){location.replace('/en/'+location.search+location.hash)}";

export const onRenderBody = ({ setHtmlAttributes, setHeadComponents }) => {
  setHtmlAttributes({ lang: 'en' });
  setHeadComponents([
    <link key="fonts-preconnect-api" rel="preconnect" href="https://fonts.googleapis.com" />,
    <link key="fonts-preconnect-static" rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />,
    <link key="fonts-stylesheet" rel="stylesheet" href={FONT_URL} />,
    <noscript key="no-js-visibility"><style dangerouslySetInnerHTML={{ __html: NO_JS_CSS }} /></noscript>,
    <script key="root-redirect" dangerouslySetInnerHTML={{ __html: ROOT_REDIRECT }} />,
  ]);
};
