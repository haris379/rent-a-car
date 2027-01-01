import React from 'react'

const Footer = () => {
  return (
      <>
          <footer className="site-footer">
              <section className="site-footer__top-panel">
                  <div className="container">
                      <div className="row">
                          <div className="col-xs-12 col-sm-4">
                              <div className="top-panel__info">
                                  <i className="icon-Cancellation"></i>
                                  <strong>Free cancellation</strong>
                              </div>
                          </div>
                          <div className="col-xs-12 col-sm-4">
                              <div className="top-panel__info">
                                  <i className="icon-commerce"></i>
                                  <strong>No credit card fees</strong>
                              </div>
                          </div>
                          <div className="col-xs-12 col-sm-4">
                              <div className="top-panel__info">
                                  <i className="icon-phone"></i>
                                  <strong>24/7 Call Center</strong>
                              </div>
                          </div>
                      </div>
                  </div>
              </section>
              <section className="box-elements">
                  <div className="container">
                      <div className="row">
                          <div className="col-xs-12 col-sm-6 col-md-12 col-lg-3">
                              <figure className="footer_logo"><a href="#"><span><em>Celebrating</em>25<strong>YEARS</strong></span><i className="icon-111"></i></a></figure>
                          </div>
                          <div className="col-xs-12 col-sm-6 col-md-4 col-lg-3">
                              <h5>Company</h5>
                              <ul className="footer-list">
                                  <li><a href="about.html">About us</a></li>
                                  <li><a href="blog-masonry.html">News</a></li>
                                  <li><a href="#">Emergency Contacts</a></li>
                                  <li><a href="contacts.html">Contact</a></li>
                              </ul>
                          </div>
                          <div className="col-xs-12 col-sm-6 col-md-4 col-lg-3">
                              <h5>Customer Services</h5>
                              <ul className="footer-list">
                                  <li><a href="blog.html">Blog</a></li>
                                  <li><a href="#">FAQs</a></li>
                                  <li><a href="#">Help renting a car</a></li>
                                  <li><a href="#">Terms and Conditions</a></li>
                              </ul>
                          </div>
                          <div className="col-xs-12 col-sm-6 col-md-4 col-lg-3">
                              <div className="contact-info">
                                  <span className="phone_number"><i className="icon-telephone"></i> 1-800-123-4567</span>

                                  <span className="location_info">
                                      <i className="icon-placeholder-for-map"></i>
                                      <em>The Company Name Inc.</em>
                                      <em>9870 St Vincent Place,</em>
                                      <em>Glasgow, DC 45 Fr 45.</em> </span>
                              </div>
                          </div>
                      </div>
                  </div>
              </section>
              <section className="site-footer__bottom-panel">
                  <div className="container">
                      <div className="row">
                          <div className="col-xs-12 col-md-6">
                              <div className="copyright">&copy; 2017 | <a href="#">Privacy Policy</a> | <a href="#">Rental policy</a></div>
                          </div>
                          <div className="col-xs-12 col-md-6">
                              <div className="social-list">
                                  <ul className="social-list__icons">
                                      <li><a target="_blank" href="https://www.facebook.com/Tonytemplates/?ref=hl"><i className="icon-facebook-logo"></i></a></li>
                                      <li><a target="_blank" href="https://twitter.com/tonytemplates/"><i className="icon-twitter-letter-logo"></i></a></li>
                                      <li><a target="_blank" href="https://plus.google.com/"><i className="icon-google-plus"></i></a></li>
                                      <li><a target="_blank" href="https://www.linkedin.com/uas/login?"><i className="icon-linkedin-logo"></i></a></li>
                                  </ul>
                              </div>
                          </div>
                      </div>
                  </div>
              </section>

              <a href="#" className="scrollup"><i className="icon-arrow-down-sign-to-navigate"></i></a>

          </footer>

          <div className="remodal" data-remodal-id="modal">
              <a data-remodal-action="close" className="remodal-close"></a>
             
              <form className="order-details-form" id="bookingForm" name="bookingform" method="post" novalidate>
                  <div className="inner-form">
                      <h3>Order Form</h3>
                      <div className="clearfix">
                          <div id="successBooking">
                              <p>Your message was sent successfully!</p>
                          </div>
                          <div id="errorBooking">
                              <p>Something went wrong, try refreshing and submitting the form again.</p>
                          </div>
                      </div>
                      <div className="inner-form__elements">
                          <div className="inner-half">
                              <h5>New Reservation</h5>
                              <div className="location">
                                  <input type="text" id="location1" name="location" placeholder="Your pickup location"/>
                                      <i className="icon-placeholder-for-map"></i>
                              </div>
                              <div className="text-element stop-location">
                                  <a href="#" className="add" id="add-stop"><i className="icon-plus-black-symbol"></i> <span>Click here to add a stop</span></a>
                              </div>
                              <div className="location-drop-off">
                                  <input type="text" name="locationdropoff" placeholder="Enter drop-off location"/>
                                      <i className="icon-placeholder-for-map"></i>
                              </div>
                              <div className="text-element checkbox-div">
                                  <div className="wishes">
                                      <div className="box-checkbox">
                                          <input type="checkbox" name="takeback" id="checkbox-01" value="yes"/>
                                              <label for="checkbox-01">I would like the driver to wait and take me back</label>
                                      </div>
                                      <div className="box-checkbox">
                                          <input type="checkbox" name="takeback" id="checkbox-02" value="yes"/>
                                              <label for="checkbox-02">I would like to go by the hours</label>
                                      </div>
                                  </div>
                              </div>

                              <div className="inner-half__width">
                                  <div className="input-date datetimepicker-wrap">
                                      <input type="text" name="date" id="datetimepicker1" className="datetimepicker" placeholder="Pick-up date"/>
                                          <i className="icon-calendar-with-a-clock-time-tools"></i>
                                  </div>
                                  <div className="input-time">
                                      <input type="text" name="time" id="timepicker1" className="timepicker" placeholder="Pick-up time"/>
                                          <i className="icon-clock"></i>
                                  </div>
                              </div>
                              <div className="inner-half__width">
                                  <div className="input-date datetimepicker-wrap">
                                      <input type="text" name="date1" className="datetimepicker" placeholder="Drop-off date"/>
                                          <i className="icon-calendar-with-a-clock-time-tools"></i>
                                  </div>
                                  <div className="input-time">
                                      <input type="text" name="time1" className="timepicker" placeholder="Drop-off time"/>
                                          <i className="icon-clock"></i>
                                  </div>
                              </div>

                              <div className="select-vehicle">
                                  <select name="selectvehicle">
                                      <option value="Vehicle class">Vehicle class</option>
                                      <option value="2">2</option>
                                      <option value="3">3</option>
                                      <option value="4">4</option>
                                  </select>
                              </div>

                              <div className="passengers-luggage">
                                  <div className="passengers">
                                      <span>Passengers*</span>
                                      <select name="passengers">
                                          <option value="1">1</option>
                                          <option value="2">2</option>
                                          <option value="3">3</option>
                                          <option value="4">4</option>
                                      </select>
                                  </div>
                                  <div className="luggage">
                                      <span>Luggage*</span>
                                      <select name="luggage">
                                          <option value="0">0</option>
                                          <option value="2">2</option>
                                          <option value="3">3</option>
                                          <option value="4">4</option>
                                      </select>
                                  </div>
                                  <div className="carseat">
                                      <span></span>
                                      <div className="box-checkbox">
                                          <input type="checkbox" name="carseat" id="checkbox-03" value="yes"/>
                                              <label for="checkbox-03">Car Seat</label>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          <div className="inner-half">
                              <h5>Passenger's Contact Info</h5>
                              <div className="inner-half__width">
                                  <div className="first-name">
                                      <input type="text" name="firstname" placeholder="First Name*"/>
                                  </div>
                                  <div className="last-name">
                                      <input type="text" name="lastname" placeholder="Last Name*"/>
                                  </div>
                              </div>

                              <div className="inner-half__width">
                                  <div className="your-phone">
                                      <input type="tel" name="phone" placeholder="Your phone"/>
                                  </div>
                                  <div className="email">
                                      <input type="text" name="email" placeholder="E-mail"/>
                                  </div>
                              </div>
                              <div className="specialreguests">
                                  <textarea name="specialreguests" placeholder="Special Requests"></textarea>
                                  <span className="textarea-text">(Maximum characters: 250)</span>
                              </div>
                              <div className="payment">
                                  <span>Payment</span>
                                  <select name="payment">
                                      <option value="Pay with Cash">Pay with Cash</option>
                                      <option value="PayPal">PayPal</option>
                                      <option value="Visa">Visa</option>
                                      <option value="MasterCard">MasterCard</option>
                                  </select>
                              </div>
                          </div>
                      </div>
                      <button type="submit" className="btn">CONTINUE</button>
                  </div>
              </form>
             
          </div>
      </>
  )
}

export default Footer