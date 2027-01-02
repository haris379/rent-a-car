import Footer from "../Components/Footer";
import Header from "../Components/Header";

const SinglePost = () => {
  return (
    <>
      <Header />
      <main id="page-content">
        <div className="breadcrumbs">
          <div className="container">
            <div className="row">
              <div className="col-xs-12">
                <div className="breadcrumbs__title">Blog Single Post</div>
                <div className="breadcrumbs__items">
                  <div className="breadcrumbs__wrap">
                    <div className="breadcrumbs__item">
                      <a href="index-2.html" className="breadcrumbs__item-link">
                        Home
                      </a>{" "}
                      <span>/</span>{" "}
                      <a
                        href="single-post.html"
                        className="breadcrumbs__item-link"
                      >
                        Single post
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="row">
            <div className="col-xs-12 col-md-8 col-lg-9 post-single">
              <article className="post-list__item format-standart">
                <figure className="thumbnail post-list__thumbnail">
                  <a href="single-post.html">
                    <img src="assets/images/blog-post-img-1.jpg" alt="" />
                  </a>
                </figure>
                <div className="post-list__item-content">
                  <header className="post-list__item-header">
                    <div className="post-list__item-meta post-block_meta">
                      <span className="date">
                        <i className="icon-clock"></i> 10 February, 2017
                      </span>
                      <a href="#" className="comment">
                        <i className="icon-social"></i> 3
                      </a>
                    </div>
                    <h3 className="post-list__item-title">
                      RentalCars's Cheap One-Way Car Rental Guide
                    </h3>
                    <span className="post-list__item-author">
                      <span>
                        <img
                          src="assets/images/author_img_2-small.png"
                          alt=""
                        />
                      </span>
                      by <a href="#">Paul Johnson</a>
                    </span>
                  </header>
                  <div className="post-list__item-desc">
                    <p>
                      Leann Rimes bought a one-way ticket on a westbound train,
                      to see how far she could go. Eventually, she might want to
                      make a return trip back east! If she's collected a lot of
                      new possessions while out west, the cheapest option might
                      be a one-way rental vehicle, where she rents a car at one
                      location and returns at another. One-way rentals are
                      fairly prevalent in the rental car industry.
                    </p>
                    <blockquote className="post-format-quote">
                      <p>
                        A search for a one-way rental at is almost identical to
                        searching for a round-trip rental. The only difference
                        is selecting the option to Return at a different
                        location. Looking for a Fort Lauderdale Airport to
                        Orlando International Airport rental? That's a breeze
                        when requesting an quote - simply select the Pick-up
                        Location and then opt for a Different Drop-off Location.
                      </p>
                    </blockquote>
                    <p>
                      One-way rentals are fairly prevalent in the rental car
                      industry. Although once uncommon, almost all rental car
                      companies are now equipped to handle one-way rentals! In
                      fact, approximately one-eighth of all rentals are booked
                      as one-ways!
                    </p>
                    <p>
                      Whether the reason is planned (such as a college student
                      moving away with a number of possessions) or unplanned
                      (such as a flight cancellation), there are many reasons to
                      contemplate a one-way rental and we're always happy to
                      help!
                    </p>
                  </div>
                  <footer className="post-list__item-footer">
                    <ul className="list-tags">
                      <li>
                        <a href="#">Car</a>
                      </li>
                      <li>
                        <a href="#">Rentals</a>
                      </li>
                      <li>
                        <a href="#">Mobile App</a>
                      </li>
                    </ul>
                    <div className="social-list">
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
                          <a
                            target="_blank"
                            href="https://twitter.com/tonytemplates/"
                          >
                            <i className="icon-twitter-letter-logo"></i>
                          </a>
                        </li>
                        <li>
                          <a target="_blank" href="https://plus.google.com/">
                            <i className="icon-google-plus"></i>
                          </a>
                        </li>
                        <li>
                          <a
                            target="_blank"
                            href="https://www.linkedin.com/uas/login?"
                          >
                            <i className="icon-linkedin-logo"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </footer>
                </div>
              </article>
              <article className="comments-area">
                <h3>Comments</h3>
                <ol className="comment-list">
                  <li className="comment">
                    <span className="avatar"></span>
                    <div className="info-comment">
                      <span className="author">Paul Johnson</span>
                      <span className="date">
                        <i className="icon-clock"></i> 10 February, 2017
                      </span>
                      <p className="desc">
                        One-way rentals are fairly prevalent in the rental car
                        industry. Although once uncommon, almost all rental car
                        companies are now equipped to handle one-way rentals! In
                        fact, approximately one-eighth of all rentals are booked
                        as one-ways!
                      </p>
                    </div>
                  </li>
                  <li className="comment reply">
                    <span className="avatar"></span>
                    <div className="info-comment">
                      <span className="author">Paul Johnson</span>
                      <span className="date">
                        <i className="icon-clock"></i> 10 February, 2017
                      </span>
                      <p className="desc">
                        One-way rentals are fairly prevalent in the rental car
                        industry. Although once uncommon, almost all rental car
                        companies are now equipped to handle one-way rentals! In
                        fact, approximately one-eighth of all rentals are booked
                        as one-ways!
                      </p>
                    </div>
                  </li>
                </ol>
              </article>
              <h3>Leave a Comment</h3>
              <form
                id="commentForm"
                className="contact-form comment-form"
                name="commentform"
                method="post"
                novalidate="novalidate"
              >
                <div className="input-wrapper">
                  <label></label>
                  <input
                    type="text"
                    className="input-custom input-full"
                    name="name"
                    placeholder="First name"
                  />
                </div>
                <div className="input-wrapper">
                  <label></label>
                  <input
                    type="text"
                    className="input-custom input-full"
                    name="lastname"
                    placeholder="Last name"
                  />
                </div>
                <div className="input-wrapper">
                  <input
                    type="text"
                    className="input-custom input-full"
                    name="email"
                    placeholder="E-mail"
                  />
                </div>
                <div className="textarea-wrapper">
                  <textarea
                    className="textarea-custom input-full"
                    name="Comment"
                    placeholder="Comment"
                  ></textarea>
                </div>
                <button type="submit" id="submit" className="btn btn-form">
                  Place Comment
                </button>
              </form>
            </div>
            <aside className="col-xs-12 col-md-4 col-lg-3 sidebar" id="sidebar">
              <div className="sidebar-block">
                <form className="form-default">
                  <div className="tt-form-search">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search"
                    />
                    <a href="#" type="submit" className="btn">
                      GO
                    </a>
                  </div>
                </form>
              </div>
              <div className="sidebar-block">
                <h3>Archive</h3>
                <div className="calendar">
                  <div className="calendar__header">November 2017</div>
                  <table>
                    <tr>
                      <th>M</th>
                      <th>T</th>
                      <th>W</th>
                      <th>T</th>
                      <th>F</th>
                      <th>S</th>
                      <th>S</th>
                    </tr>
                    <tr>
                      <td></td>
                      <td>1</td>
                      <td>2</td>
                      <td>3</td>
                      <td>4</td>
                      <td>5</td>
                      <td>6</td>
                    </tr>
                    <tr>
                      <td>7</td>
                      <td>8</td>
                      <td>9</td>
                      <td>10</td>
                      <td>11</td>
                      <td>12</td>
                      <td>13</td>
                    </tr>
                    <tr>
                      <td>14</td>
                      <td>15</td>
                      <td>16</td>
                      <td className="selected">17</td>
                      <td>18</td>
                      <td>19</td>
                      <td>20</td>
                    </tr>
                    <tr>
                      <td>21</td>
                      <td>22</td>
                      <td>23</td>
                      <td>24</td>
                      <td>25</td>
                      <td>26</td>
                      <td>27</td>
                    </tr>
                    <tr>
                      <td>28</td>
                      <td>29</td>
                      <td>30</td>
                      <td>31</td>
                      <td></td>
                      <td></td>
                      <td></td>
                    </tr>
                  </table>
                  <div className="calendar__footer">
                    <a href="#">« Sep</a>
                  </div>
                </div>
              </div>
              <div className="sidebar-block">
                <h3>Post Categories</h3>
                <ul className="list-categories">
                  <li>
                    <a href="#">Audios</a> <span className="count">(2)</span>
                  </li>
                  <li>
                    <a href="#">Daily Inspiration</a>{" "}
                    <span className="count">(7)</span>
                  </li>
                  <li>
                    <a href="#">Freelance</a> <span className="count">(3)</span>
                  </li>
                  <li>
                    <a href="#">Links</a> <span className="count">(1)</span>
                  </li>
                  <li>
                    <a href="#">Mobile</a> <span className="count">(1)</span>
                  </li>
                  <li>
                    <a href="#">Photography </a>{" "}
                    <span className="count">(5)</span>
                  </li>
                  <li>
                    <a href="#">Quotes</a> <span className="count">(1)</span>
                  </li>
                  <li>
                    <a href="#">Resources</a> <span className="count">(3)</span>
                  </li>
                  <li>
                    <a href="#">Status</a> <span className="count">(2)</span>
                  </li>
                </ul>
              </div>
              <div className="sidebar-block">
                <h3>Popular tags</h3>
                <ul className="list-tags">
                  <li>
                    <a href="#">Car</a>
                  </li>
                  <li>
                    <a href="#">Rentals</a>
                  </li>
                  <li>
                    <a href="#">Mobile App</a>
                  </li>
                  <li>
                    <a href="#">Cheap Rental Cars</a>
                  </li>
                  <li>
                    <a href="#">Thrifty</a>
                  </li>
                  <li>
                    <a href="#">Online Booking</a>
                  </li>
                  <li>
                    <a href="#">Airport Rentals</a>
                  </li>
                  <li>
                    <a href="#">Rental Rates</a>
                  </li>
                  <li>
                    <a href="#">Auto</a>
                  </li>
                </ul>
              </div>
              <div className="sidebar-block">
                <h3>Featured Posts</h3>
                <div className="post-block">
                  <figure className="thumbnail">
                    <a href="single-post.html">
                      <img src="assets/images/post-thumb_small-1.jpg" alt="" />
                    </a>
                  </figure>
                  <div className="post-block__content">
                    <div className="post-block_meta">
                      <span className="date">
                        <i className="icon-clock"></i> 10 February, 2017
                      </span>
                      <a href="#" className="comment">
                        <i className="icon-social"></i> 3
                      </a>
                    </div>
                    <h4>International Airport Car Rental Guide</h4>
                  </div>
                </div>
                <div className="post-block">
                  <figure className="thumbnail">
                    <a href="single-post.html">
                      <img src="assets/images/post-thumb_small-2.jpg" alt="" />
                    </a>
                  </figure>
                  <div className="post-block__content">
                    <div className="post-block_meta">
                      <span className="date">
                        <i className="icon-clock"></i> 10 February, 2017
                      </span>
                      <a href="#" className="comment">
                        <i className="icon-social"></i> 3
                      </a>
                    </div>
                    <h4>Tampa Airport Rental Car Facility Delayed</h4>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default SinglePost;
