import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

const links = [
  { id: 1, name: "Facebook", url: "https://facebook.com", icon: <FaFacebook /> },
  { id: 2, name: "Twitter", url: "https://twitter.com", icon: <FaTwitter /> },
  { id: 3, name: "Instagram", url: "https://instagram.com", icon: <FaInstagram /> },
];


const SocialLinks = () => (
  <div className="social-links">
    {links.map(link => (
      <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" title={link.name}>
        <span role="img" aria-label={link.name}>{link.icon}</span>
      </a>
    ))}
  </div>
);

export default SocialLinks;

