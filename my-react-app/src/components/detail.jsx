import React, { useState, useEffect  } from 'react';
import { useParams, useLocation } from 'react-router-dom';

// import '../assets/css/breadcrumbs.css';
// import '../assets/css/tour_slider.css';
import '../assets/css/TabDetails.css';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const Detail = () => {

  const [activeTab, setActiveTab] = useState("h_tour_overview");
  const [isSticky] = useState(false);
  const breadcrumbs = [
    { title: 'Vietnam Tours', href: 'https://www.bestpricetravel.com/vietnam-tours' },
    { title: ' Highlight Tours', href: 'https://www.bestpricetravel.com/vietnam-tours/highlight-tours' },
  ];

  const images = [
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/66cd3179db719.jpg',
      alt: 'Highlights Of Vietnam From North To South 12 Days',
      caption: 'Highlights Of Vietnam From North To South 12 Days',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/665e933b9dd26.jpg',
      alt: 'Day 1 Hanoi Arrival',
      caption: 'Day 1 Hanoi Arrival',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65e00050a85fd.jpg',
      alt: 'Day 1 Explore Vietnamese Cuisine In Hanoi Foodie Tour',
      caption: 'Day 1 Explore Vietnamese Cuisine In Hanoi Foodie Tour',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dffc8108b66.jpg',
      alt: 'Day 1 Wander Around Hanoi Old Quarter',
      caption: 'Day 1 Wander Around Hanoi Old Quarter',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/665e9352e8692.jpg',
      alt: 'Day 2 The Sacred Ho Chi Minh Mausoleum',
      caption: 'Day 2 The Sacred Ho Chi Minh Mausoleum',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dff9818d4a7.jpg',
      alt: "Day 2 One Pillar Pagoda One Of Vietnam's Most Iconic Temples",
      caption: "Day 2 One Pillar Pagoda One Of Vietnam's Most Iconic Temples",
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/665e93e396670.jpg',
      alt: 'Day 2 Haven Of Peace Tran Quoc Pagoda',
      caption: 'Day 2 Haven Of Peace Tran Quoc Pagoda',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dff9818d4a8.jpg',
      alt: 'Day 2 Tran Quoc Pagoda Is The Oldest Pagoda In The City',
      caption: 'Day 2 Tran Quoc Pagoda Is The Oldest Pagoda In The City',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/665e93a00b171.jpg',
      alt: 'Day 2 Captivate The Grandeur Thang Long Imperial Citadel',
      caption: 'Day 2 Captivate The Grandeur Thang Long Imperial Citadel',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dffc8108b63.jpg',
      alt: 'Day 3 The Exceptional Scenic Beauty Of Halong Bay',
      caption: 'Day 3 The Exceptional Scenic Beauty Of Halong Bay',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dff9818d4a9.jpg',
      alt: 'Day 3 Enjoy A Drink On Sundeck In The Afternoon',
      caption: 'Day 3 Enjoy A Drink On Sundeck In The Afternoon',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dff9818d4aa.jpg',
      alt: 'Day 3 Participate In Various Activities In The Water',
      caption: 'Day 3 Participate In Various Activities In The Water',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/665e941948a4d.jpg',
      alt: 'Day 4 The Charming Ha Long Bay Cave',
      caption: 'Day 4 The Charming Ha Long Bay Cave',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dff9818d4ab.jpg',
      alt: 'Day 4 Explore Some Famous Mysterious Caves In Halong Bay',
      caption: 'Day 4 Explore Some Famous Mysterious Caves In Halong Bay',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dffc8108b64.jpg',
      alt: 'Day 5 Hoi An Ancient Town A UNESCO World Cultural Heritage Site Since 1999',
      caption: 'Day 5 Hoi An Ancient Town A UNESCO World Cultural Heritage Site Since 1999',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/665e943020f9a.jpg',
      alt: 'Day 5 Marvel At The Beauty Of Hoi An Ancient Town',
      caption: 'Day 5 Marvel At The Beauty Of Hoi An Ancient Town',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dff9818d4ac.jpg',
      alt: 'Day 6 Tourist At The Japanese Covered Bridge',
      caption: 'Day 6 Tourist At The Japanese Covered Bridge',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/665e9455837ef.jpg',
      alt: 'Day 6 Stroll Through The Streets Of Hoi An',
      caption: 'Day 6 Stroll Through The Streets Of Hoi An',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dff9818d4ad.jpg',
      alt: 'Day 7 Join A Hue Street Food Tour',
      caption: 'Day 7 Join A Hue Street Food Tour',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/665e9374d1a82.jpg',
      alt: 'Day 7 Discover Splendid Lang Co Beach',
      caption: 'Day 7 Discover Splendid Lang Co Beach',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dffc8108b60.jpg',
      alt: 'Day 8 Thien Mu Pagoda The Unofficial Symbol Of The City',
      caption: 'Day 8 Thien Mu Pagoda The Unofficial Symbol Of The City',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/665e93cecaa3f.jpg',
      alt: 'Day 8 Back To The Past In Hue Imperial Citadel',
      caption: 'Day 8 Back To The Past In Hue Imperial Citadel',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dffc8108b5e.jpg',
      alt: 'Day 8 The Imperial Citadel The Former Capital During The Nguyễn Dynasty',
      caption: 'Day 8 The Imperial Citadel The Former Capital During The Nguyễn Dynasty',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dffc8108b61.jpg',
      alt: 'Day 9 Ho Chi Minh Arrival',
      caption: 'Day 9 Ho Chi Minh Arrival',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/665e948baa93d.jpg',
      alt: 'Day 9 Explore The City That Never Sleep',
      caption: 'Day 9 Explore The City That Never Sleep',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dffc8108b62.jpg',
      alt: 'Day 10 Start Your Adventure At Cu Chi Tunnels',
      caption: 'Day 10 Start Your Adventure At Cu Chi Tunnels',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/665e949e41e3b.jpg',
      alt: "Day 10 Tunnel's Construction Introduction",
      caption: "Day 10 Tunnel's Construction Introduction",
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/665e93b5cb5dc.jpg',
      alt: 'Day 10 Witness Of History Independence Palace',
      caption: 'Day 10 Witness Of History Independence Palace',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dff9818d4a2.jpg',
      alt: 'Day 10 Take Pictures With The Independence Palace',
      caption: 'Day 10 Take Pictures With The Independence Palace',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dff9818d4a6.jpg',
      alt: 'Day 10 American F5A Jet Fighter At The War Remnants Museum',
      caption: 'Day 10 American F5A Jet Fighter At The War Remnants Museum',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/665e94bf55918.jpg',
      alt: 'Day 11 Get To The Rural Area In Mekong Delta',
      caption: 'Day 11 Get To The Rural Area In Mekong Delta',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dff9818d4a5.jpg',
      alt: 'Day 11 Try A Delicious Local Lunch',
      caption: 'Day 11 Try A Delicious Local Lunch',
    },
    {
      src: 'https://d13jio720g7qcs.cloudfront.net/images/tours/800_450/65dff9818d4a4.jpg',
      alt: 'Day 11 Admire The Serene Beauty Of Mekong Delta',
      caption: 'Day 11 Admire The Serene Beauty Of Mekong Delta',
    },
  ];

  const params = useParams(); // Sử dụng useParams đúng cách
  const location = useLocation();
  // const { id } = useParams();

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    // prevArrow: <CustomPrevArrow />, 
    // nextArrow: <CustomNextArrow />,
    adaptiveHeight: false,
  };

   // Component nút prev tùy chỉnh
  const CustomPrevArrow = (props) => {
    const { className, style, onClick } = props;
    return (
      <div
        className={`${className} custom-arrow prev-arrow`}
        style={{ ...style, display: 'block', left: '10px' }}
        onClick={onClick}
      >
        <i className="fas fa-chevron-left" />
      </div>
    );
  };

  const CustomNextArrow = (props) => {
    const { className, style, onClick } = props;
    return (
      <div
        className={`${className} custom-arrow next-arrow`}
        style={{ ...style, display: 'block', right: '10px' }}
        onClick={onClick}
      >
        <i className="fas fa-chevron-right" />
      </div>
    );
  };  

  const modalSliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    adaptiveHeight: true,
  };
   // State for departure modal table year
   const [showDepartureModal, setShowDepartureModal] = useState(false);
   const [activeYear, setActiveYear] = useState('2025'); // Khai báo activeYear với giá trị mặc định

    const handleTableDepartureYear = (year) => {
    setActiveYear(year);
  };
  const vote_answer = (answerId) => {
        console.log(`Vote for answer ID: ${answerId}`);

    };

   const show_more_questions = () => {
       console.log('Show more questions');
     };

  const sections = [
  { id: "h_tour_overview", label: "Overview" },
  { id: "h_tour_itinerary", label: "Itinerary" },
  { id: "h_tour_inclusion", label: "Inclusion" },
  { id: "h_tour_rate", label: "Price" },
  { id: "h_tab_reviews", label: "Reviews" },
  { id: "h_qa", label: "Q&As" },
];

  useEffect(() => {
  const tab = document.getElementById("tab-details");
  const nav = document.querySelector(".nav-details");

  if (!tab || !nav) return;

  const handleScroll = () => {
    const triggerOffset = nav.offsetTop; // dùng nav để tính điểm bắt đầu sticky
    if (window.scrollY >= triggerOffset) {
      nav.classList.add("sticky");
    } else {
      nav.classList.remove("sticky");
    }
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);


  const handleClick = (id) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -60; // bù chiều cao taskbar
      const y =
        el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };
  return (
    <div className="detail-page">
      {/* Breadcrumb Section */}
      <nav className="container breadcrumb-on-top mx-auto py-4">
        <ol className="breadcrumb flex space-x-2 text-sm text-gray-600">
          {breadcrumbs.map((crumb, index) => (
            <li key={index} className="flex items-center">
              <a
                href={crumb.href}
                title={crumb.title}
                className="hover:text-blue-600 transition-colors"
              >
                {crumb.title}
              </a>
              {index < breadcrumbs.length - 1 && (
                <span className="mx-2"></span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      {/* Tour Detail Container */}
      <div className="container container-v2 tour_detail">
        <h1 className="d-laptop">Highlights of Vietnam from North to South 12 days</h1>

        {/* Review and Price for Laptop */}
        <div className="tour-detail-review-price d-laptop margin-bottom-30">
          <div className="tour-detail-review">
            <div className="row-review">
              <span className="review-score bg-choice">9.4</span>
              <span className="review-lang text-choice">Excellent</span>
              <span className="space">&nbsp;-&nbsp;</span>
              <span className="review-number">157 reviews</span>
            </div>
          </div>
          <div className="tour_detail__header__right__price tour-ids price-block" data-id="300">
            <div className="t-price-tag-300">
              <span className="t-from margin-right-5">from</span>
              <span className="t-us margin-right-5">
                <span className="font-size-13">USD</span>
              </span>
              <span className="margin-right-5 price-origin t-origin-300">$1224</span>
              <span className="t-pr-fr">
                <span className="price-from t-from-300">$955</span> /pax
              </span>
            </div>
          </div>
        </div>

        {/* Tour Header */}
        <div className="tour_detail__header">
           <div className="tour_detail__header__left">
            <section className="tour-slider">
              <div className="fotorama fotorama-tour-detail" style={{ width: '900px', maxWidth: '100%' }}>
                <Slider {...sliderSettings}>
                  {images.map((img, index) => (
                    <div key={index} className="slick-slide-container">
                      <img
                        alt={img.alt}
                        src={img.src}
                        style={{width:'800px', margin: '0 auto', display: 'block' }}
                      />
                      <div className="play-button">
                        <i className="fas fa-play" />
                      </div>
                    </div>
                  ))}
                </Slider>
              </div>
              <div data-toggle="modal" data-target="#photo_detail_modal" className="count-img">
                33 <i className="ico-camera"></i>
              </div>
            </section>
          </div>

          {/* Modal for Photo Details */}
          <div className="modal modal-photo fade" id="photo_detail_modal" tabIndex="-1" role="dialog" aria-hidden="true">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-body text-center">
                  <div id="slider_6899626350638" className="gallery-popup">
                    <div className="slider-tour">
                      <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                        <span className="ico-x"></span>
                      </button>
                      <div className="slider-tour-btn">
                        <Slider {...modalSliderSettings}>
                          {images.map((img, index) => (
                            <div key={index} className="img-mobile">
                              <img src={img.src} alt={img.alt} loading="lazy" />
                              <div className="caption">
                                <div className="caption-title">{img.caption}</div>
                              </div>
                            </div>
                          ))}
                        </Slider>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Title, Review, Price */}
          <div className="d-mobile margin-top-20 margin-bottom-10 padding-left-15 padding-right-15">
            <div className="h1">Highlights of Vietnam from North to South 12 days</div>
            <div className="tour-detail-review">
              <div className="row-review">
                <span className="review-score bg-choice">9.4</span>
                <span className="review-lang text-choice">Excellent</span>
                <span className="space">&nbsp;-&nbsp;</span>
                <span className="review-number">157 reviews</span>
              </div>
            </div>
            <div className="tour_detail__header__right__price tour-ids price-block d-mobile" data-id="300">
              <div className="t-price-tag-300">
                <span className="t-from margin-right-5">from</span>
                <span className="t-us margin-right-5">
                  <span className="font-size-13">USD</span>
                </span>
                <span className="margin-right-5 price-origin t-origin-300">$1224</span>
                <span className="t-pr-fr">
                  <span className="price-from t-from-300">$955</span> /pax
                </span>
              </div>
            </div>
          </div>

          {/* Right Header Info */}
          <div className="tour_detail__header__right">
            <div className="tour_detail__header__right__info" style={{ height: '540px' }}>
              <div className="info-tour">
                <div className="item">
                  <i className="ico-carbon-time"></i>
                  <label>Duration :</label>
                  <span>12 days</span>
                </div>
                <div className="item">
                  <i className="ico-travel"></i>
                  <label>Places:</label>
                  <span>Hanoi - Halong Bay - Hoi An - Hue - Ho Chi Minh City - Cu Chi Tunnels - Mekong Delta</span>
                </div>
                <div className="item">
                  <i className="ico-meals"></i>
                  <label>Meals:</label>
                  <span>11 Breakfasts, 4 Lunches, 1 Brunch, 1 Dinner</span>
                </div>
                <div className="item">
                  <i className="ico-group-size"></i>
                  <label>Group size:</label>
                  <span>Min 1, Max 12</span>
                </div>
              </div>
              <div className="tour_detail__header__right__promotion">
                <ul className="list-unstyled">
                  <li>
                    <span className="ico-f-tag margin-right-5"></span>
                    <span
                      className="text-special pro-offer-note"
                      data-target="#pro_cnt_5501_1754882659"
                      data-placement="top"
                      data-class="pop-promotion"
                      data-modal-class="modal-promotion"
                      data-icon="icon-promotion.png"
                      data-title="Golden Day Special"
                      data-pop="1"
                    >
                      Golden Day Special »
                    </span>
                  </li>
                  <li
                    className="deals-gift"
                    data-target="#gif_cnt_2162_1754882659"
                    data-ico-theme="ico-gift ico-circle-default"
                    data-class="pop-promotion pop-gif"
                    data-modal-class="modal-promotion pop-gif"
                    data-placement="top"
                    data-title="Enjoy a $20 dinner gift voucher per guest in Hanoi"
                    data-pop="1"
                  >
                    <span className="ico-gift"></span>  Enjoy a Cultural Welcome Dinner!
                  </li>
                </ul>
                {/* Hidden content for promotions */}
                <div id="gif_cnt_2162_1754882659" style={{ display: 'none' }}>
                  <div className="modal-promotion__header">
                    <p>You will get the voucher for dinner in Hanoi value 20 USD/person.</p>
                  </div>
                  <div className="modal-promotion__content">Enjoy a $20 dinner gift voucher per guest in Hanoi</div>
                </div>
                <div id="pro_cnt_5501_1754882659" style={{ display: 'none' }}>
                  <div className="modal-promotion__header">
                    Departure date in <b>2025: Aug: 21 | Sep: 06, 18, 27 | Oct: 15 | Dec: 04, 09</b>
                    <span className="modal-promotion__header__sub">Expired on 15 Aug 2025</span>
                  </div>
                  <div className="modal-promotion__content">
                    <div>
                      <p>Golden Day Special Deals 22% OFF.</p>
                      <p>Choose a gift:</p>
                      <ul>
                        <li>Free Hoi An Memory Show Ticket (Hi-Class)</li>
                        <li>Free a Welcome Dinner in Hanoi</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div className="label-book text-center">
                <i className="ico-check-s"></i>
                <span>Book with Flexibility</span>
              </div>
              <div className="d-flex">
                <div className="tour_detail__header__right__wishlist">
                  <span
                    data-fav="0"
                    id="fv_Tours_300"
                    data-id="Tours_300"
                    className="btn-favourite"
                    style={{ cursor: 'pointer' }}
                    // onclick would be handled in React with onClick
                  >
                    <span className="ico-heart"></span>
                  </span>
                </div>
                <button
                  className="btn btn-lg btn-block btn-orange"
                  onClick={() => window.location.href = 'https://www.bestpricetravel.com/inquiring?t=highlights-of-vietnam-12-days'}
                  rel="nofollow"
                >
                  Inquire Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

        {/* Tours-detail section */}
      <div className="container tour_detail">
          <div className="tour_detail__header tour_detail__header--mod">
            <div className="tour_detail__header__right">
              <section className="core-value core-value-1 core-value--padding-top" >
                <div className="container">
                  <div className="core-value__item">
                    <i className="ico-like-shapes"></i>
                    <div className="text-description">
                      <label style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 700 , marginBottom: '5px' }}>From 30% deposit</label>
                    </div>
                  </div>
                  <div className="core-value__item">
                    <i className="ico-money"></i>
                    <div className="text-description">
                      <label style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 700 , marginBottom: '5px' }}>Free 3 days booking hold</label>
                    </div>
                  </div>
                  <div className="core-value__item">
                    <i className="ico-heart-edit"></i>
                    <div className="text-description">
                      <label style={{ fontFamily: 'Roboto, sans-serif', fontWeight: 700 , marginBottom: '5px' }}>Free booking changes</label>
                    </div>
                  </div>
                </div>
              </section>
            </div>
            <div className="tour_detail__header__left">
              <div
                id="tab-details"
                className={`tour-tab-detail affix-top ${isSticky ? "sticky" : ""}`}
              >
                  <div className="nav-details">
                    <ul className="nav nav-tabs tab-details">
                      {sections.map((s) => (
                        <li
                          key={s.id}
                          className={activeTab === s.id ? "active" : ""}
                        >
                          <a onClick={() => handleClick(s.id)}>{s.label}</a>
                        </li>
                      ))}

                      {isSticky && (
                        <div className="pull-right hidden-xs">
                          <div className="price-block" data-id="300">
                            <button
                              rel="nofollow"
                              className="btn btn-lg btn-inquire btn-orange pull-right"
                              onClick={() =>
                                (window.location.href =
                                  "https://www.bestpricetravel.com/inquiring?t=highlights-of-vietnam-12-days")
                              }
                            >
                              Inquire Now
                            </button>
                            <div className="pull-right price-tg margin-right-20 t-price-tag-300">
                              from
                              <span className="font-size-13"> USD</span>
                              <span className="price-origin t-origin-300">$1224</span>
                              <span className="price-from t-from-300">$955</span> /pax
                            </div>
                          </div>
                        </div>
                      )}
                    </ul>
                  </div>
              </div>
              <div className="skip-menu">
                <button
                  rel="nofollow"
                  className="btn btn-lg btn-orange btn_book_tour pull-right"
                  onClick={() => window.location.href = 'https://www.bestpricetravel.com/inquiring?t=highlights-of-vietnam-12-days'}
                >
                  Inquire Now
                </button>
                <div className="pull-left">
                  <div>
                    <div className="row-review">
                      <span className="review-score bg-choice">9.4</span>
                      <span className="review-lang text-choice">Excellent</span>
                      <span className="space">&nbsp;-&nbsp;</span>
                      <span className="review-number">157 reviews</span>
                    </div>
                  </div>
                  <div className="price-tg margin-right-20 t-price-tag-300" style={{ margin: 0 }}>
                    from <span className="font-size-13">USD</span>&nbsp;
                    <span className="price-origin t-origin-300">$1224</span>&nbsp;
                    <span className="price-from t-from-300">$955</span> /pax
                  </div>
                </div>
              </div>
              <div className="tour_detail__header__left__overview margin-top-30" id="h_tour_overview">
                <div className="cruise_overview">
                  <div className="col-xs-12 col-md-6 cruise_overview__info">
                    <div>
                      <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.28409 0C3.14788 0 2.0582 0.451358 1.25478 1.25478C0.451357 2.0582 0 3.14788 0 4.28409V24.7159C0 25.8521 0.451357 26.9418 1.25478 27.7452C2.0582 28.5486 3.14788 29 4.28409 29H24.7159C25.8521 29 26.9418 28.5486 27.7452 27.7452C28.5486 26.9418 29 25.8521 29 24.7159V4.28409C29 3.14788 28.5486 2.0582 27.7452 1.25478C26.9418 0.451358 25.8521 0 24.7159 0L4.28409 0ZM1.97727 8.57214H27.0227V24.7159C27.0227 25.9893 25.9893 27.0227 24.7159 27.0227H4.28409C3.67229 27.0227 3.08554 26.7797 2.65293 26.3471C2.22031 25.9145 1.97727 25.3277 1.97727 24.7159V8.57214ZM21.4218 19.115C20.9848 19.115 20.5657 19.2886 20.2567 19.5976C19.9476 19.9066 19.774 20.3257 19.774 20.7627C19.774 21.1997 19.9476 21.6188 20.2567 21.9278C20.5657 22.2368 20.9848 22.4104 21.4218 22.4104C21.8588 22.4104 22.2779 22.2368 22.5869 21.9278C22.8959 21.6188 23.0695 21.1997 23.0695 20.7627C23.0695 20.3257 22.8959 19.9066 22.5869 19.5976C22.2779 19.2886 21.8588 19.115 21.4218 19.115ZM14.496 19.115C14.059 19.115 13.6399 19.2886 13.3309 19.5976C13.0219 19.9066 12.8483 20.3257 12.8483 20.7627C12.8483 21.1997 13.0219 21.6188 13.3309 21.9278C13.6399 22.2368 14.059 22.4104 14.496 22.4104C14.9331 22.4104 15.3522 22.2368 15.6612 21.9278C15.9702 21.6188 16.1438 21.1997 16.1438 20.7627C16.1438 20.3257 15.9702 19.9066 15.6612 19.5976C15.3522 19.2886 14.9331 19.115 14.496 19.115ZM21.4218 12.524C20.9848 12.524 20.5657 12.6976 20.2567 13.0067C19.9476 13.3157 19.774 13.7348 19.774 14.1718C19.774 14.6088 19.9476 15.0279 20.2567 15.3369C20.5657 15.6459 20.9848 15.8195 21.4218 15.8195C21.8588 15.8195 22.2779 15.6459 22.5869 15.3369C22.8959 15.0279 23.0695 14.6088 23.0695 14.1718C23.0695 13.7348 22.8959 13.3157 22.5869 13.0067C22.2779 12.6976 21.8588 12.524 21.4218 12.524ZM14.496 12.524C14.059 12.524 13.6399 12.6976 13.3309 13.0067C13.0219 13.3157 12.8483 13.7348 12.8483 14.1718C12.8483 14.6088 13.0219 15.0279 13.3309 15.3369C13.6399 15.6459 14.059 15.8195 14.496 15.8195C14.9331 15.8195 15.3522 15.6459 15.6612 15.3369C15.9702 15.0279 16.1438 14.6088 16.1438 14.1718C16.1438 13.7348 15.9702 13.3157 15.6612 13.0067C15.3522 12.6976 14.9331 12.524 14.496 12.524ZM7.569 12.524C7.132 12.524 6.71289 12.6976 6.40388 13.0067C6.09487 13.3157 5.92127 13.7348 5.92127 14.1718C5.92127 14.6088 6.09487 15.0279 6.40388 15.3369C6.71289 15.6459 7.132 15.8195 7.569 15.8195C8.006 15.8195 8.42511 15.6459 8.73412 15.3369C9.04313 15.0279 9.21673 14.6088 9.21673 14.1718C9.21673 13.7348 9.04313 13.3157 8.73412 13.0067C8.42511 12.6976 8.006 12.524 7.569 12.524ZM4.28409 1.97727H24.7159C25.3277 1.97727 25.9145 2.22031 26.3471 2.65292C26.7797 3.08554 27.0227 3.67228 27.0227 4.28409V6.59486H1.97727V4.28409C1.97727 3.67228 2.22031 3.08554 2.65293 2.65292C3.08554 2.22031 3.67229 1.97727 4.28409 1.97727Z" fill="#F47921"></path>
                      </svg>
                    </div>
                    <div>
                      <b>Departure:&nbsp;</b>
                      <b>2025:</b>
                      Aug 21, 23, 27, 30 | Sep 3, 6, 10, 13, 18, 20, 24, 27 | Oct 1, 4, 8, 11, 15, 18, 22, 25, 29   
                      <a href="javascript:void(0)" className="btn-show-departure" onClick={() => setShowDepartureModal(true)}> ...</a>
                    </div>
                  </div>
                  <div className="col-xs-12 col-md-6 cruise_overview__info">
                    <div>
                       <svg width="32" height="30" viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11.8358 12.0069C10.3246 12.0069 9.09811 13.2626 9.09811 14.8098V22.416C9.09811 24.328 9.83997 26.1616 11.1605 27.5135C12.481 28.8655 14.272 29.625 16.1395 29.625C18.0069 29.625 19.7979 28.8655 21.1184 27.5135C22.4389 26.1616 23.1808 24.328 23.1808 22.416V14.8098C23.1808 13.2626 21.9559 12.0069 20.4431 12.0069H11.8358ZM11.8358 14.4094H20.4431C20.5468 14.4094 20.6463 14.4516 20.7196 14.5267C20.793 14.6018 20.8342 14.7036 20.8342 14.8098V22.416C20.8342 23.6908 20.3396 24.9133 19.4591 25.8147C18.5787 26.7161 17.3846 27.2225 16.1395 27.2225C14.8943 27.2225 13.7002 26.7161 12.8198 25.8147C11.9393 24.9133 11.4447 23.6908 11.4447 22.416V14.8098C11.4447 14.7036 11.4859 14.6018 11.5593 14.5267C11.6326 14.4516 11.7321 14.4094 11.8358 14.4094ZM29.0504 12.0069H23.7612C24.3131 12.6894 24.6502 13.527 24.728 14.4094H29.0504C29.1541 14.4094 29.2536 14.4516 29.3269 14.5267C29.4003 14.6018 29.4415 14.7036 29.4415 14.8098V20.0135C29.4416 20.6188 29.3077 21.2162 29.05 21.7608C28.7922 22.3055 28.4172 22.7833 27.9532 23.1583C27.4892 23.5333 26.9483 23.7958 26.371 23.9261C25.7936 24.0563 25.195 24.0509 24.62 23.9103C24.4871 24.7176 24.2446 25.488 23.9114 26.2039C24.8386 26.4579 25.8105 26.4901 26.7518 26.2981C27.6932 26.1061 28.5788 25.695 29.3402 25.0966C30.1016 24.4982 30.7184 23.7286 31.1428 22.8472C31.5673 21.9658 31.7881 20.9963 31.7881 20.0135V14.8098C31.7881 13.2626 30.5616 12.0069 29.0504 12.0069ZM8.51772 12.0069H3.23789C1.72669 12.0069 0.500204 13.2626 0.500204 14.8098V20.0152C0.49999 20.9972 0.720306 21.9662 1.14413 22.8472C1.56795 23.7282 2.18393 24.4977 2.94447 25.0961C3.70502 25.6946 4.58977 26.1061 5.53036 26.2987C6.47096 26.4913 7.44222 26.46 8.36911 26.2071C8.03433 25.4896 7.79185 24.7192 7.65731 23.9119C7.08304 24.0509 6.48551 24.055 5.90947 23.924C5.33343 23.7929 4.79382 23.5301 4.33106 23.1553C3.86831 22.7804 3.4944 22.3032 3.23736 21.7594C2.98031 21.2156 2.84679 20.6193 2.84679 20.0152V14.8098C2.84679 14.7036 2.888 14.6018 2.96134 14.5267C3.03469 14.4516 3.13417 14.4094 3.23789 14.4094H7.55093C7.62874 13.527 7.9658 12.6894 8.51772 12.0069ZM16.1441 0.795454C14.8994 0.795454 13.7057 1.30169 12.8256 2.20278C11.9454 3.10388 11.451 4.32603 11.451 5.60038C11.451 6.87472 11.9454 8.09688 12.8256 8.99797C13.7057 9.89907 14.8994 10.4053 16.1441 10.4053C17.3889 10.4053 18.5826 9.89907 19.4627 8.99797C20.3429 8.09688 20.8373 6.87472 20.8373 5.60038C20.8373 4.32603 20.3429 3.10388 19.4627 2.20278C18.5826 1.30169 17.3889 0.795454 16.1441 0.795454ZM5.97558 2.3971C4.93833 2.3971 3.94355 2.81896 3.2101 3.56987C2.47665 4.32079 2.0646 5.33924 2.0646 6.4012C2.0646 7.46315 2.47665 8.48161 3.2101 9.23253C3.94355 9.98344 4.93833 10.4053 5.97558 10.4053C7.01284 10.4053 8.00762 9.98344 8.74107 9.23253C9.47452 8.48161 9.88657 7.46315 9.88657 6.4012C9.88657 5.33924 9.47452 4.32079 8.74107 3.56987C8.00762 2.81896 7.01284 2.3971 5.97558 2.3971ZM26.3127 2.3971C25.2754 2.3971 24.2807 2.81896 23.5472 3.56987C22.8138 4.32079 22.4017 5.33924 22.4017 6.4012C22.4017 7.46315 22.8138 8.48161 23.5472 9.23253C24.2807 9.98344 25.2754 10.4053 26.3127 10.4053C27.35 10.4053 28.3447 9.98344 29.0782 9.23253C29.8116 8.48161 30.2237 7.46315 30.2237 6.4012C30.2237 5.33924 29.8116 4.32079 29.0782 3.56987C28.3447 2.81896 27.35 2.3971 26.3127 2.3971ZM16.1441 3.19792C16.7665 3.19792 17.3634 3.45103 17.8034 3.90158C18.2435 4.35213 18.4907 4.96321 18.4907 5.60038C18.4907 6.23755 18.2435 6.84863 17.8034 7.29918C17.3634 7.74972 16.7665 8.00284 16.1441 8.00284C15.5218 8.00284 14.9249 7.74972 14.4849 7.29918C14.0448 6.84863 13.7976 6.23755 13.7976 5.60038C13.7976 4.96321 14.0448 4.35213 14.4849 3.90158C14.9249 3.45103 15.5218 3.19792 16.1441 3.19792ZM5.97558 4.79956C6.39049 4.79956 6.7884 4.9683 7.08178 5.26867C7.37516 5.56903 7.53998 5.97642 7.53998 6.4012C7.53998 6.82598 7.37516 7.23336 7.08178 7.53373C6.7884 7.8341 6.39049 8.00284 5.97558 8.00284C5.56068 8.00284 5.16277 7.8341 4.86939 7.53373C4.57601 7.23336 4.41119 6.82598 4.41119 6.4012C4.41119 5.97642 4.57601 5.56903 4.86939 5.26867C5.16277 4.9683 5.56068 4.79956 5.97558 4.79956ZM26.3127 4.79956C26.7276 4.79956 27.1255 4.9683 27.4189 5.26867C27.7123 5.56903 27.8771 5.97642 27.8771 6.4012C27.8771 6.82598 27.7123 7.23336 27.4189 7.53373C27.1255 7.8341 26.7276 8.00284 26.3127 8.00284C25.8978 8.00284 25.4999 7.8341 25.2065 7.53373C24.9131 7.23336 24.7483 6.82598 24.7483 6.4012C24.7483 5.97642 24.9131 5.56903 25.2065 5.26867C25.4999 4.9683 25.8978 4.79956 26.3127 4.79956Z" fill="#F47921"></path>
                      </svg>
                    </div>
                    <div>
                      <b>Category:&nbsp;
                        </b>
                         <a href="https://www.bestpricetravel.com/vietnam-tours/highlight-tours"> Highlight Tours</a>,&nbsp;<a href="https://www.bestpricetravel.com/vietnam-tours/small-group-tours"> Small Group Tours</a>
                    </div>
                  </div>
                  <div className="col-xs-12 col-md-6 cruise_overview__info">
                    <div>
                     <svg width="31" height="28" viewBox="0 0 31 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M28.6252 27.1667H2.37515C2.11856 27.1667 1.86648 27.0991 1.64438 26.9706C1.42228 26.8421 1.23801 26.6573 1.1102 26.4348C0.982378 26.2123 0.915529 25.96 0.916399 25.7034C0.917271 25.4468 0.985828 25.195 1.11515 24.9733L11.3235 7.47334C11.847 6.57646 13.3199 6.57938 13.8449 7.47334L18.6122 15.6458L20.0997 13.2658C20.2307 13.0569 20.4126 12.8846 20.6285 12.7652C20.8443 12.6458 21.0869 12.5832 21.3335 12.5833H21.3349C21.582 12.5836 21.825 12.6466 22.0411 12.7665C22.2571 12.8864 22.4392 13.0592 22.5702 13.2688L29.8618 24.9354C29.9998 25.1562 30.0762 25.4098 30.083 25.6701C30.0898 25.9303 30.0269 26.1876 29.9007 26.4153C29.7745 26.643 29.5896 26.8327 29.3654 26.9649C29.1411 27.097 28.8855 27.1667 28.6252 27.1667ZM12.7371 9.97368L3.98708 24.9354H12.7371L17.3423 17.8026L12.7371 9.97368ZM21.3335 15.6458L15.9608 24.9354H27.0134L21.3335 15.6458ZM24.2502 9.66667C21.8381 9.66667 19.8752 7.70375 19.8752 5.29167C19.8752 2.87959 21.8381 0.916672 24.2502 0.916672C26.6622 0.916672 28.6252 2.87959 28.6252 5.29167C28.6252 7.70375 26.6622 9.66667 24.2502 9.66667ZM24.2502 3.83334C23.8634 3.83334 23.4925 3.98698 23.219 4.26047C22.9455 4.53397 22.7918 4.9049 22.7918 5.29167C22.7918 5.67845 22.9455 6.04938 23.219 6.32287C23.4925 6.59636 23.8634 6.75 24.2502 6.75C24.6369 6.75 25.0079 6.59636 25.2814 6.32287C25.5548 6.04938 25.7085 5.67845 25.7085 5.29167C25.7085 4.9049 25.5548 4.53397 25.2814 4.26047C25.0079 3.98698 24.6369 3.83334 24.2502 3.83334Z" fill="#F47921"></path></svg>
                    </div>
                    <div>
                      <b>Theme:</b> Nature, Cultural
                    </div>
                  </div>
                  <div className="col-xs-12 col-md-6 cruise_overview__info">
                    <div>
                      <svg width="29" height="23" viewBox="0 0 29 23" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M28.8684 3.05094L12.7743 22.6582L0.131592 12.3915L2.51701 9.60243L12.2376 17.494L25.9612 0.78479L28.8684 3.05094Z" fill="#F47921"></path></svg>
                    </div>
                    <div>
                      <b>Suitable:</b> Seniors, Group Travel
                    </div>
                  </div>
                  <div className="col-xs-12 col-md-6 cruise_overview__info">
                    <div>
                      <svg width="32" height="30" viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11.8358 12.0069C10.3246 12.0069 9.09811 13.2626 9.09811 14.8098V22.416C9.09811 24.328 9.83997 26.1616 11.1605 27.5135C12.481 28.8655 14.272 29.625 16.1395 29.625C18.0069 29.625 19.7979 28.8655 21.1184 27.5135C22.4389 26.1616 23.1808 24.328 23.1808 22.416V14.8098C23.1808 13.2626 21.9559 12.0069 20.4431 12.0069H11.8358ZM11.8358 14.4094H20.4431C20.5468 14.4094 20.6463 14.4516 20.7196 14.5267C20.793 14.6018 20.8342 14.7036 20.8342 14.8098V22.416C20.8342 23.6908 20.3396 24.9133 19.4591 25.8147C18.5787 26.7161 17.3846 27.2225 16.1395 27.2225C14.8943 27.2225 13.7002 26.7161 12.8198 25.8147C11.9393 24.9133 11.4447 23.6908 11.4447 22.416V14.8098C11.4447 14.7036 11.4859 14.6018 11.5593 14.5267C11.6326 14.4516 11.7321 14.4094 11.8358 14.4094ZM29.0504 12.0069H23.7612C24.3131 12.6894 24.6502 13.527 24.728 14.4094H29.0504C29.1541 14.4094 29.2536 14.4516 29.3269 14.5267C29.4003 14.6018 29.4415 14.7036 29.4415 14.8098V20.0135C29.4416 20.6188 29.3077 21.2162 29.05 21.7608C28.7922 22.3055 28.4172 22.7833 27.9532 23.1583C27.4892 23.5333 26.9483 23.7958 26.371 23.9261C25.7936 24.0563 25.195 24.0509 24.62 23.9103C24.4871 24.7176 24.2446 25.488 23.9114 26.2039C24.8386 26.4579 25.8105 26.4901 26.7518 26.2981C27.6932 26.1061 28.5788 25.695 29.3402 25.0966C30.1016 24.4982 30.7184 23.7286 31.1428 22.8472C31.5673 21.9658 31.7881 20.9963 31.7881 20.0135V14.8098C31.7881 13.2626 30.5616 12.0069 29.0504 12.0069ZM8.51772 12.0069H3.23789C1.72669 12.0069 0.500204 13.2626 0.500204 14.8098V20.0152C0.49999 20.9972 0.720306 21.9662 1.14413 22.8472C1.56795 23.7282 2.18393 24.4977 2.94447 25.0961C3.70502 25.6946 4.58977 26.1061 5.53036 26.2987C6.47096 26.4913 7.44222 26.46 8.36911 26.2071C8.03433 25.4896 7.79185 24.7192 7.65731 23.9119C7.08304 24.0509 6.48551 24.055 5.90947 23.924C5.33343 23.7929 4.79382 23.5301 4.33106 23.1553C3.86831 22.7804 3.4944 22.3032 3.23736 21.7594C2.98031 21.2156 2.84679 20.6193 2.84679 20.0152V14.8098C2.84679 14.7036 2.888 14.6018 2.96134 14.5267C3.03469 14.4516 3.13417 14.4094 3.23789 14.4094H7.55093C7.62874 13.527 7.9658 12.6894 8.51772 12.0069ZM16.1441 0.795454C14.8994 0.795454 13.7057 1.30169 12.8256 2.20278C11.9454 3.10388 11.451 4.32603 11.451 5.60038C11.451 6.87472 11.9454 8.09688 12.8256 8.99797C13.7057 9.89907 14.8994 10.4053 16.1441 10.4053C17.3889 10.4053 18.5826 9.89907 19.4627 8.99797C20.3429 8.09688 20.8373 6.87472 20.8373 5.60038C20.8373 4.32603 20.3429 3.10388 19.4627 2.20278C18.5826 1.30169 17.3889 0.795454 16.1441 0.795454ZM5.97558 2.3971C4.93833 2.3971 3.94355 2.81896 3.2101 3.56987C2.47665 4.32079 2.0646 5.33924 2.0646 6.4012C2.0646 7.46315 2.47665 8.48161 3.2101 9.23253C3.94355 9.98344 4.93833 10.4053 5.97558 10.4053C7.01284 10.4053 8.00762 9.98344 8.74107 9.23253C9.47452 8.48161 9.88657 7.46315 9.88657 6.4012C9.88657 5.33924 9.47452 4.32079 8.74107 3.56987C8.00762 2.81896 7.01284 2.3971 5.97558 2.3971ZM26.3127 2.3971C25.2754 2.3971 24.2807 2.81896 23.5472 3.56987C22.8138 4.32079 22.4017 5.33924 22.4017 6.4012C22.4017 7.46315 22.8138 8.48161 23.5472 9.23253C24.2807 9.98344 25.2754 10.4053 26.3127 10.4053C27.35 10.4053 28.3447 9.98344 29.0782 9.23253C29.8116 8.48161 30.2237 7.46315 30.2237 6.4012C30.2237 5.33924 29.8116 4.32079 29.0782 3.56987C28.3447 2.81896 27.35 2.3971 26.3127 2.3971ZM16.1441 3.19792C16.7665 3.19792 17.3634 3.45103 17.8034 3.90158C18.2435 4.35213 18.4907 4.96321 18.4907 5.60038C18.4907 6.23755 18.2435 6.84863 17.8034 7.29918C17.3634 7.74972 16.7665 8.00284 16.1441 8.00284C15.5218 8.00284 14.9249 7.74972 14.4849 7.29918C14.0448 6.84863 13.7976 6.23755 13.7976 5.60038C13.7976 4.96321 14.0448 4.35213 14.4849 3.90158C14.9249 3.45103 15.5218 3.19792 16.1441 3.19792ZM5.97558 4.79956C6.39049 4.79956 6.7884 4.9683 7.08178 5.26867C7.37516 5.56903 7.53998 5.97642 7.53998 6.4012C7.53998 6.82598 7.37516 7.23336 7.08178 7.53373C6.7884 7.8341 6.39049 8.00284 5.97558 8.00284C5.56068 8.00284 5.16277 7.8341 4.86939 7.53373C4.57601 7.23336 4.41119 6.82598 4.41119 6.4012C4.41119 5.97642 4.57601 5.56903 4.86939 5.26867C5.16277 4.9683 5.56068 4.79956 5.97558 4.79956ZM26.3127 4.79956C26.7276 4.79956 27.1255 4.9683 27.4189 5.26867C27.7123 5.56903 27.8771 5.97642 27.8771 6.4012C27.8771 6.82598 27.7123 7.23336 27.4189 7.53373C27.1255 7.8341 26.7276 8.00284 26.3127 8.00284C25.8978 8.00284 25.4999 7.8341 25.2065 7.53373C24.9131 7.23336 24.7483 6.82598 24.7483 6.4012C24.7483 5.97642 24.9131 5.56903 25.2065 5.26867C25.4999 4.9683 25.8978 4.79956 26.3127 4.79956Z" fill="#F47921"></path>
                      </svg>
                    </div>
                    <div>
                      <b>Type:</b> Join in tour
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal for Departure Dates */}
        {showDepartureModal && (
          <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1" role="dialog">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Departure Date</h5>
                  <button type="button" className="close" onClick={() => setShowDepartureModal(false)} aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                  </button>
                </div>
                
                <div className="modal-body">
                  <div className="table-responsive">
                    <div className="title-departure">
                      <span
                        className={`table-departure__header__title margin-right-10 ${activeYear === '2025' ? 'active-tbl' : ''}`}
                        onClick={() => handleTableDepartureYear('2025')}
                      >
                        2025
                      </span>
                      <span
                        className={`table-departure__header__title margin-right-10 ${activeYear === '2026' ? 'active-tbl' : ''}`}
                        onClick={() => handleTableDepartureYear('2026')}
                      >
                        2026
                      </span>
                    </div>
                    {activeYear === '2025' && (
                      <table className="table-bordered table-departure table-2025" cellSpacing="0">
                        <tbody>
                          <tr>
                            <td className="table-departure__header__left">Aug</td>
                            <td>13, 16, 21, 23, 27, 30</td>
                          </tr>
                          <tr>
                            <td className="table-departure__header__left">Sep</td>
                            <td>3, 6, 10, 13, 18, 20, 24, 27</td>
                          </tr>
                          <tr>
                            <td className="table-departure__header__left">Oct</td>
                            <td>1, 4, 8, 11, 15, 18, 22, 25, 29</td>
                          </tr>
                          <tr>
                            <td className="table-departure__header__left">Nov</td>
                            <td>1, 5, 8, 12, 15, 19, 22, 26, 29</td>
                          </tr>
                          <tr>
                            <td className="table-departure__header__left">Dec</td>
                            <td>4, 6, 9, 13, 17, 20, 24, 27</td>
                          </tr>
                        </tbody>
                      </table>
                    )}
                    {activeYear === '2026' && (
                      <table className="table-bordered table-departure table-2026" cellSpacing="0">
                        <tbody>
                          <tr>
                            <td className="table-departure__header__left">Jan</td>
                            <td>3, 7, 10, 14, 17, 21, 24, 28</td>
                          </tr>
                          <tr>
                            <td className="table-departure__header__left">Feb</td>
                            <td>4, 7, 21, 25</td>
                          </tr>
                          <tr>
                            <td className="table-departure__header__left">Mar</td>
                            <td>4, 7, 11, 14, 18, 21, 25, 28</td>
                          </tr>
                          <tr>
                            <td className="table-departure__header__left">Apr</td>
                            <td>1, 4, 8, 11, 15, 18, 22, 25, 29</td>
                          </tr>
                          <tr>
                            <td className="table-departure__header__left">May</td>
                            <td>2, 6, 9, 13, 16, 20, 23, 27, 30</td>
                          </tr>
                          <tr>
                            <td className="table-departure__header__left">Jun</td>
                            <td>3, 6, 10, 13, 17, 20, 24, 27</td>
                          </tr>
                          <tr>
                            <td className="table-departure__header__left">Jul</td>
                            <td>1, 4, 8, 11, 15, 18, 22, 25, 29</td>
                          </tr>
                          <tr>
                            <td className="table-departure__header__left">Aug</td>
                            <td>1, 5, 8, 12, 15, 19, 22, 26, 29</td>
                          </tr>
                          <tr>
                            <td className="table-departure__header__left">Sep</td>
                            <td>2, 5, 9, 12, 16, 19, 23, 26</td>
                          </tr>
                          <tr>
                            <td className="table-departure__header__left">Oct</td>
                            <td>3, 7, 10, 14, 17, 21, 24, 28</td>
                          </tr>
                          <tr>
                            <td className="table-departure__header__left">Nov</td>
                            <td>4, 7, 11, 14, 18, 21, 25, 28</td>
                          </tr>
                          <tr>
                            <td className="table-departure__header__left">Dec</td>
                            <td>2, 5, 9, 12, 16, 19, 23, 26, 30</td>
                          </tr>
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* trip-highlight section */}
        <div className="trip_highlight">
            <div className="container d-flex">
                <span className="why-choose">Why you’ll love this trip?</span>
                <ul className="trip_highlight__content">
                <li className="margin-bottom-10">
                    <span className="ico-check"></span>
                    <span>
                    <strong>A perfect journey for first-time visitors to Vietnam, offering deep experiences of culture, nature, and people.</strong>
                    </span>
                </li>
                <li className="margin-bottom-10">
                    <span className="ico-check"></span>
                    <span>
                    <strong>From ancient Hanoi to the poetic Hoi An, from the majestic Ha Long to the bustling Ho Chi Minh City, this journey will offer you an unforgettable experience.</strong>
                    </span>
                </li>
                <li className="margin-bottom-10">
                    <span className="ico-check"></span>
                    <span>
                    <strong>Let's immerse yourself in history at the Hue Imperial Citadel, Cu Chi Tunnels, ancient pagodas, and bustling old quarters.</strong>
                    </span>
                </li>
                <li className="margin-bottom-10">
                    <span className="ico-check"></span>
                    <span>
                    <strong>A highlight of any trip to Vietnam is a night cruise through the breathtaking Halong Bay.</strong>
                    </span>
                </li>
                <li className="margin-bottom-10">
                    <span className="ico-check"></span>
                    <span>
                    <strong>Save money, make new friends, and enjoy personal space with our small group tours.</strong>
                    </span>
                </li>
                </ul>
            </div>
        </div>

        {/* Trip map & itinerary section */}
        <div className="container tour_detail margin-top-40">
            <div className="read-content-800-middle">
                <h2 className="text-center" id="h_tour_itinerary">Trip map & itinerary</h2>
                <img
                className="img-responsive"
                width="800"
                height="650"
                src="https://d13jio720g7qcs.cloudfront.net/images/tours/origin/6895bacb2de04.png"
                alt="Highlights Of Vietnam 12 Days"
                style={{ margin: '0 auto' }}
                loading="lazy"
                />
                <div className="title-itinerary bpv-collapse margin-top-20">
                <label>Day by day itinerary</label>
                <span className="ex expand_all" data-show="Expand all" data-hide="Hide all">
                    Expand all
                </span>
                </div>
                <div className="tour_detail__header__left__desc">
                <div className="text-content short-text">
                    <p>
                    Our 12-day Vietnam tour package will lead you to explore the incredible wonders and hidden jewels of this enchanting country, from mysterious Halong Bay caves to the underground labyrinths of Cu Chi.
                    </p>
                    <p>
                    Specially designed to gather travelers into small groups, this classic package offers a great chance for travel lovers to witness Vietnam's alluring heritage at a saving cost yet still being nicely taken care of.
                    </p>
                </div>
                <div className="show-more">
                    <a href="#" className="hidden-xs" style={{ display: 'none' }}>
                    Read more <span className="glyphicon glyphicon-triangle-bottom"></span>
                    </a>
                    <span className="icon icon-menu-down btn-show-more visible-xs-block"></span>
                </div>
                </div>
                <div className="margin-bottom-60" id="tour_itinerary">
                <div className="tour-itinerary">
                    <div id="route_0_content">
                    <div id="itinerary_details_4_0" className="itinerary-box">
                        <div className="itinerary-title" data-target="#itinerary_content_4_0">
                        <span className="iti-day-title">Day 1: Hanoi Arrival - Welcome to Vietnam!</span>
                        <span>
                            <i className="ico ico-chevron-down icon-svg-plus"></i>
                            <i className="ico ico-chevron-up icon-svg-minus"></i>
                        </span>
                        </div>
                        <div className="itinerary-content" id="itinerary_content_4_0" style={{ display: 'none' }}>
                        <p><strong>Morning</strong></p>
                        <p>Once you arrive in Hanoi, our tour guide will pick you up at <strong>Pole No.10</strong> outside the Terminal and transfer you to your hotel for check-in procedures.</p>
                        <p>Normally, <strong>14:00</strong> is the check-in time at your hotel. Since the rest of this day is free for leisure, it’s highly recommended to book an <em>optional</em> city tour to explore this ‘Paris of the East’:</p>
                        <table style={{ borderCollapse: 'collapse', width: '100%' }} border="1">
                            <tbody>
                            <tr>
                                <td style={{ width: '75.2768%' }}>
                                <p><a href="https://www.bestpricetravel.com/hanoi-tours/hanoi-street-food-tour.html">Hanoi Street Food Walking Tour</a></p>
                                </td>
                                <td style={{ width: '24.5387%' }}>
                                <p>From US $29 /pax</p>
                                </td>
                            </tr>
                            <tr>
                                <td style={{ width: '75.2768%' }}>
                                <p><a href="https://www.bestpricetravel.com/hanoi-tours/hanoi-food-tour-by-motorbike-at-night.html">Hanoi Foodie Tour by Motorbike at Night</a></p>
                                </td>
                                <td style={{ width: '24.5387%' }}>
                                <p>From US $78 /pax</p>
                                </td>
                            </tr>
                            <tr>
                                <td style={{ width: '75.2768%' }}>
                                <p><a href="https://www.bestpricetravel.com/hanoi-tours/sacred-night-ii-live-like-flowers-at-hoa-lo-prison.html">Hanoi Sacred Night II: Live Like Flowers at Hoa Lo Prison</a></p>
                                </td>
                                <td style={{ width: '24.5387%' }}>
                                <p>From US $28 /pax</p>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                        <p style={{ textAlign: 'left' }}><strong>NOTE</strong>: There will be a surcharge if you want to check in early.</p>
                        <p style={{ textAlign: 'center' }}>
                            <img
                            src="https://d13jio720g7qcs.cloudfront.net/images/tours/origin/65e00050a85fd.jpg"
                            alt="Day 1 Explore Vietnamese Cuisine In Hanoi Foodie Tour"
                            width="800"
                            height="450"
                            loading="lazy"
                            />
                        </p>
                        <div><b>Meals:</b> NA</div>
                        <div><b>Accommodation:</b> Hotel in Hanoi</div>
                        </div>
                    </div>
                    </div>
                    <div id="itinerary_details_5_1" className="itinerary-box">
                    <div className="itinerary-title" data-target="#itinerary_content_5_1">
                        <span className="iti-day-title">Day 2: Explore Hanoi’s Highlights Half-day (SIC)</span>
                        <span>
                        <i className="ico ico-chevron-down icon-svg-plus"></i>
                        <i className="ico ico-chevron-up icon-svg-minus"></i>
                        </span>
                    </div>
                    <div className="itinerary-content" id="itinerary_content_5_1" style={{ display: 'none' }}>
                        <p><strong>Morning</strong></p>
                        <p><strong>08:00 - 08:30</strong>: Our guide will meet your group at the hotel, and we will begin our exciting half-day tour in Hanoi, which includes various remarkable well-known attractions:</p>
                        <p>Firstly, we visit the <a href="https://www.bestpricetravel.com/travel-guide/temple-of-literature.html" target="_blank" rel="noopener">Temple of Literature</a>, which is the first national university of Vietnam. The place is where culture seekers can explore the diverse buildings and gardens that make up the temple complex.</p>
                        <p><strong>One Pillar Pagoda</strong> is the second attraction you will head to - a cultural and spiritual attraction processing unique architecture like a beautiful lotus emerging from the water.</p>
                        <p>
                        <img
                            src="https://d13jio720g7qcs.cloudfront.net/images/tours/origin/65dff9818d4a7.jpg"
                            alt="Day 2 One Pillar Pagoda One Of Vietnam's Most Iconic Temples"
                            width="800"
                            height="450"
                            loading="lazy"
                        />
                        </p>
                        <p>An essential destination where the Vietnamese pay their respects and express their gratitude to their leader is the <strong>Ho Chi Minh Mausoleum</strong>. It is a must-visit for those interested in Vietnam’s history.</p>
                        <p>Our friendly guide will lead you to the oldest religious temple in the city, <a href="https://www.bestpricetravel.com/travel-guide/tran-quoc-pagoda.html" target="_blank" rel="noopener">Tran Quoc Pagoda</a>. Situated by Hanoi West Lake, the temple strikes a perfect balance of majesty, heritage, and elegance in its architecture.</p>
                        <p style={{ textAlign: 'center' }}>
                        <img
                            src="https://d13jio720g7qcs.cloudfront.net/images/tours/origin/65dff9818d4a8.jpg"
                            alt="Day 2 Tran Quoc Pagoda Is The Oldest Pagoda In The City"
                            width="800"
                            height="450"
                            loading="lazy"
                        />
                        </p>
                        <p>At the end of the venture, your group will enjoy lunch at a local restaurant. Our guide will drop you off at the hotel after that.</p>
                        <p><strong>NOTE</strong>:</p>
                        <ul>
                        <li style={{ fontWeight: 400 }} aria-level="1">Departure in the morning at <strong>08:00</strong> or afternoon at <strong>13:00</strong>, depending on availability.</li>
                        <li style={{ fontWeight: 400 }} aria-level="1">The mausoleum is closed Mon and Fri and from Jun - Aug. You can only take photographs from the outside.</li>
                        </ul>
                        <p><strong>Afternoon</strong></p>
                        <p>If you're looking for a night's adventure, booking an extra tour will be a great option. BestPrice Travel has some suggested optional tours that you might be interested in:</p>
                        <table style={{ borderCollapse: 'collapse', width: '100%' }} border="1">
                        <tbody>
                            <tr>
                            <td style={{ width: '75.4613%' }}>
                                <p><a href="https://www.bestpricetravel.com/hanoi-tours/hanoi-biking-sunset-tour-3-hours.html">Hanoi Sunset Biking & Food Tour Half day</a></p>
                            </td>
                            <td style={{ width: '24.5387%' }}>
                                <p>From US $54 /pax</p>
                            </td>
                            </tr>
                            <tr>
                            <td style={{ width: '75.4613%' }}>
                                <p><a href="https://www.bestpricetravel.com/hanoi-tours/decoding-the-imperial-citadel-of-thang-long-night-tour.html">Decoding the Imperial Citadel of Thang Long - Night Tour</a></p>
                            </td>
                            <td style={{ width: '24.5387%' }}>
                                <p>From US $38 /pax</p>
                            </td>
                            </tr>
                        </tbody>
                        </table>
                        <p>For anyone who just wants to relax, consider booking an <em>optional</em> massage retreat with our consultants in advance, at only from US $32.</p>
                        <div><b>Meals:</b> Breakfast, Lunch</div>
                        <div><b>Accommodation:</b> Hotel in Hanoi</div>
                    </div>
                    </div>
                    <div id="itinerary_details_6_2" className="itinerary-box">
                    <div className="itinerary-title" data-target="#itinerary_content_6_2">
                        <span className="iti-day-title">Day 3: Halong Bay - Stay Overnight On An Elegant Cruise</span>
                        <span>
                        <i className="ico ico-chevron-down icon-svg-plus"></i>
                        <i className="ico ico-chevron-up icon-svg-minus"></i>
                        </span>
                    </div>
                    <div className="itinerary-content" id="itinerary_content_6_2" style={{ display: 'none' }}>
                        <p><strong>Morning</strong></p>
                        <p>After breakfast, our driver will pick you up at <strong>08:00</strong> and head to the cruise port in Halong Bay. Upon arrival, the cruise staff will help you with the check-in procedure.</p>
                        <p>At noon, nature goers will be warmly welcomed with a welcome drink, then listen to the cruise introduction and safety guidelines briefly.</p>
                        <p>A delectable lunch will be served on board while the cruise is sailing further to secluded parts of the bay.</p>
                        <p><strong>Afternoon</strong></p>
                        <p>Let’s start our expedition by participating in different exciting activities such as swimming and submerging yourself in the emerald cool water, exploring mysterious caves by kayaking, etc.</p>
                        <p style={{ textAlign: 'center' }}>
                        <img
                            src="https://d13jio720g7qcs.cloudfront.net/images/tours/origin/65dff9818d4aa.jpg"
                            alt="Day 3 Participate In Various Activities In The Water"
                            width="800"
                            height="450"
                            loading="lazy"
                        />
                        </p>
                        <p>After returning to the cruise, a Vietnamese cooking class to make local spring rolls will await you. Passengers can also sip a cocktail on sundeck during the afternoon program Happy Hour - Buy 1 Get 1.</p>
                        <p style={{ textAlign: 'center' }}>
                        <img
                            src="https://d13jio720g7qcs.cloudfront.net/images/tours/origin/65dff9818d4a9.jpg"
                            alt="Day 3 Enjoy A Drink On Sundeck In The Afternoon"
                            width="800"
                            height="450"
                            loading="lazy"
                        />
                        </p>
                        <p><strong>Evening</strong></p>
                        <p>A tasty dinner is ready to be served at the cruise’s restaurant.</p>
                        <p>After that, you can freely enjoy amusing activities onboard, such as board games, squid fishing, night movies, bar & karaoke.</p>
                        <p><strong>NOTE</strong>:</p>
                        <ul>
                        <li style={{ fontWeight: 400 }} aria-level="1">Our tour guide won't escort you on the cruise, crew members who are fluent in English will take care of you.</li>
                        <li style={{ fontWeight: 400 }} aria-level="1">You may be transferred to a smaller boat (tender), which is easily accessible to secluded parts.</li>
                        <li style={{ fontWeight: 400 }} aria-level="1">The precise itinerary will depend on each Halong Bay cruise.</li>
                        </ul>
                        <div><b>Meals:</b> Breakfast, Lunch, Dinner</div>
                        <div><b>Accommodation:</b> Overnight on Cruise</div>
                    </div>
                    </div>
                </div>
                </div>
                <div className="last-update">Last update 04/23/2025</div>
                <label className="margin-top-30 full-width border-title lbl_note">Important Notes:</label>
                <ul className="important-note">
                <li>PROGRAMS & SCHEDULES SUBJECT TO CHANGE WITHOUT PRIOR NOTICE</li>
                </ul>
                <div className="itinerary-button margin-top-30">
                <button type="button" className="btn btn-print margin-right-10 btn-itinerary-print" data-id="1" data-language_code="en" data-url="highlights-of-vietnam-12-days">
                    <i className="ico-print margin-right-5"></i>Print
                </button>
                <button type="button" className="btn btn-download btn-itinerary-print" data-language_code="en" data-url="highlights-of-vietnam-12-days">
                    <i className="ico-down margin-right-5"></i>Download Itinerary
                </button>
                </div>
                <div className="margin-bottom-60 tailor_make_horizontal tailor_make">
                <div className="tailor_make__avatar">
                    <img
                    loading="lazy"
                    id="img_support_home"
                    className="img-circle lazy-images"
                    alt="Sale Support"
                    src="https://d13jio720g7qcs.cloudfront.net/assets/img/team/hien_kim_27092024.png"
                    width="115"
                    height="115"
                    />
                </div>
                <div className="tailor_make_content">
                    <div className="tailor_make__title">
                    <span className="first">"Traveling</span> is our passion"
                    </div>
                    Let us help you plan an unforgettable trip!
                    <div className="tailor_make__phone">
                    <a href="tel:+84 904-699-428" className="bpt-hotline">
                        <i className="ico-phone"></i> +84 904-699-428
                    </a>
                    </div>
                    <div className="tailor_make__contact">
                    <i className="ico-line"></i>
                    <a title="WhatsApp" rel="nofollow noopener" target="_blank" href="https://wa.me/84904699428">
                        <i className="ico-m-phone"></i>
                    </a>
                    <i className="ico-talk"></i>
                    <i className="ico-viber"></i>
                    </div>
                </div>
                <a className="tailor_make__btn_inquire btn btn-orange btn-block btn-lg" rel="nofollow" href="https://www.bestpricetravel.com/customize-tours">
                    Tailor-made your own trip
                </a>
                </div>
                <div className="inclusions margin-bottom-50">
                <h2 id="h_tour_inclusion">Inclusions</h2>
                <div className="list-inclusions">
                    <div className="item">
                    <i className="ico-food"></i>
                    <div className="text">
                        <label className="label">Meals</label><br />
                        <span>11 Breakfasts, 4 Lunches, 1 Brunch, 1 Dinner</span>
                    </div>
                    </div>
                    <div className="item">
                    <i className="ico-transport"></i>
                    <div className="text">
                        <label className="label">Transport</label><br />
                        <span>Airplane, Car, Cruise, Shuttle Bus</span>
                    </div>
                    </div>
                    <div className="item item--none">
                    <i className="ico-cabin"></i>
                    <div className="text">
                        <label className="label">Accommodation</label><br />
                        <span>Hotel (10 nights), Overnight on Cruise (1 night)</span>
                    </div>
                    </div>
                    <div className="item" style={{ position: 'relative', display: 'block' }}>
                    <div className="accommodation_room owl-carousel owl-loaded owl-drag">
                        <div className="accommodation_room__item">
                        <img
                            loading="lazy"
                            className="img-responsive"
                            alt="Hanoi Pearl Hotel"
                            src="https://d13jio720g7qcs.cloudfront.net/images/hotels/544_306/67f9c51d7c431.jpg"
                        />
                        <h5>Hanoi Pearl Hotel - Deluxe Room City View</h5>
                        <div style={{ marginTop: 'auto' }}>
                            <i className="ico-star-4"></i>
                            <p><i className="ico-calendar"></i>Day 1, Day 2, Day 4</p>
                        </div>
                        </div>
                    </div>
                    <div className="text-center margin-top-15">
                        <button className="btn btn-show-all-accommodation" data-accommodation_id="2083,2084,2085,4069" data-itinerary_id="4,5,6,9946,7,9,12,11,10,13,14,16">
                        View all accommodation
                        </button>
                    </div>
                    </div>
                    <div className="item">
                    <i className="ico-tour"></i>
                    <div className="text">
                        <label className="label">Included activities</label><br />
                        <ul className="bpt-list-standard">
                        <li>Overnight in shared Twin/ Double room with Air-condition (AC) at hotel.</li>
                        <li>All transport during tour on air - conditioned vehicle as per itinerary (including airport pick up & see off)</li>
                        <li>All in-tour stationed local English speaking guide.</li>
                        <li>Meals as indicated in the program</li>
                        <li>Entrance fees as per itinerary</li>
                        <li>2 domestic flights Hanoi – Da Nang and Hue – Ho Chi Minh City</li>
                        </ul>
                    </div>
                    </div>
                </div>
                </div>
                <h2 id="h_tour_rate">Tour Price</h2>
                <div id="tour_rate">
                <table className="table table-bordered table-price-inclusion">
                    <thead>
                    <tr>
                        <th className="header" colSpan="2">30 Oct 2024 - 30 Sep 2026</th>
                    </tr>
                    </thead>
                    <thead>
                    <tr>
                        <th></th>
                        <th className="price">Join In Tour</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr>
                        <td className="name">Economy 2*+ Hotels</td>
                        <td className="price">
                        <span className="price-origin">$1,224</span><br className="visible-xs" />
                        <div className="p-from">
                            <span className="margin-left-7 margin-right-3">USD</span>
                            <span className="text-price">$979</span>
                        </div>
                        </td>
                    </tr>
                    <tr>
                        <td className="name">Superior 3* Hotels</td>
                        <td className="price">
                        <span className="price-origin">$1,349</span><br className="visible-xs" />
                        <div className="p-from">
                            <span className="margin-left-7 margin-right-3">USD</span>
                            <span className="text-price">$1,079</span>
                        </div>
                        </td>
                    </tr>
                    <tr>
                        <td className="name">First Class 4* Hotels</td>
                        <td className="price">
                        <span className="price-origin">$1,561</span><br className="visible-xs" />
                        <div className="p-from">
                            <span className="margin-left-7 margin-right-3">USD</span>
                            <span className="text-price">$1,249</span>
                        </div>
                        </td>
                    </tr>
                    <tr>
                        <td className="name">Deluxe 5* Hotels</td>
                        <td className="price">
                        <span className="price-origin">$2,099</span><br className="visible-xs" />
                        <div className="p-from">
                            <span className="margin-left-7 margin-right-3">USD</span>
                            <span className="text-price">$1,679</span>
                        </div>
                        </td>
                    </tr>
                    </tbody>
                </table>
                <div className="tour-price-note margin-bottom-10 margin-top-5">
                    <b>Notes:</b>
                    <ul>
                    <li>*All prices are based on per adult, in Double/Twin sharing</li>
                    <li>Surcharge will be applied for single traveler or single room request</li>
                    </ul>
                </div>
                <div className="row">
                    <div className="col-xs-12 text-center margin-bottom-20">
                    <button
                        onClick={() => window.location.href = 'https://www.bestpricetravel.com/inquiring?t=highlights-of-vietnam-12-days'}
                        rel="nofollow"
                        className="btn btn-orange btn-inquire btn-lg"
                    >
                        Inquire Now
                    </button>
                    </div>
                </div>
                </div>
                <div id="tab_reviews" className="margin-top-60">
                <div className="bgr-review-header">
                    <h2 id="h_tab_reviews" className="text-center">Customer Reviews</h2>
                </div>
                <div id="review_content" className="review_content">
                    <div className="reviews-panel">
                    <div id="rev_total" className="rev_total">
                        <div className="rev-title">
                        <div className="title">Overall Rating</div>
                        <p className="text-left font-14">Based on <strong>157</strong> customer's reviews</p>
                        </div>
                        <div className="rev_total__number">
                        <div id="rev_total_score_number" className="rev_total__score_number bg-choice">9.4</div>
                        <div className="rev_total__lang">
                            <span className="rev_total__lang__text">Excellent</span>
                        </div>
                        </div>
                        <button
                        className="btn btn-block btn-create-review"
                        onClick={() => window.location.href = 'https://www.bestpricetravel.com/write-review?type=Tour&service=highlights-of-vietnam-12-days'}
                        >
                        Write your review
                        </button>
                    </div>
                    <div className="breakdown-score-wrapper">
                        <div className="trip-rating">
                        <div className="bpv-color-title title">Traveler rating</div>
                        <ul id="reviewTravelerType" className="reviewTravelerType">
                            <li>
                            <div className="b-line"></div>
                            <span id="id_review_5" className="review_filter lbl1" data-url="review-highlights-of-vietnam-12-days.html?tour_id=300&review_for_type=0&review_score_types=5">
                                <span className="input_checkbox" id="review_5"></span>
                                <label htmlFor="review_5" className="text-5">Excellent</label>
                            </span>
                            <span className="pull-right">134</span>
                            </li>
                            <li>
                            <div className="b-line"></div>
                            <span id="id_review_4" className="review_filter lbl1" data-url="review-highlights-of-vietnam-12-days.html?tour_id=300&review_for_type=0&review_score_types=4">
                                <span className="input_checkbox" id="review_4"></span>
                                <label htmlFor="review_4" className="text-4">Very good</label>
                            </span>
                            <span className="pull-right">22</span>
                            </li>
                            <li>
                            <div className="b-line"></div>
                            <span id="id_review_3" className="review_filter lbl1" data-url="review-highlights-of-vietnam-12-days.html?tour_id=300&review_for_type=0&review_score_types=3">
                                <span className="input_checkbox" id="review_3"></span>
                                <label htmlFor="review_3" className="text-3">Average</label>
                            </span>
                            <span className="pull-right">1</span>
                            </li>
                            <li className="text-unhighlight">
                            <div className="b-line"></div>
                            <span id="id_review_2" className="lbl1" data-url="review-highlights-of-vietnam-12-days.html?tour_id=300&review_for_type=0&review_score_types=2">
                                <span className="input_checkbox un_check" id="review_2"></span>
                                <label htmlFor="review_2" className="text-2">Poor</label>
                            </span>
                            <span className="pull-right">0</span>
                            </li>
                            <li className="text-unhighlight">
                            <div className="b-line"></div>
                            <span id="id_review_1" className="lbl1" data-url="review-highlights-of-vietnam-12-days.html?tour_id=300&review_for_type=0&review_score_types=1">
                                <span className="input_checkbox un_check" id="review_1"></span>
                                <label htmlFor="review_1" className="text-1">Terrible</label>
                            </span>
                            <span className="pull-right">0</span>
                            </li>
                        </ul>
                        </div>
                        <div className="trip-type">
                        <div className="bpv-color-title title" data-toggle="collapse1" href="#reviewTravelerTypeFilter">
                            Score breakdown
                        </div>
                        <ul id="reviewTravelerTypeFilter" className="reviewTravelerTypeFilter collapse in">
                            <li><div className="b-line"></div><span className="lbl1">Itinerary</span><span className="pull-right">9.6</span></li>
                            <li><div className="b-line"></div><span className="lbl1">Food/Drink</span><span className="pull-right">9.3</span></li>
                            <li><div className="b-line"></div><span className="lbl1">Tour guide</span><span className="pull-right">9.5</span></li>
                            <li><div className="b-line"></div><span className="lbl1">Enter/act</span><span className="pull-right">9.4</span></li>
                            <li><div className="b-line"></div><span className="lbl1">Accommodations</span><span className="pull-right">9.3</span></li>
                        </ul>
                        </div>
                    </div>
                    </div>
                    <div id="review_list">
                    <div id="comments_list" className="comment_list">
                        <div className="comment_list__item">
                        <div className="comment_list__item__user">
                            <div className="comment_list__item__user__score">
                            <div className="comment_list__item__user__score__number bg-choice">10.0</div>
                            <div className="comment_list__item__user__score__text">
                                <div className="comment_list__item__user__score__text__name">
                                <span className="text-choice">Excellent</span>
                                <span className="comment_list__item__user__score__text__dash">-</span> Mr. Peter H
                                <div className="color-gray review-country font-12 margin-top-5 margin-bottom-5">
                                    <span className="g_country">United States</span>
                                    <img
                                    className="img_country"
                                    loading="lazy"
                                    height="13"
                                    width="17"
                                    alt="United States"
                                    src="https://d13jio720g7qcs.cloudfront.net/assets/icon/country/us.png"
                                    />
                                </div>
                                </div>
                                <div className="comment_list__item__user__score__text__date">02/11/2024</div>
                            </div>
                            </div>
                        </div>
                        <div className="comment_list__item__content">
                            <div className="comment_list__item__content__positive">
                            <p className="comments_good">
                                <span id="good_0_short">
                                I just finished the Highlights of Vietnam 12 Days tour, and it was absolutely fantastic! Hang/Moon from BestPrice Travel made sure everything went off without a hitch. She took the time to understand my preferences and arranged all the details—hotels, flights, transfers, and guides. The whole trip…
                                <span className="btn-link">
                                    More
                                </span>
                                </span>
                                <span style={{ display: 'none' }} id="good_0_full">
                                I just finished the Highlights of Vietnam 12 Days tour, and it was absolutely fantastic! Hang/Moon from BestPrice Travel made sure everything went off without a hitch. She took the time to understand my preferences and arranged all the details—hotels, flights, transfers, and guides. The whole trip was smooth, with no delays or hiccups, so I could just relax and immerse myself in the beauty and culture of Vietnam. Every part of the itinerary was perfectly planned, and I got to see all the must-visit spots without feeling rushed. The food and drinks along the way were amazing, definitely deserve a 10/10. If you're looking for a well-organized and authentic travel experience, I can’t recommend BestPrice Travel enough. Thanks for an unforgettable trip!
                                <span className="btn-link">
                                    Less
                                </span>
                                </span>
                            </p>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div className="review-paging">
                        <div className="link">Display&nbsp;<b>1</b>&nbsp;-&nbsp;<b>5</b>&nbsp;of&nbsp;<b>157</b></div>
                        <ul className="pagination">
                        <li className="active"><span>1<span className="sr-only">(current)</span></span></li>
                        <li><span data-url="review-highlights-of-vietnam-12-days.html?tour_id=300&review_for_type=0&page=5" data-ci-pagination-page="2">2</span></li>
                        <li><span data-url="review-highlights-of-vietnam-12-days.html?tour_id=300&review_for_type=0&page=5" data-ci-pagination-page="2" rel="next">Next</span></li>
                        <li><span data-url="review-highlights-of-vietnam-12-days.html?tour_id=300&review_for_type=0&page=155" data-ci-pagination-page="32">Last</span></li>
                        </ul>
                    </div>
                    </div>
                </div>
                </div>
            </div>
        </div>

        {/* reasons-to-choose */}
        <div className="reasons-to-choose">
          <label className="title">5 Reasons to choose BestPrice Travel</label>
          <div className="reasons-to-choose-list container">

            <div className="reasons-item">
              <i className="ico-trophy"></i>
              <div className="d-flex-service">
                <label className="reasons-item-title">15+ Years of Experience</label>
                <div className="reasons-item-des">
                  Excellent services highly rated by Tripadvisor Travelers' Choice
                </div>
              </div>
            </div>

            <div className="reasons-item">
              <i className="ico-route"></i>
              <div className="d-flex-service">
                <label className="reasons-item-title">Operation by local experts</label>
                <div className="reasons-item-des">
                  5,000+ reliable partners &amp; local specialists in the Southeast Asia
                </div>
              </div>
            </div>

            <div className="reasons-item">
              <i className="ico-like-shapes"></i>
              <div className="d-flex-service">
                <label className="reasons-item-title">Best price guarantee</label>
                <div className="reasons-item-des">
                  Reasonable prices and exclusive deals at the best value
                </div>
              </div>
            </div>

            <div className="reasons-item">
              <i className="ico-money"></i>
              <div className="d-flex-service">
                <label className="reasons-item-title">Money back guarantee</label>
                <div className="reasons-item-des">
                  Transparent refund policy in case of unqualified services
                </div>
              </div>
            </div>

            <div className="reasons-item">
              <i className="ico-support-24"></i>
              <div className="d-flex-service">
                <label className="reasons-item-title">24/7 Local Support</label>
                <div className="reasons-item-des">
                  Always connected anytime you need instant support
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Review section */}
        <div className="container read-real-review margin-top-40">
          <label className="title">Read reviews about us on trusted platforms</label>
          <div className="read-real-review-list">
            
            {/* Review Item Image */}
            <div className="review-item-img">
              <img
                className="margin-bottom-10 lazy-images"
                width="179"
                height="89"
                src="https://d13jio720g7qcs.cloudfront.net/assets/img/icon/tripadvisor-2024.png"
                alt="tripadvisor"
              />
              <div className="d-flex-review">
                <div className="out-of margin-bottom-10">4.9 (out of 5)</div>
                <img
                  width="95"
                  height="18"
                  className="margin-bottom-10 lazy-images"
                  src="https://d13jio720g7qcs.cloudfront.net/assets/img/icon/star-trip.png"
                  alt="tripadvisor"
                />
                <div>
                  <img
                    width="95"
                    height="24"
                    className="lazy-images"
                    src="https://d13jio720g7qcs.cloudfront.net/assets/img/icon/trustpilot.png"
                    alt="trustpilot"
                  />
                </div>
              </div>
            </div>

            {/* Review 1 */}
            <div className="review-item-content display-webkit-box">
              <i className="ico-comma-right">
                We had a great experience in vietnam
              </i>
              <div className="review-item-content-star">
                <img
                  className="lazy-images"
                  width="89"
                  height="16"
                  src="https://d13jio720g7qcs.cloudfront.net/assets/img/icon/circle-trip.png"
                  alt="icon circle"
                />{" "}
                by Trustpilot
              </div>
              <div className="review-item-content-des content-des-0">
                We had a great experience in vietnam, even that we have to change
                our plans due typhoon Yagi, the help and support from Best Price
                Travel and specially from Anna was superb!!! Lin the guide and the
                driver were very friendly. I gladly recommend them, we can’t wait to
                return to Vietnam !!! Anna thanks and extend our gratitude to your
                team!!!
              </div>
              <div className="review-more" id="content-des-0">Read more</div>
              <div className="date">2024-09-02, Mario</div>
            </div>

            {/* Review 2 */}
            <div className="review-item-content display-webkit-box">
              <i className="ico-comma-right">
                Hanoi city tour on motorbike - best experience ever! Whow!!!! Thanks to Mr Tom.
              </i>
              <div className="review-item-content-star">
                <img
                  className="lazy-images"
                  width="89"
                  height="16"
                  src="https://d13jio720g7qcs.cloudfront.net/assets/img/icon/circle-trip.png"
                  alt="icon circle"
                />{" "}
                by Tripadvisor
              </div>
              <div className="review-item-content-des content-des-1">
                We used Bestpice Travel. Our consultant was Hang Moon - the best
                consultant ever! The guide that took us on the motorbike (Mr Tom)
                was simply the best! It was a wonderful experience (and it was
                raining!!).
              </div>
              <div className="review-more" id="content-des-1">Read more</div>
              <div className="date">2024-09-01, ohstudios2</div>
            </div>

            {/* Review 3 */}
            <div className="review-item-content display-webkit-box">
              <i className="ico-comma-right">3 day Ha Long Bay experience</i>
              <div className="review-item-content-star">
                <img
                  className="lazy-images"
                  width="89"
                  height="16"
                  src="https://d13jio720g7qcs.cloudfront.net/assets/img/icon/circle-trip.png"
                  alt="icon circle"
                />{" "}
                by Tripadvisor
              </div>
              <div className="review-item-content-des content-des-2">
                We organised with the brilliant Mia Nguyen at Best Price travel for
                a 3 day, 2 night tour with Orchid cruises on their nostalgia boat.
                Mia’s help and organisation was brilliant. Due to the typhoon we had
                to change plans but she was helpful, friendly and organised
                throughout. We genuinely could not have asked for more from her. The
                boat was clean, comfortable and with some absolutely brilliant
                staff. We are well, plenty of options and lots of food available.
                The trips we took from the boat were even better than expected. An
                amazing experience.
              </div>
              <div className="review-more" id="content-des-2">Read more</div>
              <div className="date">2024-09-01, Gav S</div>
            </div>

          </div>
        </div>
      
        {/* QuestionsAndAnswers */}
          <section className="question">
            <div className="container question">
                <div className="content-width-850">
                    <div className="question__title">
                        <h2 id="h_qa">Questions &amp; Answers <strong>(28)</strong></h2>
                        <div className="ask-question" data-toggle="modal" data-target="#questions_modal">Ask a Question</div>
                    </div>
                    <div className="question__list">
                        <div itemscope itemtype="https://schema.org/QAPage">
                            <div className="question__item item" itemprop="mainEntity" itemscope itemtype="https://schema.org/Question">
                                <div className="question__item__question item-q-a">
                                    <div className="q-a-content" data-user-name="lee ru">
                                        <div className="col-info" data-question-id="9689">
                                            <div className="col-icon">
                                                <div className="col-icon-text">
                                                    <i className="ico-q-review"></i>
                                                    <span className="text-q-review" data-text="lee ru">l</span>
                                                </div>
                                                <div className="q-info">
                                                    <label>lee ru</label>
                                                    <span className="font-14">09/08/2025</span>
                                                </div>
                                            </div>
                                            <div className="q-detail" itemprop="name">
                                                <p>Is there a fee for single supplement?</p>
                                            </div>
                                            <div className="row-reply">
                                                <span className="a-reply" data-id="a_reply_9689">
                                                    <i className="ico-reply"></i>
                                                    <span>1</span> Reply
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="question__item__answer item-q-a a_reply_9689">
                                    <span className="hide" itemprop="answerCount">1</span>
                                    <div className="q-a-content answer-7755" data-user-name="BestPrice">
                                        <div className="col-info" itemprop="acceptedAnswer" itemscope itemtype="https://schema.org/Answer">
                                            <div className="col-icon">
                                                <i className="ico-logo"></i>
                                                <div className="q-info a-info">
                                                    <label>BestPrice</label>
                                                    <span>09/08/2025</span>
                                                </div>
                                            </div>
                                            <div className="q-detail" itemprop="text">
                                                <p>@lee ru: Yes single surcharge based on the hotel class you choose.</p>
                                            </div>
                                            <div className="row-reply">
                                                <span className="a-vote margin-right-20" onClick={() => vote_answer(7755)}>
                                                    <i className="ico-like"></i>
                                                    <span className="number-vote" itemprop="upvoteCount">1 Like</span>
                                                </span>
                                                <span className="a-reply"><i className="ico-reply"></i> Reply</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="question__item__reply"></div>
                            </div>
                        </div>

                        <div itemscope itemtype="https://schema.org/QAPage">
                            <div className="question__item item" itemprop="mainEntity" itemscope itemtype="https://schema.org/Question">
                                <div className="question__item__question item-q-a">
                                    <div className="q-a-content" data-user-name="Susan Hamilton">
                                        <div className="col-info" data-question-id="9386">
                                            <div className="col-icon">
                                                <div className="col-icon-text">
                                                    <i className="ico-q-review"></i>
                                                    <span className="text-q-review" data-text="Susan Hamilton">S</span>
                                                </div>
                                                <div className="q-info">
                                                    <label>Susan Hamilton</label>
                                                    <span className="font-14">24/11/2024</span>
                                                </div>
                                            </div>
                                            <div className="q-detail" itemprop="name">
                                                <p>Interested in traveling in Jan 25 on 10 or 12 day tour. What hotels do you use and what Halong Bay Cruise in the 4 star bracket? What is the age group of the people on the tours?</p>
                                            </div>
                                            <div className="row-reply">
                                                <span className="a-reply" data-id="a_reply_9386">
                                                    <i className="ico-reply"></i>
                                                    <span>1</span> Reply
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="question__item__answer item-q-a a_reply_9386">
                                    <span className="hide" itemprop="answerCount">1</span>
                                    <div className="q-a-content answer-7544" data-user-name="BestPrice">
                                        <div className="col-info" itemprop="acceptedAnswer" itemscope itemtype="https://schema.org/Answer">
                                            <div className="col-icon">
                                                <i className="ico-logo"></i>
                                                <div className="q-info a-info">
                                                    <label>BestPrice</label>
                                                    <span>25/11/2024</span>
                                                </div>
                                            </div>
                                            <div className="q-detail" itemprop="text">
                                                <p>Hi! As our classic 10 or 12-day tour is suitable with all tourists, so it's possible that you will meet new friends from all ages during your trip. Please check your email for more information about your trip including a detailed quotation and accommodation information.</p>
                                            </div>
                                            <div className="row-reply">
                                                <span className="a-vote margin-right-20" onClick={() => vote_answer(7544)}>
                                                    <i className="ico-like"></i>
                                                    <span className="number-vote" itemprop="upvoteCount">1 Like</span>
                                                </span>
                                                <span className="a-reply"><i className="ico-reply"></i> Reply</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="question__item__reply"></div>
                            </div>
                        </div>

                        <div itemscope itemtype="https://schema.org/QAPage">
                            <div className="question__item item" itemprop="mainEntity" itemscope itemtype="https://schema.org/Question">
                                <div className="question__item__question item-q-a">
                                    <div className="q-a-content" data-user-name="Phil">
                                        <div className="col-info" data-question-id="9197">
                                            <div className="col-icon">
                                                <div className="col-icon-text">
                                                    <i className="ico-q-review"></i>
                                                    <span className="text-q-review" data-text="Phil">P</span>
                                                </div>
                                                <div className="q-info">
                                                    <label>Phil</label>
                                                    <span className="font-14">07/10/2024</span>
                                                </div>
                                            </div>
                                            <div className="q-detail" itemprop="name">
                                                <p>I will be in HCM from 21 October, work in HCM until 24 then, free for holiday time from 25 October and expect to leave Vietnam around 6 November to return to Sydney. Return flight is not booked yet. Is this tour available around these dates? I am travelling with my wife. She is not able to climb big staircases and does not want to have train travel. Thanks</p>
                                            </div>
                                            <div className="row-reply">
                                                <span className="a-reply" data-id="a_reply_9197">
                                                    <i className="ico-reply"></i>
                                                    <span>1</span> Reply
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="question__item__answer item-q-a a_reply_9197">
                                    <span className="hide" itemprop="answerCount">1</span>
                                    <div className="q-a-content answer-7451" data-user-name="BestPrice">
                                        <div className="col-info" itemprop="acceptedAnswer" itemscope itemtype="https://schema.org/Answer">
                                            <div className="col-icon">
                                                <i className="ico-logo"></i>
                                                <div className="q-info a-info">
                                                    <label>BestPrice</label>
                                                    <span>07/10/2024</span>
                                                </div>
                                            </div>
                                            <div className="q-detail" itemprop="text">
                                                <p>@Phil: We have available for those dates and no train travel or climb. You can confident to book now.</p>
                                            </div>
                                            <div className="row-reply">
                                                <span className="a-vote margin-right-20" onClick={() => vote_answer(7451)}>
                                                    <i className="ico-like"></i>
                                                    <span className="number-vote" itemprop="upvoteCount">1 Like</span>
                                                </span>
                                                <span className="a-reply"><i className="ico-reply"></i> Reply</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="question__item__reply"></div>
                            </div>
                        </div>

                        <div itemscope itemtype="https://schema.org/QAPage">
                            <div className="question__item item" itemprop="mainEntity" itemscope itemtype="https://schema.org/Question">
                                <div className="question__item__question item-q-a">
                                    <div className="q-a-content" data-user-name="Matthew Sum">
                                        <div className="col-info" data-question-id="8879">
                                            <div className="col-icon">
                                                <div className="col-icon-text">
                                                    <i className="ico-q-review"></i>
                                                    <span className="text-q-review" data-text="Matthew Sum">M</span>
                                                </div>
                                                <div className="q-info">
                                                    <label>Matthew Sum</label>
                                                    <span className="font-14">20/06/2024</span>
                                                </div>
                                            </div>
                                            <div className="q-detail" itemprop="name">
                                                <p>Hi, What are the departure dates and prices in December for the Highlights of Vietnam from North to South 12 days tour?</p>
                                            </div>
                                            <div className="row-reply">
                                                <span className="a-reply" data-id="a_reply_8879">
                                                    <i className="ico-reply"></i>
                                                    <span>1</span> Reply
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="question__item__answer item-q-a a_reply_8879">
                                    <span className="hide" itemprop="answerCount">1</span>
                                    <div className="q-a-content answer-7217" data-user-name="BestPrice">
                                        <div className="col-info" itemprop="acceptedAnswer" itemscope itemtype="https://schema.org/Answer">
                                            <div className="col-icon">
                                                <i className="ico-logo"></i>
                                                <div className="q-info a-info">
                                                    <label>BestPrice</label>
                                                    <span>20/06/2024</span>
                                                </div>
                                            </div>
                                            <div className="q-detail" itemprop="text">
                                                <p>@Matthew Sum: Our date in Dec 3, 5, 7, 10, 12, 14, 17, 19, 21, 24, 26, 28.</p>
                                            </div>
                                            <div className="row-reply">
                                                <span className="a-vote margin-right-20" onClick={() => vote_answer(7217)}>
                                                    <i className="ico-like"></i>
                                                    <span className="number-vote" itemprop="upvoteCount">1 Like</span>
                                                </span>
                                                <span className="a-reply"><i className="ico-reply"></i> Reply</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="question__item__reply"></div>
                            </div>
                        </div>

                        <div itemscope itemtype="https://schema.org/QAPage">
                            <div className="question__item item" itemprop="mainEntity" itemscope itemtype="https://schema.org/Question">
                                <div className="question__item__question item-q-a">
                                    <div className="q-a-content" data-user-name="Antonette Goosen">
                                        <div className="col-info" data-question-id="8848">
                                            <div className="col-icon">
                                                <div className="col-icon-text">
                                                    <i className="ico-q-review"></i>
                                                    <span className="text-q-review" data-text="Antonette Goosen">A</span>
                                                </div>
                                                <div className="q-info">
                                                    <label>Antonette Goosen</label>
                                                    <span className="font-14">10/06/2024</span>
                                                </div>
                                            </div>
                                            <div className="q-detail" itemprop="name">
                                                <p>Is December a good time for tour for family of 5?</p>
                                            </div>
                                            <div className="row-reply">
                                                <span className="a-reply" data-id="a_reply_8848">
                                                    <i className="ico-reply"></i>
                                                    <span>1</span> Reply
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="question__item__answer item-q-a a_reply_8848">
                                    <span className="hide" itemprop="answerCount">1</span>
                                    <div className="q-a-content answer-7189" data-user-name="BestPrice">
                                        <div className="col-info" itemprop="acceptedAnswer" itemscope itemtype="https://schema.org/Answer">
                                            <div className="col-icon">
                                                <i className="ico-logo"></i>
                                                <div className="q-info a-info">
                                                    <label>BestPrice</label>
                                                    <span>10/06/2024</span>
                                                </div>
                                            </div>
                                            <div className="q-detail" itemprop="text">
                                                <p>@Antonette Goosen: Yes, December is a bit cold in the North but still a good time to travel. Please let me know your preferred date then our travel consultant will send you details.</p>
                                            </div>
                                            <div className="row-reply">
                                                <span className="a-vote margin-right-20" onClick={() => vote_answer(7189)}>
                                                    <i className="ico-like"></i>
                                                    <span className="number-vote" itemprop="upvoteCount">1 Like</span>
                                                </span>
                                                <span className="a-reply"><i className="ico-reply"></i> Reply</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="question__item__reply"></div>
                            </div>
                        </div>

                        <div className="text-center">
                            <button className="btn-more-question" id="btn_more_question" onClick={show_more_questions}>
                                Show more <strong>(23)</strong>
                                <i className="ico-chevron-down margin-left-3"></i>
                            </button>
                        </div>
                        <div className="input-reply">
                            <textarea className="text-reply" name="answer_content" id="answer_content" cols="30" rows="3"></textarea>
                            <button className="btn btn-default btn-block btn-reply" data-toggle="modal" data-target="#answer_modal">Send</button>
                            <div className="clearfix"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>  
        
        {/* Hidden inputs */}
      <input type="hidden" value="" name="bp_xs_id" id="bp_xs_id" />
      <input type="hidden" value="" name="bp_date" id="bp_date" />
      <input type="hidden" value="en" id="region_code" />

      {/* Modal */}
      <div
        className="modal fade"
        id="modalVideo"
        tabIndex={-1}
        role="dialog"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg" role="document">
          <div className="modal-content">
            <button
              type="button"
              className="close"
              data-dismiss="modal"
              aria-label="Close"
            >
              <span aria-hidden="true"> </span>
            </button>
            <div className="modal-body" style={{ padding: 0 }}>
              <div
                className="lazyframe"
                id="modalVideoSrc"
                data-vendor="youtube"
              ></div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Detail;
