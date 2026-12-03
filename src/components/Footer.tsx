export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__brand">
          <span className="footer__accent">S</span>AFWAN ALI
        </p>
        <p className="footer__copy">
          &copy; {new Date().getFullYear()} Safwan Ali. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
