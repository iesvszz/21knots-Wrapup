import { site } from '../../data/site.js';

/**
 * Wordmark — uses the official logo when supplied in site.js,
 * otherwise a typographic stand-in (provisional).
 */
export function Wordmark({ variant = 'dark', className = '' }) {
  const logo = variant === 'light' ? site.brand.logoLight : site.brand.logoDark;
  if (logo) return <img src={logo} alt="21Knots" className={`wordmark wordmark--img ${className}`} />;
  return (
    <span className={`wordmark wordmark--${variant} ${className}`} title="Provisional wordmark — replace with the official 21Knots logo">
      <span className="wordmark__num">21</span>
      <span className="wordmark__name">KNOTS</span>
    </span>
  );
}
