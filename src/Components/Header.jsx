import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="site-header">
      <div className="mobile-top-panel"></div>
      <div className="mobile-top-panel__fixed">
        <div className="container">
          <div
            className="navbar navbar-default navbar-fixed-top"
            role="navigation"
          >
            <div className="navbar-header">
              <button
                type="button"
                className="navbar-toggle"
                data-toggle="collapse"
                data-target=".navbar-collapse"
              >
                <span className="sr-only">Toggle navigation</span>
                <span className="icon-bar"></span>
                <span className="icon-bar"></span>
                <span className="icon-bar"></span>
              </button>
            </div>
            <div className="menu-navigation navbar-collapse collapse">
              <ul className="menu-navigation__list nav navbar-nav">
                <li className="current">
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/aboutus">About us</Link>
                </li>
                <li>
                  <a href="fleet.html">
                    Fleet <i className="icon-arrow-down-sign-to-navigate"></i>
                  </a>
                  <ul className="sub-menu dropdown-menu">
                    <li>
                      <a href="fleet-second.html">Fleet page 2</a>
                    </li>
                    <li>
                      <a href="fleet.html">
                        Cars{" "}
                        <i className="icon-arrow-down-sign-to-navigate"></i>
                      </a>
                      <ul className="dropdown-menu">
                        <li>
                          <a href="#">
                            Executive Sedans{" "}
                            <i className="icon-arrow-down-sign-to-navigate"></i>
                          </a>
                          <ul className="dropdown-menu">
                            <li>
                              <a href="#">Sub Item 1</a>
                            </li>
                            <li>
                              <a href="#">Sub Item 2</a>
                            </li>
                            <li className="disabled">
                              <a className="disabled" href="#">
                                Disabled item
                              </a>
                            </li>
                            <li>
                              <a href="#">Sub Item 3</a>
                            </li>
                            <li>
                              <a href="#">Sub Item 4</a>
                            </li>
                            <li>
                              <a href="#">Sub Item 5</a>
                            </li>
                            <li>
                              <a href="#">Sub Item 6</a>
                            </li>
                          </ul>
                        </li>
                        <li>
                          <a href="fleet.html">Luxury Sedans</a>
                        </li>
                        <li>
                          <a href="fleet.html">Limousine</a>
                        </li>
                        <li>
                          <a href="fleet.html">Sport Car</a>
                        </li>
                        <li>
                          <a href="fleet.html">SUV</a>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <a href="fleet.html">Mini bus</a>
                    </li>
                    <li>
                      <a href="fleet.html">Motobikes</a>
                    </li>
                    <li>
                      <a href="fleet.html">Yachts</a>
                    </li>
                    <li>
                      <a href="fleet.html">Airplane</a>
                    </li>
                    <li>
                      <a href="fleet.html">Helicopter</a>
                    </li>
                  </ul>
                </li>
                <li>
                  <Link to="/services">
                    Services{" "}
                    <i className="icon-arrow-down-sign-to-navigate"></i>
                  </Link>
                  <ul className="sub-menu dropdown-menu">
                    <li>
                      <Link href="/servicepost">24 Hour Airport Services</Link>
                    </li>
                    <li>
                      <Link to="/services">Business Travel</Link>
                    </li>
                    <li>
                      <Link to="/services">Corporate</Link>
                    </li>
                    <li>
                      <Link to="/services">Meetings &#38; Events</Link>
                    </li>
                    <li>
                      <Link to="/services">Private Tours</Link>
                    </li>
                    <li>
                      <Link to="/services">To My Door</Link>
                    </li>
                    <li>
                      <Link to="/services">Chauffeur Service</Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <Link to="/rates">Rates</Link>
                </li>
                <li>
                  <Link to="/drivers">Our drivers</Link>
                </li>
                <li>
                  <a href="tipstesti.html">Tips</a>
                </li>
                <li>
                  <a href="blog.html">
                    Blog <i className="icon-arrow-down-sign-to-navigate"></i>
                  </a>
                  <ul className="sub-menu dropdown-menu">
                    <li>
                      <a href="blog.html">Blog list</a>
                    </li>
                    <li>
                      <a href="blog-masonry.html">Masonry layout</a>
                    </li>
                    <li>
                      <a href="single-post.html">Single Post</a>
                    </li>
                    <li>
                      <a href="typography.html">Typography</a>
                    </li>
                  </ul>
                </li>
                <li>
                  <a href="contacts.html">Contacts</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="social-list">
            <span className="social-list__text">Find us here:</span>
            <ul className="social-list__icons">
              <li>
                <a
                  target="_blank"
                  href="https://www.facebook.com/Tonytemplates/?ref=hl"
                >
                  <i className="icon-facebook-logo"></i>
                </a>
              </li>
              <li>
                <a target="_blank" href="https://twitter.com/tonytemplates/">
                  <i className="icon-twitter-letter-logo"></i>
                </a>
              </li>
              <li>
                <a target="_blank" href="https://plus.google.com/">
                  <i className="icon-google-plus"></i>
                </a>
              </li>
              <li>
                <a target="_blank" href="https://www.linkedin.com/uas/login?">
                  <i className="icon-linkedin-logo"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="header-container_wrap container">
        <div className="header-container__flex">
          <div className="logo">
            <Link to="/">
              <i className="icon-logo"></i>
              <span>Rental</span>Cars
            </Link>
          </div>
          <div className="social-list">
            <span className="social-list__text">Find us here:</span>
            <ul className="social-list__icons">
              <li>
                <a
                  target="_blank"
                  href="https://www.facebook.com/Tonytemplates/?ref=hl"
                >
                  <i className="icon-facebook-logo"></i>
                </a>
              </li>
              <li>
                <a target="_blank" href="https://twitter.com/tonytemplates/">
                  <i className="icon-twitter-letter-logo"></i>
                </a>
              </li>
              <li>
                <a target="_blank" href="https://plus.google.com/">
                  <i className="icon-google-plus"></i>
                </a>
              </li>
              <li>
                <a target="_blank" href="https://www.linkedin.com/uas/login?">
                  <i className="icon-linkedin-logo"></i>
                </a>
              </li>
            </ul>
          </div>
          <div className="phone_block">
            <span>
              <i className="icon-telephone"></i> 1-800-123-4567
            </span>
            <small>Our Reservation Specialists 24/7</small>
          </div>
        </div>
      </div>
      <div className="header-navigation-wrap stickUp">
        <div
          className="navbar navbar-default navbar-fixed-top"
          role="navigation"
        >
          <div className="container">
            <div className="navbar-header">
              <button
                type="button"
                className="navbar-toggle"
                data-toggle="collapse"
                data-target=".navbar-collapse"
              >
                <span className="sr-only">Toggle navigation</span>
                <span className="icon-bar"></span>
                <span className="icon-bar"></span>
                <span className="icon-bar"></span>
              </button>
            </div>
            <div className="menu-navigation navbar-collapse collapse">
              <ul className="menu-navigation__list nav navbar-nav">
                <li className="current">
                  <Link to="/" data-hover="Home">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/aboutus" data-hover="About us">
                    About us
                  </Link>
                </li>
                <li>
                  <a href="fleet.html" data-hover="Fleet">
                    Fleet <i className="icon-arrow-down-sign-to-navigate"></i>
                  </a>
                  <ul className="sub-menu dropdown-menu">
                    <li>
                      <a href="fleet-second.html">Fleet page 2</a>
                    </li>
                    <li>
                      <a href="fleet.html">
                        Cars{" "}
                        <i className="icon-arrow-down-sign-to-navigate"></i>
                      </a>
                      <ul className="dropdown-menu">
                        <li>
                          <a href="#">
                            Executive Sedans{" "}
                            <i className="icon-arrow-down-sign-to-navigate"></i>
                          </a>
                          <ul className="dropdown-menu">
                            <li>
                              <a href="#">Sub Item 1</a>
                            </li>
                            <li>
                              <a href="#">Sub Item 2</a>
                            </li>
                            <li className="disabled">
                              <a className="disabled" href="#">
                                Disabled item
                              </a>
                            </li>
                            <li>
                              <a href="#">Sub Item 3</a>
                            </li>
                            <li>
                              <a href="#">Sub Item 4</a>
                            </li>
                            <li>
                              <a href="#">Sub Item 5</a>
                            </li>
                            <li>
                              <a href="#">Sub Item 6</a>
                            </li>
                          </ul>
                        </li>
                        <li>
                          <a href="fleet.html">Luxury Sedans</a>
                        </li>
                        <li>
                          <a href="fleet.html">Limousine</a>
                        </li>
                        <li>
                          <a href="fleet.html">Sport Car</a>
                        </li>
                        <li>
                          <a href="fleet.html">SUV</a>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <a href="fleet.html">Mini bus</a>
                    </li>
                    <li>
                      <a href="fleet.html">Motobikes</a>
                    </li>
                    <li>
                      <a href="fleet.html">Yachts</a>
                    </li>
                    <li>
                      <a href="fleet.html">Airplane</a>
                    </li>
                    <li>
                      <a href="fleet.html">Helicopter</a>
                    </li>
                  </ul>
                </li>
                <li>
                  <Link to="/services" data-hover="Services">
                    Services{" "}
                    <i className="icon-arrow-down-sign-to-navigate"></i>
                  </Link>
                  <ul className="sub-menu dropdown-menu">
                    <li>
                      <Link to="/servicespost">24 Hour Airport Services</Link>
                    </li>
                    <li>
                      <Link to="/services">Business Travel</Link>
                    </li>
                    <li>
                      <Link to="/services">Corporate</Link>
                    </li>
                    <li>
                      <Link to="/services">Meetings &#38; Events</Link>
                    </li>
                    <li>
                      <Link to="/services">Private Tours</Link>
                    </li>
                    <li>
                      <Link to="/services">To My Door</Link>
                    </li>
                    <li>
                      <Link to="/services">Chauffeur Service</Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <Link to="/rates" data-hover="Rates">
                    Rates
                  </Link>
                </li>
                <li>
                  <Link to="/drivers" data-hover="Our drivers">
                    Our drivers
                  </Link>
                </li>
                <li>
                  <a href="tipstesti.html" data-hover="Testimonials">
                    Tips
                  </a>
                </li>
                <li>
                  <a href="blog.html" data-hover="Blog">
                    Blog <i className="icon-arrow-down-sign-to-navigate"></i>
                  </a>
                  <ul className="sub-menu dropdown-menu">
                    <li>
                      <a href="blog.html">Blog list</a>
                    </li>
                    <li>
                      <a href="blog-masonry.html">Masonry layout</a>
                    </li>
                    <li>
                      <a href="single-post.html">Single Post</a>
                    </li>
                    <li>
                      <a href="typography.html">Typography</a>
                    </li>
                  </ul>
                </li>
                <li>
                  <a href="contacts.html" data-hover="Contacts">
                    Contacts
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
