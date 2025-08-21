export default function Footer() {
  return (
    <div className="bg-black text-gray-400 py-12 ">
      <div className="max-w-6xl mx-auto grid grid-cols-1  lg:grid-cols-4 gap-8 
      px-4 md:grid-cols-2 ">
        <div className="text-white font-semibold">
          <p>About Us</p>
          <p>
            About use seggest text About use seggest text About use seggest text
          </p>
        </div>
        <div className="text-white font-semibold">
          <p>Quick Links</p>
          <ul className="space-y-2">
            <li>
              <a href="/courses" className="hover:text-white">
                Courses
              </a>
            </li>
            <li>
              <a href="/blog" className="hover:text-white">
                Blog
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-white">
                Contact Us
              </a>
            </li>
          </ul>
        </div>
        <div className="text-white font-semibold">
          <p>Follow Us</p>
          <ul className="space-y-2">
            <li>
              <a href="https://facebook.com" className="hover:text-white">
                Facebook
              </a>
            </li>
            <li>
              <a href="https://twitter.com" className="hover:text-white">
                Twitter
              </a>
            </li>
            <li>
              <a href="https://instagram.com" className="hover:text-white">
                Instagram
              </a>
            </li>
          </ul>
        </div>
        <div className="text-white font-semibold">
          <p>Contact Us</p>
            <p>Email:rathorejitendra@gmail.com</p>
            <p>Phone: +91 1234567890</p>
        </div>
        <p>@2024 Music school, </p>
      </div>
      
    </div>
  );
}
