import { Send, MapPin, Phone, Mail } from "lucide-react";
import { useState } from "react";
import logo from "../assets/Shop-Mart Logo.png";
import { FaFacebook, FaTwitter, FaWhatsapp } from "react-icons/fa6";

function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <img className="footer-logo" src={logo} alt="My Store Logo" />

          <p className="footer-description">
            Wits seamlessly connects your members with the community. Discover
            quality products, resources and services all in one place.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Facebook"><FaFacebook /></a>
            <a href="#" aria-label="Twitter"> <FaTwitter /></a>
            <a href="#" aria-label="Whatsapp"> <FaWhatsapp /> </a>
          </div>
        </div>


        <div className="footer-links">
          <h3 className="footer-heading">Quick Links</h3>
          <a href="/home">Home</a>
          <a href="/shop">Shop</a>
          <a href="/categories">Categories</a>
          <a href="/deals">Deals</a>
        </div>


        <div className="footer-links">
          <h3 className="footer-heading">Customer Service</h3>
          <a href="/contact us">Contact Us</a>
          <a href="/faqs">FAQS</a>
          <a href="/returns-policy">Returns Policy</a>
          <a href="/help-center">Help center</a>
        </div>


        <div className="footer-links">
          <h3 className="footer-heading">My Account</h3>
          <a href="/my-profile">My Profile</a>
          <a href="/my-orders">My Orders</a>
          <a href="/wishlist">Wishlist</a>
          <a href="/shopping-cart">Shopping Cart</a>
        </div>


        <div className="footer-newsletter">
          <h3 className="footer-heading">Subscribe to our Newsletter</h3>

          <p className="newsletter-description">
            Get updates about new products, special offers and exclusive deals.
          </p>

          <form className="newsletter-form"  onSubmit={(e) => {e.preventDefault()}}>
            <input className="newsletter-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your Email"
              required
            />

            <button className="newsletter-button" type="submit" aria-label="subscribe" >
              <Send size={18} />
            </button>
          </form>

          <div className="footer-contact">
            <p> <Mail size={18} /> support@mystore.com </p>
            <p><Phone size={18} /> +254 712 345 678 </p>
            <p><MapPin size={18} /> Nairobi, Kenya</p>
          </div>
        </div>

        <div className="footer-copyright">
          <p>© {new Date().getFullYear()} My Store. All rights reserved.</p>
        </div>

        <div className="footer-legal">
          <a href="/terms">Terms & conditions</a>
          <a href="/privacy">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
export default Footer;








