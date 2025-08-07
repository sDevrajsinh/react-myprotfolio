import React from 'react';
import '../style/Footer.scss';

const Footer = ({ siteName = "iPortfolio", showCredits = true, currentYear = new Date().getFullYear() }) => {
  return (
    <footer id="footer" className="footer position-relative light-background">
      <div className="container">
        <div className="copyright text-center">
          <p>
            © <span className="copyright-text">Copyright {currentYear}</span>{' '}
            <strong className="px-1 sitename">{siteName}</strong>{' '}
            <span className="rights-text">All Rights Reserved</span>
          </p>
        </div>

        {showCredits && (
          <div className="credits">
            <p className="credits-text">
              Designed by{' '}
              <a
                href="https://bootstrapmade.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="credit-link"
                aria-label="Visit BootstrapMade website"
              >
                BootstrapMade
              </a>
              {' • '}
              Distributed by{' '}
              <a
                href="https://themewagon.com"
                target="_blank"
                rel="noopener noreferrer"
                className="credit-link"
                aria-label="Visit ThemeWagon website"
              >
                ThemeWagon
              </a>
            </p>
          </div>
        )}
      </div>
    </footer>
  );
};

export default Footer;