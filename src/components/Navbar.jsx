import React, { useEffect, useState } from "react";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`navbar navbar-expand-sm fixed-top ${
        isScrolled ? "bg-dark bg-gradient" : "bg-light py-4"
      }`}
    >
      <div className="container-xl">
        <a className={`navbar-brand ${isScrolled ? 'text-light' : 'text-dark'} `} href="#">
          Navbar
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse ms-auto" id="navbarNavDropdown">
          <ul className="navbar-nav ms-auto gap-4">
            <li className="nav-item">
              <a className={`nav-link active ${isScrolled ? 'text-light' : 'text-dark'}`} aria-current="page" href="#">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className={`nav-link ${isScrolled ? 'text-light' : 'text-dark'}`} href="#">
                Features
              </a>
            </li>
            <li className="nav-item">
              <a className={`nav-link ${isScrolled ? 'text-light' : 'text-dark'}`} href="#">
                Pricing
              </a>
            </li>
            <li className="nav-item dropdown">
              <a
                className={`nav-link dropdown-toggle ${isScrolled ? 'text-light' : 'text-dark'}`}
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Dropdown link
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a className={`dropdown-item ${isScrolled ? 'text-light' : 'text-dark'}`} href="#">
                    Action
                  </a>
                </li>
                <li>
                  <a className={`dropdown-item ${isScrolled ? 'text-light' : 'text-dark'}`} href="#">
                    Another action
                  </a>
                </li>
                <li>
                  <a className={`dropdown-item ${isScrolled ? 'text-light' : 'text-dark'}`} href="#">
                    Something else here
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};
