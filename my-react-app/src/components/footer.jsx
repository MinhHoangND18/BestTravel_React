import React from "react";
//import "./Footer.css";

const Footer = () => {
  const goUrl = (url) => {
    window.location.href = url;
  };

  const openUrl = (url) => {
    window.open(url, "_blank", "width=800,height=600");
  };

  return (
    <footer id="footer">
      <div className="footer">
        <div className="container">
          <div className="row">
            {/* Logo */}
            <div className="col-xs-12 col-md-2 logo-ipad">
              <div className="company-name">
                <img
                  width="180"
                  height="28"
                  src="https://d13jio720g7qcs.cloudfront.net/assets/img/bestpricetravel-logo-28122023.svg"
                  alt="BestPrice Travel"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Trip & Social */}
            <div className="col-xs-12 col-about">
              <div className="d-mobile-follow trip-ipad">
                {/* Tripadvisor */}
                <div className="trip">
                  <a
                    className="trip-img"
                    href="https://www.tripadvisor.com/Attraction_Review-g293924-d4869921-Reviews-BestPrice_Travel-Hanoi.html"
                    rel="nofollow noopener"
                    target="_blank"
                  >
                    <img
                      width="116"
                      height="27"
                      src="https://d13jio720g7qcs.cloudfront.net/assets/icon/tripadvisor_2023.png"
                      alt="BestPrice Travel"
                      loading="lazy"
                    />
                  </a>
                  <div className="trip-review margin-top-10">
                    <img
                      className="margin-right-5 margin-top-5"
                      width="64"
                      height="12"
                      src="https://d13jio720g7qcs.cloudfront.net/assets/icon/circle.png"
                      alt="BestPrice Travel"
                      loading="lazy"
                    />
                    <p>3318 reviews</p>
                  </div>
                </div>

                {/* Trustpilot */}
                <div className="trustpilot">
                  <hr />
                  <a
                    href="https://www.trustpilot.com/review/bestpricetravel.com"
                    rel="nofollow noopener"
                    target="_blank"
                    className="flex"
                  >
                    <span>
                      <img
                        className="star-trustpilot"
                        width="17"
                        height="17"
                        src="https://d13jio720g7qcs.cloudfront.net/assets/icon/star-trustpilot.png"
                        alt="BestPrice Travel"
                        loading="lazy"
                      />
                      Trustpilot
                    </span>
                    <img
                      className="score-trustpilot"
                      width="72"
                      height="13"
                      src="https://d13jio720g7qcs.cloudfront.net/assets/icon/score-trustpilot.png"
                      alt="BestPrice Travel"
                      loading="lazy"
                    />
                  </a>
                </div>

                {/* Follow us */}
                <div className="footer-follow">
                  <hr />
                  <div className="h4-title">Follow us</div>
                  <div className="social">
                    <a
                      href="https://www.facebook.com/BestPriceTravel"
                      rel="nofollow noopener"
                      title="Facebook"
                    >
                      <i className="ico-fb ico-circle-default fb"></i>
                    </a>
                    <a
                      href="https://x.com/Bestpricevn"
                      rel="nofollow noopener"
                      title="Twitter X"
                    >
                      <i className="ico-x ico-circle-default x"></i>
                    </a>
                    <a
                      href="https://www.instagram.com/bestprice.travel/"
                      rel="nofollow noopener"
                      title="Instagram"
                    >
                      <i className="ico-itg ico-circle-default in"></i>
                    </a>
                    <a
                      href="https://www.pinterest.com/bestpricevn/"
                      rel="nofollow noopener"
                      title="Pinterest"
                    >
                      <i className="ico-pt ico-circle-default pe"></i>
                    </a>
                    <a
                      href="https://www.youtube.com/@bestpricetravel"
                      rel="nofollow noopener"
                      title="YouTube"
                    >
                      <i className="ico-ytb ico-circle-default ytb"></i>
                    </a>
                  </div>

                  <a
                    target="_blank"
                    rel="nofollow"
                    href="https://www.dmca.com/Protection/Status.aspx?ID=226b5450-b69e-4ae9-8470-360165211d4c"
                  >
                    <img
                      width="72"
                      height="34"
                      className="icon-bct icon-dmca margin-top-10"
                      alt="Logo DCMA"
                      loading="lazy"
                      src="public/images/dcma.png"
                    />
                  </a>
                </div>

                {/* Change region */}
                <div className="region-selector">
                  <hr />
                  <div className="field__label-container">
                    <label htmlFor="cb_regions" className="h4-title">
                      Change region
                    </label>
                  </div>
                  <div className="select-field">
                    <select
                      aria-label="regions"
                      id="cb_regions"
                      className="select-field__input field__input"
                    >
                      <option value="en">Global</option>
                      <option value="en-au">Australia</option>
                      <option value="en-sg">Singapore</option>
                      <option value="en-eu">Europe</option>
                      <option value="en-uk">United Kingdom</option>
                      <option value="en-us">United States</option>
                      <option value="en-ca">Canada</option>
                      <option value="en-in">Indian</option>
                      <option value="es-es">Spain</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* About links */}
              <div className="about-ipad bp-links">
                <a rel="noopener noreferrer" href="https://www.bestpricetravel.com/aboutus">About us</a>
                <a rel="nofollow noopener" href="https://www.bestpricetravel.com/aboutus/contact">Contact Us</a>
                <a rel="nofollow noopener" href="https://www.bestpricetravel.com/policy/privacy">Privacy Statement</a>
                <a rel="nofollow noopener" href="https://www.bestpricetravel.com/policy">Terms & Conditions</a>
                <a href="https://www.bestpricetravel.com/aboutus/on-the-news">In the Press</a>
                <a href="https://www.bestpricetravel.com/aboutus/newsroom">Newsroom</a>
                <a href="https://www.bestpricetravel.com/travel-guide">Travel Guide</a>
                <a href="https://www.bestpricetravel.com/aboutus/careers">Careers</a>
                <a rel="nofollow noopener" href="https://www.bestpricetravel.com/payment-method">Payment Method</a>
                <a rel="nofollow noopener" href="https://www.bestpricetravel.com/bpg-foundation">BPG Foundation</a>
                <a rel="nofollow noopener" href="https://www.bestpricetravel.com/sitemap">Sitemap</a>
              </div>
            </div>

            {/* Contact */}
            <div className="col-xs-12 col-md-5 footer-contact contact-ipad">
              <div className="h3-title">Contact Information</div>
              <div className="contact-email">
                <span
                  onClick={() => goUrl("mailto:sales@bestpricetravel.com")}
                  className="bpt-email"
                >
                  <i className="ico-mail-open"></i>
                  sales@bestpricetravel.com
                </span>
                <span
                  onClick={() => goUrl("tel:+84904699428")}
                  className="bpt-hotline"
                >
                  <i className="ico-phone"></i>
                  +84 904-699-428
                </span>
              </div>
              <ul className="list-unstyled address margin-top-20 font-14">
                <li>
                  <b>Hanoi, Vietnam: </b>
                  57 Tran Quoc Toan Street, Cua Nam Ward, Hanoi, Vietnam
                  <span
                    className="color-blue"
                    onClick={() =>
                      openUrl("https://maps.app.goo.gl/u4vTgq3SKZ9zuzbC8")
                    }
                  >
                    (View map)
                  </span>
                </li>
                <li>
                  <b>Ho Chi Minh, Vietnam: </b>
                  21 Bui Thi Xuan Street, Ben Thanh Ward, Ho Chi Minh, Vietnam
                  <span
                    className="color-blue"
                    onClick={() =>
                      openUrl("https://maps.app.goo.gl/YMxEg4DmPks96rH26")
                    }
                  >
                    (View map)
                  </span>
                </li>
                <li>
                  <b>Bangkok, Thailand: </b>
                  314/1, 3rd Floor, Rama 9 Soi 17, Rama9 Road, Bangkapi,
                  Huaykwang, Bangkok
                  <span
                    className="color-blue"
                    onClick={() =>
                      openUrl(
                        "https://www.google.com/maps/search/322,+4th+Floor,+Rama+5+road,+Suanchitlada+Sub-district,+Dusit+District,+Bangkok"
                      )
                    }
                  >
                    (View map)
                  </span>
                </li>
                <li>
                  <b>Siem Reap, Cambodia: </b>
                  #0107, Wat Bor Road, Wat Bor Village, Sangkat Sala Kamreuk,
                  Siem Reap, Cambodia
                  <span
                    className="color-blue"
                    onClick={() =>
                      openUrl("https://maps.app.goo.gl/z5nbomAuVxL8RVoS8")
                    }
                  >
                    (View map)
                  </span>
                </li>
                <li>
                  <b>Sydney, Australia: </b>
                  Suite 20.01 68 Pitt Street, Sydney NSW 2000, Australia
                  <span
                    className="color-blue"
                    onClick={() =>
                      openUrl("https://maps.app.goo.gl/eYrD65piuWMydKnNA")
                    }
                  >
                    (View map)
                  </span>
                </li>
                <li>
                  <b>California, USA: </b>
                  3rd & 5th Floor, 718 South Hill Street, Los Angeles,
                  California 90014, United States
                  <span
                    className="color-blue"
                    onClick={() =>
                      openUrl("https://maps.app.goo.gl/iMe3VtDsb2YPo6wg8")
                    }
                  >
                    (View map)
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom footer */}
      <div className="footer-bottom">
        <div className="container">
          <div className="text-left font-16">
            <b>Our Rewards & Achievements</b>
          </div>
          <div className="achievement">
            <div
              className="ct"
              onClick={() =>
                openUrl(
                  "https://www.tripadvisor.com/Attraction_Review-g293924-d4869921-Reviews-BestPrice_Travel-Hanoi.html"
                )
              }
              style={{ cursor: "pointer" }}
            >
              <img
                width="48"
                height="49"
                src="https://d13jio720g7qcs.cloudfront.net/assets/icon/trip_black.png"
                alt="Tripadvisor"
                loading="lazy"
              />
              <span>Tripadvisor traveller choice</span>
            </div>
            <div className="ct">
              <img
                className="margin-right-5"
                width="50"
                height="37"
                src="https://d13jio720g7qcs.cloudfront.net/assets/icon/top-10-traveller-choice.png"
                alt="Top 10 traveller choice"
                loading="lazy"
              />
              <span style={{ whiteSpace: "nowrap" }}>
                Top 10
                <br />
                traveller choice
              </span>
            </div>
            <div className="ct">
              <img
                className="margin-right-5"
                width="55"
                height="37"
                src="https://d13jio720g7qcs.cloudfront.net/assets/icon/top-10-famous-brand.png"
                alt="Top 10 famous brand"
                loading="lazy"
              />
              <span>
                Top 10
                <br />
                famous brand
              </span>
            </div>
            <div className="ct">
              <img
                width="107"
                height="42"
                src="https://d13jio720g7qcs.cloudfront.net/assets/icon/hiep_hoi_lu_hanh_vietnam.png"
                alt="hiep hoi lu hanh vietnam"
                loading="lazy"
              />
            </div>
            <div className="ct">
              <img
                width="152"
                height="46"
                src="https://d13jio720g7qcs.cloudfront.net/assets/icon/hiep_hoi_du_lich_vietnam.png"
                alt="hiep hoi du lich vietnam"
                loading="lazy"
              />
            </div>
            <div className="ct" style={{ border: "none" }}></div>
          </div>

          {/* License */}
          <div className="row">
            <div className="col-md-8 col-xs-12 col-text">
              <span className="font-14">
                Business license no: 0104679428 - Issued date: 26/05/2010 -
                Issued by: Investment Planning Department Hanoi
              </span>
              <span className="font-14">
                Tour Operator License no: 01-1794/2022/SDL-GPLHND
              </span>
            </div>
            <div className="col-md-4 col-xs-12 col-img" style={{ margin: "15px 0px 0px " , padding: "0px 15px", textAlign: "right" }}>
              <img
                width="210"
                height="31"
                src="https://d13jio720g7qcs.cloudfront.net/assets/icon/ATM.png"
                alt="Payment Method"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
