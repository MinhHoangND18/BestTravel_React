import React, { useState } from "react";
import { useEffect} from "react";
import { useNavigate } from 'react-router-dom';
import Slider from "react-slick";
// import '../assets/css/video_button.css';
// import '../assets/css/search_form.css';
// import '../assets/css/col_left.css';
// import '../assets/css/TourSearchForm.css';
// import '../assets/css/SearchForm_Title.css';
// import '../assets/css/banner.css';
// import '../assets/css/core-value_item';

import "../assets/css/sticky.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "@fortawesome/fontawesome-free/css/all.css";
import "../assets/css/react-datepicker.css";
import { Link } from 'react-router-dom';
// import "./index.css";

const BodyMain = () => {
  const [sortBy, setSortBy] = useState("recommended");
  const [selectedTab, setSelectedTab] = useState(-1);
  const [favourites, setFavourites] = useState([]);
  const [destination /*, setDestination*/] = useState("Vietnam");
  const [durationValue, setDurationValue] = useState("");
  const [durationText, setDurationText] = useState("All Duration");
  //   const [travelStyle, setTravelStyle] = useState("");
const [expanded, setExpanded] = useState([false, false, false]);
;

  const [showDurationPopup, setShowDurationPopup] = useState(false);
  //   const [showTravelStylesPopup, setShowTravelStylesPopup] = useState(false);
  const [selected, setSelected] = useState("0");
  const [departureDate, setDepartureDate] = useState(new Date());
  const [showMoreDestinations, setShowMoreDestinations] = useState(false);
  const [showMoreStyles, setShowMoreStyles] = useState(false);
  const [showHighlights, setShowHighlights] = useState(false);
  // const [expanded, setExpanded] = useState(false);

  const toggleDestinations = () =>
    setShowMoreDestinations(!showMoreDestinations);
  const toggleStyles = () => setShowMoreStyles(!showMoreStyles);

  const toggleHighlights = () => setShowHighlights(!showHighlights);
    const navigate = useNavigate();

  // Hàm chuyển đến trang detail
  const goToDetail = () => {
    navigate('/detail');
  };
  const videoUrl = "https://www.youtube.com/embed/bu_DZEJo9C8";
  const logoUrl =
    "https://d13jio720g7qcs.cloudfront.net/assets/img/logo-ytb.svg";

  const validateSearch = () => {
    if (!destination) {
      alert("Please enter destination");
      return false;
    }
    if (!departureDate) {
      alert("Please select departure date");
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateSearch()) {
      // Nếu cần submit form thực, có thể dùng e.target.submit()
      alert("Form valid - ready to submit");
    }
  };

  const toggleDurationPopup = () => {
    setShowDurationPopup(!showDurationPopup);
  };

  //       const handleToggle = () => {
  //     setExpanded(!expanded);
  //     // gọi API hoặc xử lý show_more_list() nếu bạn đã có
  //     // show_more_list();
  //   };

  const show_more_list = () => {
    console.log("show_more_list() được gọi");
    // logic xử lý bạn đã có sẵn
  };
  //   const toggleTravelStylesPopup = () => {
  //     setShowTravelStylesPopup(!showTravelStylesPopup);
  //   };
  const selectDuration = (value, text) => {
    setDurationValue(value);
    setDurationText(text);
    setShowDurationPopup(false);
  };

  //   const selectTravelStyle = (val) => {
  //     setTravelStyle(val);
  //     setShowTravelStylesPopup(false);
  //   };

  const buttons = [
    {
      col: "col-1",
      icon: "ico-sort",
      label: "Sort by",
      target: "#bpv_sort_tour",
    },
    {
      col: "col-2",
      icon: "ico-clock",
      label: "Durations",
      target: "#bpv_duration_tour",
    },
    {
      col: "col-3",
      icon: "ico-filter",
      label: "Filters",
      target: "#bpv_filter_tour",
    },
  ];

  //   const handleTabFilter = (type) => {
  //         console.log("Clicked:", type);
  //         // viết logic filter ở đây
  //     };
  const tabs = [
    { id: -1, label: "Top 10 2025" },
    { id: 19, label: "Highlight Tours" },
    { id: 15, label: "Family Holidays" },
    { id: 38, label: "Food Tours" },
    { id: 17, label: "Beach Holidays" },
    { id: 146, label: "Small Group" },
  ];

  const tours = [
    {
      id: 300,
      title: "Highlights of Vietnam from North to South 12 days",
      url: "https://www.bestpricetravel.com/vietnam-tours/highlights-of-vietnam-12-days.html",
      reviewScore: 9.4,
      reviewText: "Excellent",
      reviewCount: 157,
      reviewSnippet:
        "In general the guides were excellent and I would have given them 10. The one in…",
      reviewer: "Mr. Paulina Martinez Howard",
      countryFlag:
        "https://d13jio720g7qcs.cloudfront.net/assets/icon/country/sg.png",
      country: "Singapore",
      route:
        "Hanoi - Halong Bay - Hoi An - Hue - Ho Chi Minh City - Cu Chi Tunnels - Mekong Delta",
      priceOrigin: 1224,
      priceDiscount: 955,
      discount: "20% off",
      offers: [
        { type: "promotion", text: "Golden Day Special" },
        {
          type: "gift",
          text: "Enjoy a $20 dinner gift voucher per guest in Hanoi",
        },
      ],
      theme: "Nature, Cultural",
      suitable: "Seniors, Group Travel",
      highlights: [
        "A perfect journey for first-time visitors to Vietnam, offering deep experiences of culture, nature, and people.",
        "From ancient Hanoi to the poetic Hoi An, from the majestic Ha Long to the bustling Ho Chi Minh City, this journey will offer you an unforgettable experience.",
        "Let's immerse yourself in history at the Hue Imperial Citadel, Cu Chi Tunnels, ancient pagodas, and bustling old quarters.",
        "A highlight of any trip to Vietnam is a night cruise through the breathtaking Halong Bay.",
        "Save money, make new friends, and enjoy personal space with our small group tours.",
      ],
      img: "https://d13jio720g7qcs.cloudfront.net/images/tours/544_306/66cd3179db719.jpg",
      map: "https://d13jio720g7qcs.cloudfront.net/images/tours/origin/68999d14be962.png",
    },
  ];

  //         const reviews = [
  //   {
  //     id: 1,
  //     title: "We had a great experience in vietnam",
  //     author: "Trustpilot",
  //     content:
  //       "We had a great experience in vietnam, even that we have to change our plans due typhoon Yagi, the help and support from Best Price Travel and specially from Anna was excellent.",
  //     shortContent:
  //       "We had a great experience in vietnam, even that we have to change our plans due typhoon Yagi, the help and support from Best Price Travel and specially from Anna...",
  //     date: "2024-09-02",
  //     user: "Mario",
  //   },
  //   {
  //     id: 2,
  //     title: "Hanoi city tour on motorbike - best experience ever! Whow!!!! Thanks to Mr Tom.",
  //     author: "Tripadvisor",
  //     content:
  //       "We used BestPrice Travel. Our consultant was Hang Moon - the best consultant ever! The guide that took us on the motorbike (Mr Tom) was simply the best! It was a lifetime experience.",
  //     shortContent:
  //       "We used BestPrice Travel. Our consultant was Hang Moon - the best consultant ever! The guide that took us on the motorbike (Mr Tom) was simply the best! It was a...",
  //     date: "2024-09-01",
  //     user: "ohstudios2",
  //   },
  //   {
  //     id: 3,
  //     title: "3 day Ha Long Bay experience",
  //     author: "Tripadvisor",
  //     content:
  //       "We organised with the brilliant Mia Nguyen at Best Price Travel for a 3 day, 2 night tour with Orchid cruises on their nostalgia boat. Mia’s help and organisation was brilliant.",
  //     shortContent:
  //       "We organised with the brilliant Mia Nguyen at Best Price Travel for a 3 day, 2 night tour with Orchid cruises on their nostalgia boat. Mia’s help and organisation was brilliant....",
  //     date: "2024-09-01",
  //     user: "Gav S",
  //   },
  // ];

  const toggleExpand = (id) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  //  const coreValues = [
  //     {
  //       icon: 'ico-like-shapes',
  //       label: 'Best Price guaranteed',
  //     },
  //     {
  //       icon: 'ico-heart-edit',
  //       label: 'Customizable by local experts',
  //     },
  //     {
  //       icon: 'ico-money',
  //       label: 'Money back guarantee',
  //     },
  //   ];

  const tour = tours[0];

  const handleFavourite = (tourId) => {
    setFavourites((prev) =>
      prev.includes(tourId)
        ? prev.filter((id) => id !== tourId)
        : [...prev, tourId]
    );
  };
  const handleTabClick = (id) => {
    setSelectedTab(id);
  };

  const handleReviewClick = () => {
    window.location.href = `${tour.url}#review`;
  };

  const handleQuickContact = (id, param1, param2) => {
    // Thay thế logic cho quick_contact_modal
    console.log(`Quick contact for tour ${id}, params: ${param1}, ${param2}`);
  };

  //          const handleFavourite = (id, type) => {
  //     console.log(`Favourite clicked for ${type}_${id}`);
  //   };

  const sortOptions = [
    { value: "recommended", label: "BestPrice Recommends" },
    { value: "price_low_high", label: "Price: Lowest" },
    { value: "price_high_low", label: "Price: Highest" },
    { value: "review_score", label: "Review Score" },
  ];

  const handleSortChange = (value) => {
    setSortBy(value);
    console.log("Sort by:", value);
    // Sau này bạn thay console.log bằng API call hoặc filter data
  };
  // const sort_by = (type) => {
  //     console.log("Sort by:", type);
  //     setSortBy(type);
  // };

  // const durations = [
  //     { id: 5, label: "Under 4 days" },
  //     { id: 6, label: "4 – 6 days" },
  //     { id: 7, label: "7 – 10 days" },
  //     { id: 8, label: "11 – 15 days" },
  //     { id: 9, label: "Over 15 days" },
  // ];

  // const destinations = [
  //     { id: 30, label: "Hanoi" },
  //     { id: 5, label: "Halong Bay" },
  //     { id: 13, label: "Hoi An" },
  //     { id: 14, label: "Ho Chi Minh City" },
  //     { id: 3, label: "Hue" },
  //     { id: 7, label: "Sapa", hidden: true },
  //     { id: 52, label: "Nha Trang", hidden: true },
  //     { id: 32, label: "Ninh Binh", hidden: true },
  //     { id: 49, label: "Da Nang", hidden: true },
  //     { id: 227, label: "Mekong Delta", hidden: true },
  // ];

  // const prices = [
  //     { id: 6, label: "Under $500" },
  //     { id: 7, label: "$500 - $1000" },
  //     { id: 8, label: "$1000 - $1500" },
  //     { id: 9, label: "$1500 - $2000" },
  //     { id: 10, label: "Over $2000" },
  // ];

  const travelStyles = [
    { id: "0", label: "All Types" },
    { id: "19", label: "Highlight Tours" },
    { id: "15", label: "Family Holidays" },
    { id: "38", label: "Food Tours" },
    { id: "146", label: "Small Group" },
    { id: "17", label: "Beach Holidays" },
    { id: "18", label: "Adventure Tours" },
    { id: "3", label: "Luxury Tours" },
    { id: "5", label: "Trekking & Hiking" },
    { id: "113", label: "Honeymoon Package" },
    { id: "47", label: "Northern Vietnam" },
    { id: "69", label: "Central Vietnam" },
    { id: "64", label: "Budget Tours" },
    { id: "48", label: "Southern Vietnam" },
    { id: "137", label: "Boat Tours" },
    { id: "58", label: "Motorbike Tours" },
    { id: "164", label: "Cycling & Bike" },
    { id: "20", label: "Golf Holidays" },
    { id: "167", label: "Medical Tours" },
    { id: "157", label: "Health, Spa & Wellness" },
    { id: "168", label: "War Tours" },
    { id: "4", label: "Private Tours" },
    { id: "169", label: "Unique Tours" },
    { id: "-1", label: "Package Tours" },
  ];

  // const renderCheckboxGroup = (name, items, classPrefix) =>
  //     items.map(({ id, label, hidden }) => (
  //     <div
  //         key={id}
  //         className={`checkbox margin-bottom-15 ${
  //         hidden ? `${classPrefix}-hidden` : ""
  //         }`}
  //         style={hidden ? { display: "none" } : {}}
  //     >
  //         <label htmlFor={`${classPrefix}_${id}`}>
  //         <input
  //             type="checkbox"
  //             name={`${name}[]`}
  //             className={`chk_filters ${classPrefix}_${id}`}
  //             id={`${classPrefix}_${id}`}
  //             value={id}
  //         />{" "}
  //         {label}
  //         </label>
  //     </div>
  //     ));

  const handleChange = (id, label) => {
    setSelected(id);
    console.log("Selected:", id, label);
    // nếu muốn lưu vào input hidden như HTML cũ thì set state khác
  };

  //modal
  const reset_filters = () => {
    // 👉 Logic reset filter ở đây
    console.log("Reset filters clicked");
  };

  const filter_results = () => {
    // 👉 Logic filter results ở đây
    console.log("Filter results clicked");
  };

  //questions
  const vote_answer = (answerId) => {
    console.log(`Voting for answer with ID: ${answerId}`);
  };
  const show_more_questions = () => {
    console.log("Showing more questions...");
  };
  const send_question = (type) => {
    console.log(`Sending question with type: ${type}`);
    // Thêm logic để gửi câu hỏi ở đây, ví dụ: gửi dữ liệu qua API hoặc cập nhật trạng thái
  };
  // const show_more_questions = () => {
  //     console.log("Show more questions clicked");
  // };

  // const vote_answer = (id) => {
  //     console.log("Vote answer id:", id);
  // };

  // const send_question = (type) => {
  //     console.log("Send question type:", type);
  // };

  useEffect(() => {
    const form = document.getElementById("frm_tour_search");
    if (!form) return;

    const handleScroll = () => {
      const triggerOffset = form.offsetTop;
      if (window.scrollY > triggerOffset) {
        form.classList.add("sticky");
      } else {
        form.classList.remove("sticky");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div id="bodymain">
      {/* <nav className="container breadcrumb-on-top">
                <ol class="breadcrumb">
                    <li class="first-visible">
                    <a href="https://www.bestpricetravel.com/" title="Home">Home</a>
                    </li>
                </ol>
            </nav>  */}
        <div className="check_rate_overview">
            <div className="check_rate_overview__content">
            <div className="check_rate__overview__name">
                <i className="ico-address"></i>
                <span className="overview_number_name">Vietnam</span>
            </div>

            <span className="border-right-form"></span>

            <div className="check_rate_overview__duration">
                <i className="ico-carbon-time"></i>
                <span className="overview_number_duration">All Duration</span>
            </div>

            <span className="border-right-form"></span>

            <div className="check_rate_overview__date">
                <i className="ico-calendar"></i>
                <span className="overview_date">20-08-2025</span>
            </div>

            <div className="btn-show-search">
                <i className="ico-chevron-down"></i>
            </div>
            </div>
        </div>

        <section className="banner banner--form">
            <div
            id="bpt-common-ad"
            className="banner__bgr hidden-sm hidden-xs"
            style={{
                background:
                "linear-gradient(0deg, rgba(0, 0, 0, 0.40) 0%, rgba(0, 0, 0, 0.20) 100%), url('https://d13jio720g7qcs.cloudfront.net/images/slide/origin/6763cceb1b4dd.jpg'), lightgray 50% / cover no-repeat",
            }}
            ></div>
            <div
            className="banner__bgr visible-sm visible-xs"
            style={{
                background:
                "linear-gradient(0deg, rgba(0, 0, 0, 0.40) 0%, rgba(0, 0, 0, 0.20) 100%), url('https://d13jio720g7qcs.cloudfront.net/images/slide/origin/6763cdac4b8ac.jpg'), lightgray 50% / cover no-repeat",
            }}
            ></div>
            <form
            id="frm_tour_search"
            className="search-form search-form--tour tour-search"
            name="frm_tour_search"
            onSubmit={handleSubmit}
            method="get"
            action="https://www.bestpricetravel.com/tour-search"
            >
            <div className="container">
                <div className="search-form__title search-form-type-2">
                {/* class="search-form__title search-form-type-2 " */}
                <h1>Customizable Vietnam Tours &amp; Travel Packages</h1>
                <div className="btn-video" data-video-url={videoUrl}>
                    <img
                    height="32"
                    width="32"
                    data-src={logoUrl}
                    alt="video"
                    className="lazy-images"
                    src={logoUrl}
                    />
                    About Vietnam
                </div>
                <div className="desc"></div>
                </div>
                <div className="search-form__content">
                <div className="search-form__content__form">
                    <div className="form-group" id="tour_destination_group">
                    <span className="icon-before">
                        <span className="ico-address icon-search-form"></span>
                        <label
                        className="label-search-form label-search-form__destination"
                        data-class=".destination-form"
                        >
                        Destination
                        </label>
                        <span
                        className="twitter-typeahead"
                        style={{
                            position: "relative",
                            display: "inline-block",
                            direction: "ltr",
                        }}
                        >
                        <input
                            type="text"
                            className="form-control input-default tt-hint"
                            value="Vietnam"
                            data-id="235"
                            data-type="3"
                            data-value="Vietnam"
                            data-placement="right"
                            data-target="#tour_des_help_cnt"
                            readOnly
                            autoComplete="off"
                            spellCheck={false}
                            tabIndex={-1}
                            style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            borderColor: "transparent",
                            boxShadow: "none",
                            opacity: 1,
                            background:
                                "none 0% 0% / auto repeat scroll padding-box border-box rgb(255, 255, 255)",
                            }}
                        />
                        <input
                            type="text"
                            className="form-control input-default tt-input"
                            name="destination"
                            id="tour_destination"
                            defaultValue="Vietnam"
                            data-id="235"
                            data-type="3"
                            data-value="Vietnam"
                            placeholder="Country, City..."
                            data-placement="right"
                            data-target="#tour_des_help_cnt"
                            autoComplete="off"
                            spellCheck={false}
                            dir="auto"
                            style={{
                            position: "relative",
                            verticalAlign: "top",
                            backgroundColor: "transparent",
                            }}
                        />
                        <pre
                            aria-hidden="true"
                            style={{
                            position: "absolute",
                            visibility: "hidden",
                            whiteSpace: "pre",
                            fontFamily: 'Roboto, "sans-serif"',
                            fontSize: 14,
                            fontStyle: "normal",
                            fontVariant: "normal",
                            fontWeight: 500,
                            wordSpacing: 0,
                            letterSpacing: 0,
                            textIndent: 0,
                            textRendering: "auto",
                            textTransform: "none",
                            }}
                        ></pre>
                        </span>
                        <span
                        className="tt-dropdown-menu"
                        style={{
                            position: "absolute",
                            top: "100%",
                            left: "0px",
                            zIndex: 100,
                            display: "none",
                            right: "auto",
                        }}
                        >
                        <div className="tt-dataset-destinations"></div>
                        </span>
                    </span>
                    </div>

                    <div className="frm-flight-from search-form__content__form__des frm-flight-from search-form__content__form__duration">
                    <i
                        className="ico-carbon-time icon-search-form"
                        data-class=".duration-form"
                    ></i>
                    <div className="search-forrm__content__from__des__input">
                        <label
                        className="label-search-form"
                        data-class=".duration-form"
                        >
                        Duration
                        </label>
                        <div
                        className="popup-form duration-form"
                        data-class="modal-search-form"
                        data-target="#duration_form"
                        data-title="Choose duration"
                        data-placement="bottom"
                        href="javascript:void(0)"
                        data-original-title=""
                        title=""
                        data-pop="1"
                        onClick={toggleDurationPopup}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                            toggleDurationPopup();
                            }
                        }}
                        >
                        {durationText}
                        </div>
                        <input
                        type="hidden"
                        className="duration-form-input"
                        name="duration"
                        value={durationValue}
                        readOnly
                        />
                        {showDurationPopup && (
                        <div id="duration_form" style={{ display: "block" }}>
                            <div className="filter_row filter_duration filter_duration_all filter_row_all">
                            <label className="radio_custom">
                                All Duration
                                <input
                                className="duration-form0"
                                type="radio"
                                value=""
                                checked={durationValue === ""}
                                onChange={() =>
                                    selectDuration("", "All Duration")
                                }
                                />
                                <span className="checkmark"></span>
                            </label>
                            </div>
                            <div className="filter_row filter_duration filter_duration_-1 filter_row_-1 first d-none">
                            <label className="radio_custom">
                                Half day
                                <input
                                className="duration-formHalfday"
                                type="radio"
                                value="Half day"
                                checked={durationValue === "Half day"}
                                onChange={() =>
                                    selectDuration("Half day", "Half day")
                                }
                                />
                                <span className="checkmark"></span>
                            </label>
                            </div>
                            <div className="filter_row filter_duration filter_duration_1 filter_row_1 d-none">
                            <label className="radio_custom">
                                1 day
                                <input
                                className="duration-form1day"
                                type="radio"
                                value="1 day"
                                checked={durationValue === "1 day"}
                                onChange={() => selectDuration("1 day", "1 day")}
                                />
                                <span className="checkmark"></span>
                            </label>
                            </div>
                            <div className="filter_row filter_duration filter_duration_2 filter_row_2 d-none">
                            <label className="radio_custom">
                                2 days
                                <input
                                className="duration-form2days"
                                type="radio"
                                value="2 days"
                                checked={durationValue === "2 days"}
                                onChange={() =>
                                    selectDuration("2 days", "2 days")
                                }
                                />
                                <span className="checkmark"></span>
                            </label>
                            </div>
                            <div className="filter_row filter_duration filter_duration_3 filter_row_3 d-none">
                            <label className="radio_custom">
                                3 days
                                <input
                                className="duration-form3days"
                                type="radio"
                                value="3 days"
                                checked={durationValue === "3 days"}
                                onChange={() =>
                                    selectDuration("3 days", "3 days")
                                }
                                />
                                <span className="checkmark"></span>
                            </label>
                            </div>
                            <div className="filter_row filter_duration filter_duration_4 filter_row_4 d-none">
                            <label className="radio_custom">
                                Over 3 days
                                <input
                                className="duration-formOver3days"
                                type="radio"
                                value="Over 3 days"
                                checked={durationValue === "Over 3 days"}
                                onChange={() =>
                                    selectDuration("Over 3 days", "Over 3 days")
                                }
                                />
                                <span className="checkmark"></span>
                            </label>
                            </div>
                            <div className="filter_row filter_duration filter_duration_5 filter_row_5 css-border">
                            <label className="radio_custom">
                                Under 4 days
                                <input
                                className="duration-formUnder4days"
                                type="radio"
                                value="Under 4 days"
                                checked={durationValue === "Under 4 days"}
                                onChange={() =>
                                    selectDuration("Under 4 days", "Under 4 days")
                                }
                                />
                                <span className="checkmark"></span>
                            </label>
                            </div>
                            <div className="filter_row filter_duration filter_duration_6 filter_row_6">
                            <label className="radio_custom">
                                4 – 6 days
                                <input
                                className="duration-form4–6days"
                                type="radio"
                                value="4 – 6 days"
                                checked={durationValue === "4 – 6 days"}
                                onChange={() =>
                                    selectDuration("4 – 6 days", "4 – 6 days")
                                }
                                />
                                <span className="checkmark"></span>
                            </label>
                            </div>
                            <div className="filter_row filter_duration filter_duration_7 filter_row_7">
                            <label className="radio_custom">
                                7 – 10 days
                                <input
                                className="duration-form7–10days"
                                type="radio"
                                value="7 – 10 days"
                                checked={durationValue === "7 – 10 days"}
                                onChange={() =>
                                    selectDuration("7 – 10 days", "7 – 10 days")
                                }
                                />
                                <span className="checkmark"></span>
                            </label>
                            </div>
                            <div className="filter_row filter_duration filter_duration_8 filter_row_8">
                            <label className="radio_custom">
                                11 – 15 days
                                <input
                                className="duration-form11–15days"
                                type="radio"
                                value="11 – 15 days"
                                checked={durationValue === "11 – 15 days"}
                                onChange={() =>
                                    selectDuration("11 – 15 days", "11 – 15 days")
                                }
                                />
                                <span className="checkmark"></span>
                            </label>
                            </div>
                            <div className="filter_row filter_duration filter_duration_9 filter_row_9">
                            <label className="radio_custom">
                                Over 15 days
                                <input
                                className="duration-formOver15days"
                                type="radio"
                                value="Over 15 days"
                                checked={durationValue === "Over 15 days"}
                                onChange={() =>
                                    selectDuration("Over 15 days", "Over 15 days")
                                }
                                />
                                <span className="checkmark"></span>
                            </label>
                            </div>
                        </div>
                        )}

                        <input
                        type="hidden"
                        id="tour_duration_json"
                        value='{"-1":"halfday","1":"1day","2":"2days","3":"3days","4":"over3days","5":"under4days","6":"4-6days","7":"7-10days","8":"11-15days","9":"over15days"}'
                        />
                    </div>
                    </div>

                    <div className="search-form__content__form__price ">
                    <span
                        className="ico-tour"
                        data-class=".travel_styles-form"
                    ></span>
                    <div className="search-form__content__form__date__input">
                        <label
                        className="label-search-form"
                        data-class=".travel_styles-form"
                        >
                        Choose style
                        </label>

                        {/* Hiển thị giá trị đang chọn */}
                        <div className="popup-form travel_styles-form">
                        {travelStyles.find((item) => item.id === selected)?.label}
                        </div>

                        {/* Danh sách radio */}
                        <div id="travel_styles_form" style={{ display: "none" }}>
                        {travelStyles.map((style) => (
                            <div
                            key={style.id}
                            className={`filter_row filter_travel_styles filter_travel_styles_${style.id}`}
                            >
                            <label className="radio_custom">
                                {style.label}
                                <input
                                type="radio"
                                name="travel_styles"
                                value={style.id}
                                checked={selected === style.id}
                                onChange={() =>
                                    handleChange(style.id, style.label)
                                }
                                />
                                <span className="checkmark"></span>
                            </label>
                            </div>
                        ))}
                        </div>
                    </div>
                    </div>

                    <div className="search-form__content__form__date ">
                    <i
                        className="ico-calendar icon-search-form"
                        data-input=".bpv-date-input"
                    ></i>
                    <div className="search-form__content__form__date__input ">
                        <label
                        className="label-search-form"
                        data-input=".bpv-date-input"
                        htmlFor="departure_date"
                        >
                        Departure Date
                        </label>
                        <span className="icon-before">
                        <span className="f-icon f-calendar"></span>
                        {/* <input
                                                    type="text"
                                                    id="departure_date"
                                                    name="departure_date"
                                                    aria-label="departure_date"
                                                    className="form-control bpv-date-input"
                                                    value={departureDate}
                                                    onChange={changeDatepickerDate}
                                                /> */}
                        <DatePicker
                            selected={departureDate}
                            onChange={(date) => setDepartureDate(date)}
                            dateFormat="dd-MM-yyyy"
                            className="form-control bpv-date-input"
                            monthsShown={2}
                            renderDayContents={(day, date) => {
                            const currentMonth = new Date(
                                date.getFullYear(),
                                date.getMonth(),
                                1
                            ); // Ngày đầu tháng hiện tại
                            const isSameMonth =
                                date.getMonth() === currentMonth.getMonth();
                            return (
                                <span
                                style={{
                                    visibility: !isSameMonth ? "hidden" : "visible",
                                }}
                                >
                                {day}
                                </span>
                            );
                            }}
                        />
                        </span>
                        <input
                        type="hidden"
                        id="dpk_is_load_departure_date"
                        value="1"
                        />
                        <input
                        type="hidden"
                        className="bpdatepicker"
                        data-selected-date=""
                        data-month-id="departure_month"
                        data-day-id="departure_day"
                        data-date-id="departure_date"
                        data-loading-asyn="1"
                        data-lang-code="en"
                        data-available-dates="[]"
                        />
                    </div>
                    </div>
                </div>
                <button
                    className="btn btn-orange btn-block btn-orange--mod"
                    type="submit"
                    id="search_button"
                >
                    <i className="ico-search"></i> Search Now
                </button>
                </div>
                <input
                type="hidden"
                name="cruise_id"
                id="cruise_destination_id"
                value=""
                />
                <input
                type="hidden"
                name="destination_id"
                id="tour_destination_id"
                value="235"
                />
                <input type="hidden" id="cruise_destination_url" value="" />
                <input type="hidden" name="page_id" id="page_id" value="1" />
                <input
                type="hidden"
                name="mekong_route_id"
                id="mekong_route_id"
                value=""
                />
                <input
                type="hidden"
                name="mekong_location_id"
                id="mekong_location_id"
                value=""
                />
            </div>
            <div id="bgr_tour_destination" className="modal fade" role="dialog">
                <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                    <button type="button" className="close" data-dismiss="modal">
                        <i className="ico-arrow-right"></i>
                    </button>
                    </div>
                    <div className="modal-body">
                    <i className="ico-address"></i>
                    <input
                        type="text"
                        className="form-control input-default"
                        name="destination"
                        id="mb_tour_destination"
                        defaultValue="Vietnam"
                        data-id="235"
                        data-type="3"
                        data-value="Vietnam"
                        placeholder="Country, City..."
                        data-placement="right"
                    />
                    <span className="ico-x btn-clear search-choice-close"></span>
                    </div>
                </div>
                </div>
            </div>
            </form>
        </section>

        <section
            className="core-value core-value-3 core-value--padding-top"
            styles={{ marginTop: "20px" }}
        >
            <div className="container">
            <div className="core-value__item" style={{ margin: "0" }}>
                <i className="ico-like-shapes"></i>
                <div className="text-description">
                <label>Best Price guaranteed</label>
                </div>
            </div>
            <div className="core-value__item" style={{ margin: "0" }}>
                <i className="ico-heart-edit"></i>
                <div className="text-description">
                <label>Customizable by local experts</label>
                </div>
            </div>
            <div
                className="core-value__item"
                style={{
                display: "flex",
                alignItems: "center", // căn giữa icon và text theo chiều dọc
                justifyContent: "center",
                gap: "10px", // khoảng cách icon và text
                textAlign: "left",
                padding: "10px 20px",
                }}
            >
                <i
                className="ico-money"
                style={{
                    fontSize: "40px",
                    color: "#f37021",
                }}
                ></i>

                <div className="text-description">
                <label
                    style={{ fontSize: "16px", fontWeight: 600, color: "#333" }}
                >
                    Money Back Guarantee
                </label>
                </div>
            </div>
            </div>
        </section>

        <div
            className="div-ad-area"
            style={{ display: "none" }}
            data-ad-page="2"
            data-ad-area="1"
        >
            {" "}
            {/*  */}
        </div>

        <section className="container margin-bottom-60">
            <div className="text-center margin-top-40">
            <h2 className="margin-bottom-10 font-20">
                Best Recommended Vietnam Tour Packages 2025: Private &amp; Small
                Group Trips
            </h2>
            <p className="read-content-800-middle margin-bottom-20">
                Seeking an unforgettable trip to Vietnam and finding a trusted local
                travel agent? Check out our best packages and get exclusive offers.
            </p>
            </div>
            <div className="space-fixed space-fixed-tour">
                <div className="visible-xs clearfix filter-block">
                    {buttons.map((btn, index) => (
                    <div className={btn.col} key={index}>
                        <button
                        type="button"
                        className="btn btn-default btn-block btn-filter"
                        data-target={btn.target}
                        data-name={btn.label}
                        >
                        <i className={btn.icon}></i>
                        {btn.label}
                        </button>
                    </div>
                    ))}
                </div>
            </div>
            <div className="col-right">
            {/* Tab List */}
                <ul className="tab-list">
                    {tabs.map((tab) => (
                    <li
                        key={tab.id}
                        onClick={() => handleTabClick(tab.id)}
                        className={selectedTab === tab.id ? "selected" : ""}
                    >
                        {tab.label}
                    </li>
                    ))}
                </ul>

                {/* Tour List */}
                <div id="cruise_search_results">
                    <ul className="list-search">
                    <li
                        className="list_search__item list_search__item--best t-item-from-300 tour-ids bpt-item-search"
                        data-id={tour.id}
                        data-url="https://www.bestpricetravel.com/tour-deals"
                        data-review-score-filter={tour.reviewScore}
                        data-recommended-filter="0"
                        data-price-filter={tour.priceDiscount}
                    >
                        <div className="list_search__item__img"
                            onClick={goToDetail}
                            style={{ cursor: 'pointer' }}
                        >
                        <a title={tour.title}>  {/*href={tour.url} */}
                            <img
                            className="img-responsive image-zoom lazy-images"
                            width="400"
                            height="212"
                            data-src={tour.img}
                            loading="lazy"
                            alt={tour.title}
                            src={tour.img}
                            />
                        </a>
                        <button
                            title="ico heart"
                            data-fav={
                            favourites.includes(`Tours_${tour.id}`) ? "1" : "0"
                            }
                            id={`fv_Tours_${tour.id}`}
                            data-id={`Tours_${tour.id}`}
                            className="btn-favourite"
                            onClick={() => handleFavourite(`Tours_${tour.id}`)}
                        >
                            <i className="ico-heart" id={`fv_img_Tours_${tour.id}`}></i>
                        </button>
                        <div
                            className="img-map margin-top-15"
                            data-toggle="modal"
                            data-target="#modal_tour_map"
                            data-id="highlights-of-vietnam-12-days"
                        >
                            <img
                            className="lazy-images"
                            width="320"
                            height="140"
                            data-src={tour.map}
                            alt={`${tour.title} Map`}
                            src={tour.map}
                            data-first-enter-image="true"
                            />
                            <div className="view-package margin-bottom-15">
                            <button className="btn btn-view-map" title="view map">
                                <span className="ico-i-map"></span>
                                <span className="map-text">View Map</span>
                            </button>
                            </div>
                        </div>
                        </div>
                        <div className="list_search__item__info">
                        <h3 className="list_search__item__info__name"
                         onClick={goToDetail}
                            style={{ cursor: 'pointer' }}
                        >
                            <a title={tour.title} >
                            {tour.title}
                            </a>
                        </h3>
                        <div
                            className="list_search__item__info__review"
                            onClick={handleReviewClick}
                        >
                            <div className="row-review">
                            <span className="review-score bg-choice">
                                {tour.reviewScore}
                            </span>
                            <span className="review-lang text-choice">
                                {tour.reviewText}
                            </span>
                            <span className="space">&nbsp;-&nbsp;</span>
                            <span className="review-number">
                                {tour.reviewCount} reviews
                            </span>
                            </div>
                        </div>
                        <div className="list_search__item__info__latest_review">
                            <i className="ico-comma-left"></i>
                            <span className="g_review">{tour.reviewSnippet}</span>
                            <span className="g_name">{tour.reviewer}</span>&nbsp;-
                            <img
                            className="margin-left-5 margin-right-5 lazy-images"
                            loading="lazy"
                            height="13"
                            width="17"
                            alt={tour.country}
                            data-src={tour.countryFlag}
                            src={tour.countryFlag}
                            />
                            <span className="g_country">{tour.country}</span>
                        </div>
                        <div className="list_search__item__info__route">
                            <i className="ico-map-add"></i> {tour.route}
                        </div>
                        <div className="see-deal">
                            <div className="item-offer">
                            <ul className="list-unstyled">
                                {tour.offers.map((offer, index) => (
                                <li
                                    key={index}
                                    className={
                                    offer.type === "gift" ? "deals-gift" : ""
                                    }
                                    data-target={`#${offer.type}_cnt_${index}_${tour.id}`}
                                    data-ico-theme={
                                    offer.type === "gift"
                                        ? "ico-gift ico-circle-default"
                                        : undefined
                                    }
                                    data-class={`pop-promotion ${
                                    offer.type === "gift" ? "pop-gif" : ""
                                    }`}
                                    data-modal-class={`modal-promotion ${
                                    offer.type === "gift" ? "pop-gif" : ""
                                    }`}
                                    data-placement="top"
                                    data-title={
                                    offer.type === "gift"
                                        ? "Enjoy a Cultural Welcome Dinner!"
                                        : "Golden Day Special"
                                    }
                                    data-pop="1"
                                >
                                    <span
                                    className={
                                        offer.type === "gift"
                                        ? "ico-gift"
                                        : "ico-f-tag margin-right-5"
                                    }
                                    ></span>
                                    <span
                                    className={
                                        offer.type === "gift"
                                        ? ""
                                        : "text-special pro-offer-note"
                                    }
                                    data-target={`#${offer.type}_cnt_${index}_${tour.id}`}
                                    data-placement="top"
                                    data-class="pop-promotion"
                                    data-modal-class="modal-promotion"
                                    data-icon={
                                        offer.type === "gift"
                                        ? undefined
                                        : "icon-promotion.png"
                                    }
                                    data-title={
                                        offer.type === "gift"
                                        ? undefined
                                        : "Golden Day Special"
                                    }
                                    data-pop="1"
                                    >
                                    {offer.text}
                                    </span>
                                </li>
                                ))}
                            </ul>
                            <span className="item-offer-arrow-before"></span>
                            <span className="item-offer-arrow-after"></span>
                            <span className="item-arrow-circle"></span>
                            </div>
                            {tour.offers.map((offer, index) => (
                            <div
                                key={index}
                                id={`${offer.type}_cnt_${index}_${tour.id}`}
                                style={{ display: "none" }}
                            >
                                <div className="modal-promotion__header">
                                {offer.type === "gift" ? (
                                    <p>
                                    You will get the voucher for dinner in Hanoi value
                                    20 USD/person.
                                    </p>
                                ) : (
                                    <>
                                    <p>
                                        Departure date in{" "}
                                        <b>
                                        2025: Aug: 21 | Sep: 06, 18, 27 | Oct: 15 |
                                        Dec: 04, 09
                                        </b>
                                    </p>
                                    <span className="modal-promotion__header__sub">
                                        Expired on 30 Aug 2025
                                    </span>
                                    </>
                                )}
                                </div>
                                <div className="modal-promotion__content">
                                {offer.type === "gift" ? (
                                    <p>{offer.text}</p>
                                ) : (
                                    <div>
                                    <p>Golden Day Special Deals 22% OFF.</p>
                                    <p>Choose a gift:</p>
                                    <ul>
                                        <li>
                                        Free Hoi An Memory Show Ticket (Hi-Class)
                                        </li>
                                        <li>Free a Welcome Dinner in Hanoi</li>
                                    </ul>
                                    </div>
                                )}
                                </div>
                            </div>
                            ))}
                        </div>
                        <div className="list_search__item__info__theme">
                            <i className="ico-theme"></i>
                            <span>Theme:</span> {tour.theme}
                        </div>
                        <div className="list_search__item__info__theme">
                            <i className="ico-check"></i>
                            <span>Suitable:</span> {tour.suitable}
                        </div>
                        {/* <div
                                            className="why_book collapsed"
                                            role="button"
                                            data-toggle="collapse"
                                            href={`#why_book_${tour.id}`}
                                            aria-expanded="false"
                                            aria-controls={`why_book_${tour.id}`}
                                            >
                                            Highlights<i className="ico-chevron-down"></i>
                                            </div> */}
                        <div
                            className={`why_book ${showHighlights ? "" : "collapsed"}`}
                            role="button"
                            onClick={toggleHighlights}
                            aria-expanded={showHighlights}
                            aria-controls={`why_book_${tour.id}`}
                        >
                            Highlights <i className="ico-chevron-down"></i>
                        </div>

                        <div
                            className={`list_search__item__info__why_book panel-collapse ${
                            showHighlights ? "open" : "collapse"
                            }`}
                            id={`why_book_${tour.id}`}
                            role="tabpanel"
                            aria-expanded="false"
                        >
                            <ul>
                            {tour.highlights.map((highlight, index) => (
                                <li key={index}>
                                <i className="ico-check"></i> {highlight}
                                </li>
                            ))}
                            </ul>
                        </div>
                        </div>
                        <div className="list_search__item__price">
                        <div>
                            <div className="price-off">{tour.discount}</div>
                            <span
                            className="non-price-form-300"
                            style={{ display: "none" }}
                            >
                            <button
                                className="modal-quick-contact btn btn-quick-contact"
                                onClick={() => handleQuickContact(tour.id, "0", "0")}
                            >
                                Check Price
                            </button>
                            </span>
                            <div className="block-price-origin">
                            <span
                                className={`margin-right-5 t-currency-origin-${tour.id} t-currency-${tour.id}`}
                            >
                                <span className="font-size-13">USD</span>
                            </span>
                            <span
                                className={`price-origin t-price-origin-${tour.id}`}
                            >
                                <span className={`t-origin-${tour.id}`}>
                                ${tour.priceOrigin}
                                </span>
                            </span>
                            </div>
                            <div className="block-price-from">
                            <span className={`has-price-form-${tour.id}`}>
                                <span
                                className={`hide margin-right-5 t-currency-from-${tour.id} t-currency-${tour.id} hidden`}
                                style={{ display: "inline" }}
                                >
                                <span className="font-size-13">USD</span>
                                </span>
                                <span className={`price-from t-from-${tour.id}`}>
                                ${tour.priceDiscount}
                                </span>
                                <span
                                className={`text-unhighlight text-unit t-unit-${tour.id}`}
                                >
                                /pax
                                </span>
                            </span>
                            </div>
                        </div>
                        <a

                            title={tour.title}
                            onClick={goToDetail}
                            className="btn btn-lg btn-orange"
                        >
                            View tour
                        </a>
                        </div>
                    </li>

                    <li
                        className="list_search__item list_search__item--best t-item-from-300 tour-ids bpt-item-search"
                        data-id={tour.id}
                        data-url="https://www.bestpricetravel.com/tour-deals"
                        data-review-score-filter={tour.reviewScore}
                        data-recommended-filter="0"
                        data-price-filter={tour.priceDiscount}
                    >
                        <div className="list_search__item__img">
                        <Link to="/detail" title={tour.title}>
                            <img
                            className="img-responsive image-zoom lazy-images"
                            width="400"
                            height="212"
                            src={tour.img}
                            alt={tour.title}
                            />
                        </Link>
                        <button
                            title="ico heart"
                            data-fav={
                            favourites.includes(`Tours_${tour.id}`) ? "1" : "0"
                            }
                            id={`fv_Tours_${tour.id}`}
                            data-id={`Tours_${tour.id}`}
                            className="btn-favourite"
                            onClick={() => handleFavourite(`Tours_${tour.id}`)}
                        >
                            <i className="ico-heart" id={`fv_img_Tours_${tour.id}`}></i>
                        </button>
                        <div
                            className="img-map margin-top-15"
                            data-toggle="modal"
                            data-target="#modal_tour_map"
                            data-id="highlights-of-vietnam-12-days"
                        >
                            <img
                            className="lazy-images"
                            width="320"
                            height="140"
                            data-src={tour.map}
                            alt={`${tour.title} Map`}
                            src={tour.map}
                            data-first-enter-image="true"
                            />
                            <div className="view-package margin-bottom-15">
                            <button className="btn btn-view-map" title="view map">
                                <span className="ico-i-map"></span>
                                <span className="map-text">View Map</span>
                            </button>
                            </div>
                        </div>
                        </div>
                        <div className="list_search__item__info">
                        <h3 className="list_search__item__info__name">
                            <a title={tour.title} href={tour.url}>
                            {tour.title}
                            </a>
                        </h3>
                        <div
                            className="list_search__item__info__review"
                            onClick={handleReviewClick}
                        >
                            <div className="row-review">
                            <span className="review-score bg-choice">
                                {tour.reviewScore}
                            </span>
                            <span className="review-lang text-choice">
                                {tour.reviewText}
                            </span>
                            <span className="space">&nbsp;-&nbsp;</span>
                            <span className="review-number">
                                {tour.reviewCount} reviews
                            </span>
                            </div>
                        </div>
                        <div className="list_search__item__info__latest_review">
                            <i className="ico-comma-left"></i>
                            <span className="g_review">{tour.reviewSnippet}</span>
                            <span className="g_name">{tour.reviewer}</span>&nbsp;-
                            <img
                            className="margin-left-5 margin-right-5 lazy-images"
                            loading="lazy"
                            height="13"
                            width="17"
                            alt={tour.country}
                            data-src={tour.countryFlag}
                            src={tour.countryFlag}
                            />
                            <span className="g_country">{tour.country}</span>
                        </div>
                        <div className="list_search__item__info__route">
                            <i className="ico-map-add"></i> {tour.route}
                        </div>
                        <div className="see-deal">
                            <div className="item-offer">
                            <ul className="list-unstyled">
                                {tour.offers.map((offer, index) => (
                                <li
                                    key={index}
                                    className={
                                    offer.type === "gift" ? "deals-gift" : ""
                                    }
                                    data-target={`#${offer.type}_cnt_${index}_${tour.id}`}
                                    data-ico-theme={
                                    offer.type === "gift"
                                        ? "ico-gift ico-circle-default"
                                        : undefined
                                    }
                                    data-class={`pop-promotion ${
                                    offer.type === "gift" ? "pop-gif" : ""
                                    }`}
                                    data-modal-class={`modal-promotion ${
                                    offer.type === "gift" ? "pop-gif" : ""
                                    }`}
                                    data-placement="top"
                                    data-title={
                                    offer.type === "gift"
                                        ? "Enjoy a Cultural Welcome Dinner!"
                                        : "Golden Day Special"
                                    }
                                    data-pop="1"
                                >
                                    <span
                                    className={
                                        offer.type === "gift"
                                        ? "ico-gift"
                                        : "ico-f-tag margin-right-5"
                                    }
                                    ></span>
                                    <span
                                    className={
                                        offer.type === "gift"
                                        ? ""
                                        : "text-special pro-offer-note"
                                    }
                                    data-target={`#${offer.type}_cnt_${index}_${tour.id}`}
                                    data-placement="top"
                                    data-class="pop-promotion"
                                    data-modal-class="modal-promotion"
                                    data-icon={
                                        offer.type === "gift"
                                        ? undefined
                                        : "icon-promotion.png"
                                    }
                                    data-title={
                                        offer.type === "gift"
                                        ? undefined
                                        : "Golden Day Special"
                                    }
                                    data-pop="1"
                                    >
                                    {offer.text}
                                    </span>
                                </li>
                                ))}
                            </ul>
                            <span className="item-offer-arrow-before"></span>
                            <span className="item-offer-arrow-after"></span>
                            <span className="item-arrow-circle"></span>
                            </div>
                            {tour.offers.map((offer, index) => (
                            <div
                                key={index}
                                id={`${offer.type}_cnt_${index}_${tour.id}`}
                                style={{ display: "none" }}
                            >
                                <div className="modal-promotion__header">
                                {offer.type === "gift" ? (
                                    <p>
                                    You will get the voucher for dinner in Hanoi value
                                    20 USD/person.
                                    </p>
                                ) : (
                                    <>
                                    <p>
                                        Departure date in{" "}
                                        <b>
                                        2025: Aug: 21 | Sep: 06, 18, 27 | Oct: 15 |
                                        Dec: 04, 09
                                        </b>
                                    </p>
                                    <span className="modal-promotion__header__sub">
                                        Expired on 30 Aug 2025
                                    </span>
                                    </>
                                )}
                                </div>
                                <div className="modal-promotion__content">
                                {offer.type === "gift" ? (
                                    <p>{offer.text}</p>
                                ) : (
                                    <div>
                                    <p>Golden Day Special Deals 22% OFF.</p>
                                    <p>Choose a gift:</p>
                                    <ul>
                                        <li>
                                        Free Hoi An Memory Show Ticket (Hi-Class)
                                        </li>
                                        <li>Free a Welcome Dinner in Hanoi</li>
                                    </ul>
                                    </div>
                                )}
                                </div>
                            </div>
                            ))}
                        </div>
                        <div className="list_search__item__info__theme">
                            <i className="ico-theme"></i>
                            <span>Theme:</span> {tour.theme}
                        </div>
                        <div className="list_search__item__info__theme">
                            <i className="ico-check"></i>
                            <span>Suitable:</span> {tour.suitable}
                        </div>
                        {/* <div
                                            className="why_book collapsed"
                                            role="button"
                                            data-toggle="collapse"
                                            href={`#why_book_${tour.id}`}
                                            aria-expanded="false"
                                            aria-controls={`why_book_${tour.id}`}
                                            >
                                            Highlights<i className="ico-chevron-down"></i>
                                            </div> */}
                        <div
                            className={`why_book ${showHighlights ? "" : "collapsed"}`}
                            role="button"
                            onClick={toggleHighlights}
                            aria-expanded={showHighlights}
                            aria-controls={`why_book_${tour.id}`}
                        >
                            Highlights <i className="ico-chevron-down"></i>
                        </div>

                        <div
                            className={`list_search__item__info__why_book panel-collapse ${
                            showHighlights ? "open" : "collapse"
                            }`}
                            id={`why_book_${tour.id}`}
                            role="tabpanel"
                            aria-expanded="false"
                        >
                            <ul>
                            {tour.highlights.map((highlight, index) => (
                                <li key={index}>
                                <i className="ico-check"></i> {highlight}
                                </li>
                            ))}
                            </ul>
                        </div>
                        </div>
                        <div className="list_search__item__price">
                        <div>
                            <div className="price-off">{tour.discount}</div>
                            <span
                            className="non-price-form-300"
                            style={{ display: "none" }}
                            >
                            <button
                                className="modal-quick-contact btn btn-quick-contact"
                                onClick={() => handleQuickContact(tour.id, "0", "0")}
                            >
                                Check Price
                            </button>
                            </span>
                            <div className="block-price-origin">
                            <span
                                className={`margin-right-5 t-currency-origin-${tour.id} t-currency-${tour.id}`}
                            >
                                <span className="font-size-13">USD</span>
                            </span>
                            <span
                                className={`price-origin t-price-origin-${tour.id}`}
                            >
                                <span className={`t-origin-${tour.id}`}>
                                ${tour.priceOrigin}
                                </span>
                            </span>
                            </div>
                            <div className="block-price-from">
                            <span className={`has-price-form-${tour.id}`}>
                                <span
                                className={`hide margin-right-5 t-currency-from-${tour.id} t-currency-${tour.id} hidden`}
                                style={{ display: "inline" }}
                                >
                                <span className="font-size-13">USD</span>
                                </span>
                                <span className={`price-from t-from-${tour.id}`}>
                                ${tour.priceDiscount}
                                </span>
                                <span
                                className={`text-unhighlight text-unit t-unit-${tour.id}`}
                                >
                                /pax
                                </span>
                            </span>
                            </div>
                        </div>
                        <Link
                            to="/detail"
                            title={tour.title}
                            className="btn btn-lg btn-orange"
                        >
                            View tour
                        </Link>
                        </div>
                    </li>

                    <li className="li-banner">
                        <a
                        href="https://www.bestpricetravel.com/vietnam-tours/medical-tours"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="banner"
                        >
                        <div
                            id="bpt-common-ad-page"
                            className="banner__bgr show-origin margin-bottom-30 hidden-sm hidden-xs"
                            style={{
                            backgroundImage: "url('images/687072b0287fd.png')",
                            }}
                        ></div>
                        </a>

                        <a
                        href="https://www.bestpricetravel.com/vietnam-tours/medical-tours"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="banner"
                        >
                        <div
                            className="banner__bgr show-origin margin-bottom-30 visible-xs"
                            style={{
                            background:
                                "url('images/687072b0287ff.png'), #fff 50% / cover no-repeat",
                            }}
                        ></div>
                        </a>
                    </li>

                    <li
                        className="list_search__item list_search__item--best t-item-from-300 tour-ids bpt-item-search"
                        data-id={tour.id}
                        data-url="https://www.bestpricetravel.com/tour-deals"
                        data-review-score-filter={tour.reviewScore}
                        data-recommended-filter="0"
                        data-price-filter={tour.priceDiscount}
                    >
                        <div className="list_search__item__img">
                        <a href={tour.url} title={tour.title}>
                            <img
                            className="img-responsive image-zoom lazy-images"
                            width="400"
                            height="212"
                            data-src={tour.img}
                            loading="lazy"
                            alt={tour.title}
                            src={tour.img}
                            />
                        </a>
                        <button
                            title="ico heart"
                            data-fav={
                            favourites.includes(`Tours_${tour.id}`) ? "1" : "0"
                            }
                            id={`fv_Tours_${tour.id}`}
                            data-id={`Tours_${tour.id}`}
                            className="btn-favourite"
                            onClick={() => handleFavourite(`Tours_${tour.id}`)}
                        >
                            <i className="ico-heart" id={`fv_img_Tours_${tour.id}`}></i>
                        </button>
                        <div
                            className="img-map margin-top-15"
                            data-toggle="modal"
                            data-target="#modal_tour_map"
                            data-id="highlights-of-vietnam-12-days"
                        >
                            <img
                            className="lazy-images"
                            width="320"
                            height="140"
                            data-src={tour.map}
                            alt={`${tour.title} Map`}
                            src={tour.map}
                            data-first-enter-image="true"
                            />
                            <div className="view-package margin-bottom-15">
                            <button className="btn btn-view-map" title="view map">
                                <span className="ico-i-map"></span>
                                <span className="map-text">View Map</span>
                            </button>
                            </div>
                        </div>
                        </div>
                        <div className="list_search__item__info">
                        <h3 className="list_search__item__info__name">
                            <a title={tour.title} href={tour.url}>
                            {tour.title}
                            </a>
                        </h3>
                        <div
                            className="list_search__item__info__review"
                            onClick={handleReviewClick}
                        >
                            <div className="row-review">
                            <span className="review-score bg-choice">
                                {tour.reviewScore}
                            </span>
                            <span className="review-lang text-choice">
                                {tour.reviewText}
                            </span>
                            <span className="space">&nbsp;-&nbsp;</span>
                            <span className="review-number">
                                {tour.reviewCount} reviews
                            </span>
                            </div>
                        </div>
                        <div className="list_search__item__info__latest_review">
                            <i className="ico-comma-left"></i>
                            <span className="g_review">{tour.reviewSnippet}</span>
                            <span className="g_name">{tour.reviewer}</span>&nbsp;-
                            <img
                            className="margin-left-5 margin-right-5 lazy-images"
                            loading="lazy"
                            height="13"
                            width="17"
                            alt={tour.country}
                            data-src={tour.countryFlag}
                            src={tour.countryFlag}
                            />
                            <span className="g_country">{tour.country}</span>
                        </div>
                        <div className="list_search__item__info__route">
                            <i className="ico-map-add"></i> {tour.route}
                        </div>
                        <div className="see-deal">
                            <div className="item-offer">
                            <ul className="list-unstyled">
                                {tour.offers.map((offer, index) => (
                                <li
                                    key={index}
                                    className={
                                    offer.type === "gift" ? "deals-gift" : ""
                                    }
                                    data-target={`#${offer.type}_cnt_${index}_${tour.id}`}
                                    data-ico-theme={
                                    offer.type === "gift"
                                        ? "ico-gift ico-circle-default"
                                        : undefined
                                    }
                                    data-class={`pop-promotion ${
                                    offer.type === "gift" ? "pop-gif" : ""
                                    }`}
                                    data-modal-class={`modal-promotion ${
                                    offer.type === "gift" ? "pop-gif" : ""
                                    }`}
                                    data-placement="top"
                                    data-title={
                                    offer.type === "gift"
                                        ? "Enjoy a Cultural Welcome Dinner!"
                                        : "Golden Day Special"
                                    }
                                    data-pop="1"
                                >
                                    <span
                                    className={
                                        offer.type === "gift"
                                        ? "ico-gift"
                                        : "ico-f-tag margin-right-5"
                                    }
                                    ></span>
                                    <span
                                    className={
                                        offer.type === "gift"
                                        ? ""
                                        : "text-special pro-offer-note"
                                    }
                                    data-target={`#${offer.type}_cnt_${index}_${tour.id}`}
                                    data-placement="top"
                                    data-class="pop-promotion"
                                    data-modal-class="modal-promotion"
                                    data-icon={
                                        offer.type === "gift"
                                        ? undefined
                                        : "icon-promotion.png"
                                    }
                                    data-title={
                                        offer.type === "gift"
                                        ? undefined
                                        : "Golden Day Special"
                                    }
                                    data-pop="1"
                                    >
                                    {offer.text}
                                    </span>
                                </li>
                                ))}
                            </ul>
                            <span className="item-offer-arrow-before"></span>
                            <span className="item-offer-arrow-after"></span>
                            <span className="item-arrow-circle"></span>
                            </div>
                            {tour.offers.map((offer, index) => (
                            <div
                                key={index}
                                id={`${offer.type}_cnt_${index}_${tour.id}`}
                                style={{ display: "none" }}
                            >
                                <div className="modal-promotion__header">
                                {offer.type === "gift" ? (
                                    <p>
                                    You will get the voucher for dinner in Hanoi value
                                    20 USD/person.
                                    </p>
                                ) : (
                                    <>
                                    <p>
                                        Departure date in{" "}
                                        <b>
                                        2025: Aug: 21 | Sep: 06, 18, 27 | Oct: 15 |
                                        Dec: 04, 09
                                        </b>
                                    </p>
                                    <span className="modal-promotion__header__sub">
                                        Expired on 30 Aug 2025
                                    </span>
                                    </>
                                )}
                                </div>
                                <div className="modal-promotion__content">
                                {offer.type === "gift" ? (
                                    <p>{offer.text}</p>
                                ) : (
                                    <div>
                                    <p>Golden Day Special Deals 22% OFF.</p>
                                    <p>Choose a gift:</p>
                                    <ul>
                                        <li>
                                        Free Hoi An Memory Show Ticket (Hi-Class)
                                        </li>
                                        <li>Free a Welcome Dinner in Hanoi</li>
                                    </ul>
                                    </div>
                                )}
                                </div>
                            </div>
                            ))}
                        </div>
                        <div className="list_search__item__info__theme">
                            <i className="ico-theme"></i>
                            <span>Theme:</span> {tour.theme}
                        </div>
                        <div className="list_search__item__info__theme">
                            <i className="ico-check"></i>
                            <span>Suitable:</span> {tour.suitable}
                        </div>
                        {/* <div
                                                className="why_book collapsed"
                                                role="button"
                                                data-toggle="collapse"
                                                href={`#why_book_${tour.id}`}
                                                aria-expanded="false"
                                                aria-controls={`why_book_${tour.id}`}
                                                >
                                                Highlights<i className="ico-chevron-down"></i>
                                                </div> */}
                        <div
                            className={`why_book ${showHighlights ? "" : "collapsed"}`}
                            role="button"
                            onClick={toggleHighlights}
                            aria-expanded={showHighlights}
                            aria-controls={`why_book_${tour.id}`}
                        >
                            Highlights <i className="ico-chevron-down"></i>
                        </div>

                        <div
                            className={`list_search__item__info__why_book panel-collapse ${
                            showHighlights ? "open" : "collapse"
                            }`}
                            id={`why_book_${tour.id}`}
                            role="tabpanel"
                            aria-expanded="false"
                        >
                            <ul>
                            {tour.highlights.map((highlight, index) => (
                                <li key={index}>
                                <i className="ico-check"></i> {highlight}
                                </li>
                            ))}
                            </ul>
                        </div>
                        </div>
                        <div className="list_search__item__price">
                        <div>
                            <div className="price-off">{tour.discount}</div>
                            <span
                            className="non-price-form-300"
                            style={{ display: "none" }}
                            >
                            <button
                                className="modal-quick-contact btn btn-quick-contact"
                                onClick={() => handleQuickContact(tour.id, "0", "0")}
                            >
                                Check Price
                            </button>
                            </span>
                            <div className="block-price-origin">
                            <span
                                className={`margin-right-5 t-currency-origin-${tour.id} t-currency-${tour.id}`}
                            >
                                <span className="font-size-13">USD</span>
                            </span>
                            <span
                                className={`price-origin t-price-origin-${tour.id}`}
                            >
                                <span className={`t-origin-${tour.id}`}>
                                ${tour.priceOrigin}
                                </span>
                            </span>
                            </div>
                            <div className="block-price-from">
                            <span className={`has-price-form-${tour.id}`}>
                                <span
                                className={`hide margin-right-5 t-currency-from-${tour.id} t-currency-${tour.id} hidden`}
                                style={{ display: "inline" }}
                                >
                                <span className="font-size-13">USD</span>
                                </span>
                                <span className={`price-from t-from-${tour.id}`}>
                                ${tour.priceDiscount}
                                </span>
                                <span
                                className={`text-unhighlight text-unit t-unit-${tour.id}`}
                                >
                                /pax
                                </span>
                            </span>
                            </div>
                        </div>
                        <a
                            title={tour.title}
                            href={tour.url}
                            className="btn btn-lg btn-orange"
                        >
                            View tour
                        </a>
                        </div>
                    </li>
                    </ul>
                    <div className="row margin-top-10" id="dShowMore">
                    <div className="col-xs-12 text-center">
                        <button
                        onClick={show_more_list}
                        className="btn btn-default btn-more btn-more-cruise"
                        data-total="230"
                        data-offset="2"
                        data-limit="5"
                        data-text-less="Show less"
                        data-text-more="View more tours (230)"
                        >
                        View more tours (230)
                        <span className="glyphicon glyphicon-menu-down margin-left-10"></span>
                        </button>
                    </div>
                    </div>
                </div>
            </div>
            <div className="col-left">
            <div className="bpt-left-block search-filter-bgr margin-bottom-20">
                <div className="title hidden-xs">
                <i className="ico-sort"></i> Sort by
                </div>
                <div
                className="content"
                id="bpv_sort_tour"
                style={{ height: "145px" }}
                >
                {sortOptions.map((option) => (
                    <div
                    key={option.value}
                    className="radio"
                    onClick={() => handleSortChange(option.value)}
                    >
                    <label>
                        <input
                        type="radio"
                        name="sort_by"
                        value={option.value}
                        checked={sortBy === option.value}
                        readOnly
                        />
                        {option.label}
                    </label>
                    </div>
                ))}
                </div>
            </div>
            <div id="bpv_filter_tour" className="bpv-sort bpv-s-content">
                <form id="frm_search_filters">
                <div className="bpt-left-block search-filter-bgr margin-bottom-20">
                    <div className="title hidden-xs">
                    <i className="ico-filter"></i>Filter by
                    </div>
                    <div className="content">
                    <input type="hidden" name="is_vietnam_city_tour" value="" />
                    <div className="bpv-filter-duration">
                        <div className="sub-title margin-top-15">Duration</div>
                        {[
                        { id: "durations_5", value: "5", label: "Under 4 days" },
                        { id: "durations_6", value: "6", label: "4 – 6 days" },
                        { id: "durations_7", value: "7", label: "7 – 10 days" },
                        { id: "durations_8", value: "8", label: "11 – 15 days" },
                        { id: "durations_9", value: "9", label: "Over 15 days" },
                        ].map((item) => (
                        <div className="checkbox" key={item.id}>
                            <label>
                            <input
                                type="checkbox"
                                name="durations[]"
                                className={`chk_filters ${item.id}`}
                                id={item.id}
                                value={item.value}
                            />{" "}
                            {item.label}
                            </label>
                        </div>
                        ))}
                        <div className="separation"></div>
                    </div>
                    <input type="hidden" name="is_cruise_tour" value="0" />
                    <div className="bpv-filter-destination">
                        <div className="sub-title margin-top-15">Destination</div>
                        {[
                        {
                            id: "tour_destination_30",
                            value: "30",
                            label: "Hanoi",
                        },
                        {
                            id: "tour_destination_5",
                            value: "5",
                            label: "Halong Bay",
                        },
                        {
                            id: "tour_destination_13",
                            value: "13",
                            label: "Hoi An",
                        },
                        {
                            id: "tour_destination_14",
                            value: "14",
                            label: "Ho Chi Minh City",
                        },
                        { id: "tour_destination_3", value: "3", label: "Hue" },
                        ].map((item) => (
                        <div className="checkbox margin-bottom-15" key={item.id}>
                            <label>
                            <input
                                type="checkbox"
                                name="tour_destination[]"
                                className={`chk_filters ${item.id}`}
                                id={item.id}
                                value={item.value}
                            />{" "}
                            {item.label}
                            </label>
                        </div>
                        ))}
                        {[
                        { id: "tour_destination_7", value: "7", label: "Sapa" },
                        {
                            id: "tour_destination_52",
                            value: "52",
                            label: "Nha Trang",
                        },
                        {
                            id: "tour_destination_32",
                            value: "32",
                            label: "Ninh Binh",
                        },
                        {
                            id: "tour_destination_49",
                            value: "49",
                            label: "Da Nang",
                        },
                        {
                            id: "tour_destination_227",
                            value: "227",
                            label: "Mekong Delta",
                        },
                        ].map((item) => (
                        <div
                            className={`checkbox margin-bottom-15 tour-destination ${
                            showMoreDestinations ? "" : "hidden"
                            }`}
                            key={item.id}
                        >
                            <label>
                            <input
                                type="checkbox"
                                name="tour_destination[]"
                                className={`chk_filters ${item.id}`}
                                id={item.id}
                                value={item.value}
                            />{" "}
                            {item.label}
                            </label>
                        </div>
                        ))}
                        <div className="margin-bottom-10 hidden-xs">
                        <span
                            className={`glyphicon ${
                            showMoreDestinations
                                ? "glyphicon-minus-sign"
                                : "glyphicon-plus-sign"
                            } text-special margin-right-5`}
                            id="more_attraction_tour_destination"
                        ></span>
                        <span
                            className="attr-show-more-tour-destination text-blue cursor-pointer"
                            onClick={toggleDestinations}
                        >
                            {showMoreDestinations ? "Show less" : "Show more"}
                        </span>
                        </div>
                        <div className="separation margin-bottom-15"></div>
                    </div>
                    <div className="bpv-filter-des_styles">
                        <div className="sub-title margin-top-15">
                        Travel styles in Vietnam
                        </div>
                        {[
                        {
                            id: "des_styles_19",
                            value: "19",
                            label: "Highlight Tours",
                            count: 16,
                        },
                        {
                            id: "des_styles_15",
                            value: "15",
                            label: "Family Holidays",
                            count: 16,
                        },
                        {
                            id: "des_styles_38",
                            value: "38",
                            label: "Food Tours",
                            count: 13,
                        },
                        {
                            id: "des_styles_17",
                            value: "17",
                            label: "Beach Holidays",
                            count: 13,
                        },
                        {
                            id: "des_styles_146",
                            value: "146",
                            label: "Small Group",
                            count: 20,
                        },
                        ].map((item) => (
                        <div className="checkbox margin-bottom-15" key={item.id}>
                            <label>
                            <input
                                type="checkbox"
                                name="des_styles[]"
                                className={`chk_filters ${item.id}`}
                                id={item.id}
                                value={item.value}
                            />{" "}
                            {item.label} ({item.count})
                            </label>
                        </div>
                        ))}
                        {[
                        {
                            id: "des_styles_3",
                            value: "3",
                            label: "Luxury Tours",
                            count: 38,
                        },
                        {
                            id: "des_styles_18",
                            value: "18",
                            label: "Adventure Tours",
                            count: 44,
                        },
                        {
                            id: "des_styles_113",
                            value: "113",
                            label: "Honeymoon Package",
                            count: 7,
                        },
                        {
                            id: "des_styles_5",
                            value: "5",
                            label: "Trekking & Hiking",
                            count: 11,
                        },
                        {
                            id: "des_styles_48",
                            value: "48",
                            label: "Southern Vietnam",
                            count: 20,
                        },
                        {
                            id: "des_styles_47",
                            value: "47",
                            label: "Northern Vietnam",
                            count: 35,
                        },
                        {
                            id: "des_styles_69",
                            value: "69",
                            label: "Central Vietnam",
                            count: 15,
                        },
                        {
                            id: "des_styles_64",
                            value: "64",
                            label: "Budget Tours",
                            count: 11,
                        },
                        {
                            id: "des_styles_137",
                            value: "137",
                            label: "Boat Tours",
                            count: 25,
                        },
                        {
                            id: "des_styles_58",
                            value: "58",
                            label: "Motorbike Tours",
                            count: 9,
                        },
                        {
                            id: "des_styles_164",
                            value: "164",
                            label: "Cycling & Bike",
                            count: 21,
                        },
                        {
                            id: "des_styles_20",
                            value: "20",
                            label: "Golf Holidays",
                            count: 10,
                        },
                        {
                            id: "des_styles_167",
                            value: "167",
                            label: "Medical Tours",
                            count: 19,
                        },
                        {
                            id: "des_styles_157",
                            value: "157",
                            label: "Health, Spa & Wellness",
                            count: 12,
                        },
                        {
                            id: "des_styles_168",
                            value: "168",
                            label: "War Tours",
                            count: 9,
                        },
                        {
                            id: "des_styles_4",
                            value: "4",
                            label: "Private Tours",
                            count: 51,
                        },
                        {
                            id: "des_styles_169",
                            value: "169",
                            label: "Unique Tours",
                            count: 8,
                        },
                        ].map((item) => (
                        <div
                            className={`checkbox margin-bottom-15 travel-style ${
                            showMoreStyles ? "" : "hidden"
                            }`}
                            key={item.id}
                        >
                            <label>
                            <input
                                type="checkbox"
                                name="des_styles[]"
                                className={`chk_filters ${item.id}`}
                                id={item.id}
                                value={item.value}
                            />{" "}
                            {item.label} ({item.count})
                            </label>
                        </div>
                        ))}
                        <div className="separation margin-bottom-15"></div>
                        <div className="margin-bottom-10 hidden-xs">
                        <span
                            className={`glyphicon ${
                            showMoreStyles
                                ? "glyphicon-minus-sign"
                                : "glyphicon-plus-sign"
                            } text-special margin-right-5`}
                            id="more_attraction_travel_style"
                        ></span>
                        <span
                            className="attr-show-more-travel-style text-blue cursor-pointer"
                            onClick={toggleStyles}
                        >
                            {showMoreStyles ? "Show less" : "Show more"}
                        </span>
                        </div>
                    </div>
                    <div className="bpv-filter-price">
                        <div className="sub-title margin-top-15">Price per pax</div>
                        {[
                        { id: "tour_price_6", value: "6", label: "Under $500" },
                        { id: "tour_price_7", value: "7", label: "$500 - $1000" },
                        {
                            id: "tour_price_8",
                            value: "8",
                            label: "$1000 - $1500",
                        },
                        {
                            id: "tour_price_9",
                            value: "9",
                            label: "$1500 - $2000",
                        },
                        { id: "tour_price_10", value: "10", label: "Over $2000" },
                        ].map((item) => (
                        <div className="checkbox margin-bottom-15" key={item.id}>
                            <label>
                            <input
                                type="checkbox"
                                name="tour_price[]"
                                className={`chk_filters ${item.id}`}
                                id={item.id}
                                value={item.value}
                            />{" "}
                            {item.label}
                            </label>
                        </div>
                        ))}
                        <div className="separation margin-bottom-15"></div>
                    </div>
                    <div className="bpv-filter-theme">
                        <div className="sub-title">Theme</div>
                        {[
                        {
                            id: "theme_4",
                            value: "Nature",
                            label: "Nature",
                            count: 127,
                        },
                        {
                            id: "theme_6",
                            value: "Relaxation",
                            label: "Relaxation",
                            count: 77,
                        },
                        {
                            id: "theme_8",
                            value: "Cultural",
                            label: "Cultural",
                            count: 113,
                        },
                        {
                            id: "theme_13",
                            value: "Foodies delight",
                            label: "Foodies delight",
                            count: 16,
                        },
                        {
                            id: "theme_14",
                            value: "Off the beaten track",
                            label: "Off the beaten track",
                            count: 36,
                        },
                        {
                            id: "theme_18",
                            value: "Interact with local",
                            label: "Interact with local",
                            count: 47,
                        },
                        {
                            id: "theme_23",
                            value: "Soft Adventure",
                            label: "Soft Adventure",
                            count: 33,
                        },
                        {
                            id: "theme_24",
                            value: "History",
                            label: "History",
                            count: 34,
                        },
                        ].map((item) => (
                        <div className="checkbox margin-bottom-15" key={item.id}>
                            <label>
                            <input
                                type="checkbox"
                                name="theme[]"
                                className={`chk_filters theme_${item.value.replace(
                                /\s/g,
                                ""
                                )}`}
                                id={item.id}
                                value={item.value}
                            />{" "}
                            {item.label} ({item.count})
                            </label>
                        </div>
                        ))}
                        <div className="separation margin-bottom-15"></div>
                    </div>
                    <div className="bpv-filter-suitable_for">
                        <div className="sub-title">Suitable</div>
                        {[
                        {
                            id: "suitable_for_10",
                            value: "Active Travellers",
                            label: "Active Travellers",
                            count: 73,
                        },
                        {
                            id: "suitable_for_15",
                            value: "Couples & Honeymoon",
                            label: "Couples & Honeymoon",
                            count: 55,
                        },
                        {
                            id: "suitable_for_19",
                            value: "Singles & Solo",
                            label: "Singles & Solo",
                            count: 41,
                        },
                        {
                            id: "suitable_for_22",
                            value: "Seniors",
                            label: "Seniors",
                            count: 62,
                        },
                        {
                            id: "suitable_for_25",
                            value: "Luxury Travellers",
                            label: "Luxury Travellers",
                            count: 42,
                        },
                        {
                            id: "suitable_for_26",
                            value: "Family with Kids",
                            label: "Family with Kids",
                            count: 16,
                        },
                        {
                            id: "suitable_for_27",
                            value: "Group Travel",
                            label: "Group Travel",
                            count: 17,
                        },
                        {
                            id: "suitable_for_30",
                            value: "Budget Travellers",
                            label: "Budget Travellers",
                            count: 15,
                        },
                        ].map((item) => (
                        <div className="checkbox" key={item.id}>
                            <label>
                            <input
                                type="checkbox"
                                name="suitable_for[]"
                                className={`chk_filters suitable_for_${item.value.replace(
                                /\s|&/g,
                                ""
                                )}`}
                                id={item.id}
                                value={item.value}
                            />{" "}
                            {item.label} ({item.count})
                            </label>
                        </div>
                        ))}
                    </div>
                    </div>
                </div>
                <input
                    type="hidden"
                    name="sort"
                    id="tour_sort_by"
                    value="recommended"
                />
                </form>
            </div>
            </div>
        </section>

        <section className="container container-v2 deals-top margin-top-50">
            <h2 className="text-center">Top Vietnam Travel Deals Aug, 2025</h2>
            <div className="deals-top-tour">
            <div className="departure-month">
                <label htmlFor="">Departure Month:</label>
                <div className="tab-year">
                <div className="btn btn-active" data-id="2025">
                    2025
                </div>
                <div className="btn" data-id="2026">
                    2026
                </div>
                </div>
                <ul className="departure-month-list">
                <li id="month-1" data-month="01" className="hide">
                    Jan
                </li>
                <li id="month-2" data-month="02" className="hide">
                    Feb
                </li>
                <li id="month-3" data-month="03" className="hide">
                    Mar
                </li>
                <li id="month-4" data-month="04" className="hide">
                    Apr
                </li>
                <li id="month-5" data-month="05" className="hide">
                    May
                </li>
                <li id="month-6" data-month="06" className="hide">
                    Jun
                </li>
                <li id="month-7" data-month="07" className="hide">
                    Jul
                </li>
                <li id="month-8" data-month="08" className="active-m">
                    Aug
                </li>
                <li id="month-9" data-month="09">
                    Sep
                </li>
                <li id="month-10" data-month="10">
                    Oct
                </li>
                <li id="month-11" data-month="11">
                    Nov
                </li>
                <li id="month-12" data-month="12">
                    Dec
                </li>
                </ul>
            </div>
            <div className="table_deal">
                <div className="table_deal__item table_deal__item__header">
                <div className="table_deal__item__info">
                    <div className="table_deal__item__info__left">DEPARTING</div>
                    <div className="table_deal__item__info__right">TRIP</div>
                </div>
                <div className="table_deal__item__duration">DAYS</div>
                <div className="table_deal__item__price">FROM USD</div>
                </div>
                <div
                data-count="6"
                className="table_deal__item table-deals-top-item 0 first"
                data-ym="2025-08"
                data-id="2904"
                >
                <div className="table_deal__item__info">
                    <div className="table_deal__item__info__left">
                    <span className="font-b">19 Aug 2025</span>
                    <br />
                    </div>
                    <div className="table_deal__item__info__right">
                    <div className="table_deal__item__info__right__text">
                        <h5>
                        Vietnam Marvelous Budget Adventure: Group Tour 10 days
                        </h5>
                        <p className="route">
                        Hanoi <i className="ico-arrow-right"></i> Mekong Delta
                        </p>

                        <ul className="list-unstyled">
                        <li>
                            <span className="ico-f-tag margin-right-5"></span>

                            <span
                            className="text-special pro-offer-note"
                            data-target="#pro_cnt_5553_1754936577"
                            data-placement="top"
                            data-class="pop-promotion"
                            data-modal-class="modal-promotion"
                            data-icon="icon-promotion.png"
                            data-title="Golden Adventure at a Budget Price!"
                            >
                            Golden Adventure at a Budget Price!
                            </span>
                        </li>
                        </ul>

                        <div
                        id="pro_cnt_5553_1754936577"
                        style={{ display: "none" }}
                        >
                        <div className="modal-promotion__header">
                            Departure date in <b></b>
                            <span className="modal-promotion__header__sub">
                            Expired on 15 Aug 2025
                            </span>
                        </div>

                        <div className="modal-promotion__content">
                            <div>
                            <p>
                                You get 20% OFF for some golden day for your budget
                                adventure.
                            </p>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div
                        className="table_deal__item__info__right__map img-map"
                        data-toggle="modal"
                        data-target="#modal_tour_map"
                        data-id="vietnam-marvelous-budget-adventure-10-days"
                    >
                        <img
                        className="lazy-images"
                        width="173"
                        height="100"
                        src="https://d13jio720g7qcs.cloudfront.net/images/tours/370_207/689992f4c6281.png"
                        alt="Vietnam Marvelous Budget Adventure: Group Tour 10 days Map"
                        />
                        <div className="view-package margin-bottom-15">
                        <button className="btn btn-view-map" title="view map">
                            <span className="ico-i-map"></span>
                            <span className="map-text">View Map</span>
                        </button>
                        </div>
                    </div>
                    </div>
                </div>
                <div className="table_deal__item__duration">
                    <span className="font-14">10</span>
                </div>
                <div className="table_deal__item__price">
                    <div className="table_deal__item__price__left">
                    <span className="font-14">
                        <span className="font-size-13">US</span>
                        <span className="price-origin t-origin-2904">$974</span>
                        <br />
                        <span className="color-red font-22 t-from-2904">$799</span>
                        /pax
                    </span>
                    <div className="discount">18% off</div>
                    </div>
                    <div className="table_deal__item__price__right">
                    <a
                        title="Vietnam Marvelous Budget Adventure: Group Tour 10 days"
                        href="https://www.bestpricetravel.com/vietnam-tours/vietnam-marvelous-budget-adventure-10-days.html"
                        className="btn-view-trip"
                    >
                        <span>View trip</span> <i className="ico-right"></i>
                    </a>
                    </div>
                </div>
                </div>

                <div
                data-count="6"
                className="table_deal__item table-deals-top-item 1"
                data-ym="2025-08"
                data-id="2904"
                >
                <div className="table_deal__item__info">
                    <div className="table_deal__item__info__left">
                    <span className="font-b">21 Aug 2025</span>
                    <br />
                    </div>
                    <div className="table_deal__item__info__right">
                    <div className="table_deal__item__info__right__text">
                        <h5>
                        Vietnam Marvelous Budget Adventure: Group Tour 10 days
                        </h5>
                        <p className="route">
                        Hanoi <i className="ico-arrow-right"></i> Mekong Delta
                        </p>

                        <ul className="list-unstyled">
                        <li>
                            <span className="ico-f-tag margin-right-5"></span>

                            <span
                            className="text-special pro-offer-note"
                            data-target="#pro_cnt_5553_1754936577"
                            data-placement="top"
                            data-class="pop-promotion"
                            data-modal-class="modal-promotion"
                            data-icon="icon-promotion.png"
                            data-title="Golden Adventure at a Budget Price!"
                            >
                            Golden Adventure at a Budget Price!
                            </span>
                        </li>
                        </ul>

                        <div
                        id="pro_cnt_5553_1754936577"
                        style={{ display: "none" }}
                        >
                        <div className="modal-promotion__header">
                            Departure date in <b></b>
                            <span className="modal-promotion__header__sub">
                            Expired on 15 Aug 2025
                            </span>
                        </div>

                        <div className="modal-promotion__content">
                            <div>
                            <p>
                                You get 20% OFF for some golden day for your budget
                                adventure.
                            </p>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div
                        className="table_deal__item__info__right__map img-map"
                        data-toggle="modal"
                        data-target="#modal_tour_map"
                        data-id="vietnam-marvelous-budget-adventure-10-days"
                    >
                        <img
                        className="lazy-images"
                        width="173"
                        height="100"
                        src="https://d13jio720g7qcs.cloudfront.net/images/tours/370_207/689992f4c6281.png"
                        alt="Vietnam Marvelous Budget Adventure: Group Tour 10 days Map"
                        />
                        <div className="view-package margin-bottom-15">
                        <button className="btn btn-view-map" title="view map">
                            <span className="ico-i-map"></span>
                            <span className="map-text">View Map</span>
                        </button>
                        </div>
                    </div>
                    </div>
                </div>
                <div className="table_deal__item__duration">
                    <span className="font-14">10</span>
                </div>
                <div className="table_deal__item__price">
                    <div className="table_deal__item__price__left">
                    <span className="font-14">
                        <span className="font-size-13">US</span>
                        <span className="price-origin t-origin-2904">$974</span>
                        <br />
                        <span className="color-red font-22 t-from-2904">$799</span>
                        /pax
                    </span>
                    <div className="discount">18% off</div>
                    </div>
                    <div className="table_deal__item__price__right">
                    <a
                        title="Vietnam Marvelous Budget Adventure: Group Tour 10 days"
                        href="https://www.bestpricetravel.com/vietnam-tours/vietnam-marvelous-budget-adventure-10-days.html"
                        className="btn-view-trip"
                    >
                        <span>View trip</span> <i className="ico-right"></i>
                    </a>
                    </div>
                </div>
                </div>

                <div
                data-count="6"
                className="table_deal__item table-deals-top-item 2"
                data-ym="2025-08"
                data-id="300"
                >
                <div className="table_deal__item__info">
                    <div className="table_deal__item__info__left">
                    <span className="font-b">21 Aug 2025</span>
                    <br />
                    </div>
                    <div className="table_deal__item__info__right">
                    <div className="table_deal__item__info__right__text">
                        <h5>Highlights of Vietnam from North to South 12 days</h5>
                        <p className="route">
                        Hanoi <i className="ico-arrow-right"></i> Mekong Delta
                        </p>

                        <ul className="list-unstyled">
                        <li>
                            <span className="ico-f-tag margin-right-5"></span>

                            <span
                            className="text-special pro-offer-note"
                            data-target="#pro_cnt_5501_1754936577"
                            data-placement="top"
                            data-class="pop-promotion"
                            data-modal-class="modal-promotion"
                            data-icon="icon-promotion.png"
                            data-title="Golden Day Special"
                            >
                            Golden Day Special
                            </span>
                        </li>

                        <li
                            className="deals-gift"
                            data-target="#gif_cnt_2162_1754936577"
                            data-ico-theme="ico-gift ico-circle-default"
                            data-class="pop-promotion pop-gif"
                            data-modal-class="modal-promotion pop-gif"
                            data-placement="top"
                            data-title="Enjoy a $20 dinner gift voucher per guest in Hanoi"
                        >
                            <span className="ico-gift"></span> Enjoy a $20 dinner
                            gift voucher per guest in Hanoi
                        </li>
                        </ul>

                        <div
                        id="gif_cnt_2162_1754936577"
                        style={{ display: "none" }}
                        >
                        <div className="modal-promotion__header">
                            <p>
                            You will get the voucher for dinner in Hanoi value 20
                            USD/person.
                            </p>
                        </div>
                        <div className="modal-promotion__content">
                            Enjoy a $20 dinner gift voucher per guest in Hanoi
                        </div>
                        </div>
                        <div
                        id="pro_cnt_5501_1754936577"
                        style={{ display: "none" }}
                        >
                        <div className="modal-promotion__header">
                            Departure date in <b></b>
                            <span className="modal-promotion__header__sub">
                            Expired on 15 Aug 2025
                            </span>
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
                    <div
                        className="table_deal__item__info__right__map img-map"
                        data-toggle="modal"
                        data-target="#modal_tour_map"
                        data-id="highlights-of-vietnam-12-days"
                    >
                        <img
                        className="lazy-images"
                        width="173"
                        height="100"
                        src="https://d13jio720g7qcs.cloudfront.net/images/tours/370_207/68999d14be962.png"
                        alt="Highlights of Vietnam from North to South 12 days Map"
                        />
                        <div className="view-package margin-bottom-15">
                        <button className="btn btn-view-map" title="view map">
                            <span className="ico-i-map"></span>
                            <span className="map-text">View Map</span>
                        </button>
                        </div>
                    </div>
                    </div>
                </div>
                <div className="table_deal__item__duration">
                    <span className="font-14">12</span>
                </div>
                <div className="table_deal__item__price">
                    <div className="table_deal__item__price__left">
                    <span className="font-14">
                        <span className="font-size-13">US</span>
                        <span className="price-origin t-origin-300">$1,224</span>
                        <br />
                        <span className="color-red font-22 t-from-300">$955</span>
                        /pax
                    </span>
                    <div className="discount">22% off</div>
                    </div>
                    <div className="table_deal__item__price__right">
                    <a
                        title="Highlights of Vietnam from North to South 12 days"
                        href="https://www.bestpricetravel.com/vietnam-tours/highlights-of-vietnam-12-days.html"
                        className="btn-view-trip"
                    >
                        <span>View trip</span> <i className="ico-right"></i>
                    </a>
                    </div>
                </div>
                </div>

                <div
                data-count="6"
                className="table_deal__item table-deals-top-item 3 more hide-more"
                data-ym="2025-08"
                data-id="1988"
                >
                <div className="table_deal__item__info">
                    <div className="table_deal__item__info__left">
                    <span className="font-b">28 Aug 2025</span>
                    <br />
                    </div>
                    <div className="table_deal__item__info__right">
                    <div className="table_deal__item__info__right__text">
                        <h5>Best of Vietnam and Cambodia 15 days</h5>
                        <p className="route">
                        Hanoi <i className="ico-arrow-right"></i> Siem Reap
                        </p>

                        <ul className="list-unstyled">
                        <li>
                            <span className="ico-f-tag margin-right-5"></span>

                            <span
                            className="text-special pro-offer-note"
                            data-target="#pro_cnt_5384_1754936577"
                            data-placement="top"
                            data-class="pop-promotion"
                            data-modal-class="modal-promotion"
                            data-icon="icon-promotion.png"
                            data-title="Golden Day Hot Deals"
                            >
                            Golden Day Hot Deals
                            </span>
                        </li>

                        <li
                            className="deals-gift"
                            data-target="#gif_cnt_2162_1754936577"
                            data-ico-theme="ico-gift ico-circle-default"
                            data-class="pop-promotion pop-gif"
                            data-modal-class="modal-promotion pop-gif"
                            data-placement="top"
                            data-title="Enjoy a $20 dinner gift voucher per guest in Hanoi"
                        >
                            <span className="ico-gift"></span> Enjoy a $20 dinner
                            gift voucher per guest in Hanoi
                        </li>
                        </ul>

                        <div
                        id="gif_cnt_2162_1754936577"
                        style={{ display: "none" }}
                        >
                        <div className="modal-promotion__header">
                            <p>
                            You will get the voucher for dinner in Hanoi value 20
                            USD/person.
                            </p>
                        </div>
                        <div className="modal-promotion__content">
                            Enjoy a $20 dinner gift voucher per guest in Hanoi
                        </div>
                        </div>
                        <div
                        id="pro_cnt_5384_1754936577"
                        style={{ display: "none" }}
                        >
                        <div className="modal-promotion__header">
                            Departure date in <b></b>
                            <span className="modal-promotion__header__sub">
                            Expired on 15 Aug 2025
                            </span>
                        </div>

                        <div className="modal-promotion__content">
                            <div>
                            <p>Golden Day: 20% OFF</p>
                            <p>
                                Get voucher deals deals $100 for other services
                                needed.
                            </p>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div
                        className="table_deal__item__info__right__map img-map"
                        data-toggle="modal"
                        data-target="#modal_tour_map"
                        data-id="best-of-vietnam-and-cambodia-15-days"
                    >
                        <img
                        className="lazy-images"
                        width="173"
                        height="100"
                        src="https://d13jio720g7qcs.cloudfront.net/images/tours/370_207/68999d81d9745.png"
                        alt="Best of Vietnam and Cambodia 15 days Map"
                        />
                        <div className="view-package margin-bottom-15">
                        <button className="btn btn-view-map" title="view map">
                            <span className="ico-i-map"></span>
                            <span className="map-text">View Map</span>
                        </button>
                        </div>
                    </div>
                    </div>
                </div>
                <div className="table_deal__item__duration">
                    <span className="font-14">15</span>
                </div>
                <div className="table_deal__item__price">
                    <div className="table_deal__item__price__left">
                    <span className="font-14">
                        <span className="font-size-13">US</span>
                        <span className="price-origin t-origin-1988">$1949</span>
                        <br />
                        <span className="color-red font-22 t-from-1988">$1540</span>
                        /pax
                    </span>
                    <div className="discount">21% off</div>
                    </div>
                    <div className="table_deal__item__price__right">
                    <a
                        title="Best of Vietnam and Cambodia 15 days"
                        href="https://www.bestpricetravel.com/indochina-tours/best-of-vietnam-and-cambodia-15-days.html"
                        className="btn-view-trip"
                    >
                        <span>View trip</span> <i className="ico-right"></i>
                    </a>
                    </div>
                </div>
                </div>

                <div
                data-count="6"
                className="table_deal__item table-deals-top-item 4 more hide-more"
                data-ym="2025-08"
                data-id="2904"
                >
                <div className="table_deal__item__info">
                    <div className="table_deal__item__info__left">
                    <span className="font-b">28 Aug 2025</span>
                    <br />
                    </div>
                    <div className="table_deal__item__info__right">
                    <div className="table_deal__item__info__right__text">
                        <h5>
                        Vietnam Marvelous Budget Adventure: Group Tour 10 days
                        </h5>
                        <p className="route">
                        Hanoi <i className="ico-arrow-right"></i> Mekong Delta
                        </p>

                        <ul className="list-unstyled">
                        <li>
                            <span className="ico-f-tag margin-right-5"></span>
                            <span
                            className="text-special pro-offer-note"
                            data-target="#pro_cnt_5553_1754936577"
                            data-placement="top"
                            data-class="pop-promotion"
                            data-modal-class="modal-promotion"
                            data-icon="icon-promotion.png"
                            data-title="Golden Adventure at a Budget Price!"
                            >
                            Golden Adventure at a Budget Price!
                            </span>
                        </li>
                        </ul>

                        <div
                        id="pro_cnt_5553_1754936577"
                        style={{ display: "none" }}
                        >
                        <div className="modal-promotion__header">
                            Departure date in <b></b>
                            <span className="modal-promotion__header__sub">
                            Expired on 15 Aug 2025
                            </span>
                        </div>
                        <div className="modal-promotion__content">
                            <div>
                            <p>
                                You get 20% OFF for some golden day for your budget
                                adventure.
                            </p>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div
                        className="table_deal__item__info__right__map img-map"
                        data-toggle="modal"
                        data-target="#modal_tour_map"
                        data-id="vietnam-marvelous-budget-adventure-10-days"
                    >
                        <img
                        className="lazy-images"
                        width="173"
                        height="100"
                        src="https://d13jio720g7qcs.cloudfront.net/images/tours/370_207/689992f4c6281.png"
                        alt="Vietnam Marvelous Budget Adventure: Group Tour 10 days Map"
                        />
                        <div className="view-package margin-bottom-15">
                        <button className="btn btn-view-map" title="view map">
                            <span className="ico-i-map"></span>
                            <span className="map-text">View Map</span>
                        </button>
                        </div>
                    </div>
                    </div>
                </div>
                <div className="table_deal__item__duration">
                    <span className="font-14">10</span>
                </div>
                <div className="table_deal__item__price">
                    <div className="table_deal__item__price__left">
                    <span className="font-14">
                        <span className="font-size-13">US</span>
                        <span className="price-origin t-origin-2904">$974</span>
                        <br />
                        <span className="color-red font-22 t-from-2904">$799</span>
                        /pax
                    </span>
                    <div className="discount">18% off</div>
                    </div>
                    <div className="table_deal__item__price__right">
                    <a
                        title="Vietnam Marvelous Budget Adventure: Group Tour 10 days"
                        href="https://www.bestpricetravel.com/vietnam-tours/vietnam-marvelous-budget-adventure-10-days.html"
                        className="btn-view-trip"
                    >
                        <span>View trip</span> <i className="ico-right"></i>
                    </a>
                    </div>
                </div>
                </div>

                <div
                data-count="6"
                className="table_deal__item table-deals-top-item 5 more hide-more"
                data-ym="2025-08"
                data-id="2067"
                >
                <div className="table_deal__item__info">
                    <div className="table_deal__item__info__left">
                    <span className="font-b">28 Aug 2025</span>
                    <br />
                    </div>
                    <div className="table_deal__item__info__right">
                    <div className="table_deal__item__info__right__text">
                        <h5>
                        Highlights of Indochina: Vietnam, Cambodia & Thailand 3
                        weeks
                        </h5>
                        <p className="route">
                        Hanoi <i className="ico-arrow-right"></i> Bangkok
                        </p>

                        <ul className="list-unstyled">
                        <li>
                            <span className="ico-f-tag margin-right-5"></span>
                            <span
                            className="text-special pro-offer-note"
                            data-target="#pro_cnt_5384_1754936577"
                            data-placement="top"
                            data-class="pop-promotion"
                            data-modal-class="modal-promotion"
                            data-icon="icon-promotion.png"
                            data-title="Golden Day Hot Deals"
                            >
                            Golden Day Hot Deals
                            </span>
                        </li>
                        </ul>

                        <div
                        id="pro_cnt_5384_1754936577"
                        style={{ display: "none" }}
                        >
                        <div className="modal-promotion__header">
                            Departure date in <b></b>
                            <span className="modal-promotion__header__sub">
                            Expired on 15 Aug 2025
                            </span>
                        </div>

                        <div className="modal-promotion__content">
                            <div>
                            <p>Golden Day: 20% OFF</p>
                            <p>
                                Get voucher deals deals $100 for other services
                                needed.
                            </p>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div
                        className="table_deal__item__info__right__map img-map"
                        data-toggle="modal"
                        data-target="#modal_tour_map"
                        data-id="highlights-of-vietnam-cambodia-thailand-3-weeks"
                    >
                        <img
                        className="lazy-images"
                        width="173"
                        height="100"
                        src="https://d13jio720g7qcs.cloudfront.net/images/tours/370_207/66d7c52642df3.png"
                        alt="Highlights of Indochina: Vietnam, Cambodia & Thailand 3 weeks Map"
                        />
                        <div className="view-package margin-bottom-15">
                        <button className="btn btn-view-map" title="view map">
                            <span className="ico-i-map"></span>
                            <span className="map-text">View Map</span>
                        </button>
                        </div>
                    </div>
                    </div>
                </div>
                <div className="table_deal__item__duration">
                    <span className="font-14">21</span>
                </div>
                <div className="table_deal__item__price">
                    <div className="table_deal__item__price__left">
                    <span className="font-14">
                        <span className="font-size-13">US</span>
                        <span className="price-origin t-origin-2067">$3,274</span>
                        <br />
                        <span className="color-red font-22 t-from-2067">
                        $2,554
                        </span>
                        /pax
                    </span>
                    <div className="discount">22% off</div>
                    </div>
                    <div className="table_deal__item__price__right">
                    <a
                        title="Highlights of Indochina: Vietnam, Cambodia & Thailand 3 weeks"
                        href="https://www.bestpricetravel.com/indochina-tours/highlights-of-vietnam-cambodia-thailand-3-weeks.html"
                        className="btn-view-trip"
                    >
                        <span>View trip</span> <i className="ico-right"></i>
                    </a>
                    </div>
                </div>
                </div>

                <div className="div-btn">
                <button className="btn btn-border-blue btn-table-deal-top">
                    <span className="text">Show more</span>(
                    <span className="count">4</span>)
                    <svg
                    width="10"
                    height="7"
                    viewBox="0 0 10 7"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    >
                    <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M9.55185 1.11612C9.0637 0.627961 8.27224 0.627961 7.78409 1.11612L5.33464 3.56557L2.88519 1.11612C2.39703 0.627961 1.60557 0.627961 1.11742 1.11612C0.629264 1.60427 0.629264 2.39573 1.11742 2.88388L4.45075 6.21722C4.68517 6.45164 5.00312 6.58333 5.33464 6.58333C5.66616 6.58333 5.9841 6.45164 6.21852 6.21722L9.55185 2.88388C10.04 2.39573 10.04 1.60427 9.55185 1.11612Z"
                        fill="#2D9CDB"
                    ></path>
                    </svg>
                </button>
                </div>

                <div className="no-result text-center margin-bottom-15 hide">
                <span>No tour found.</span>
                </div>
            </div>
            </div>
        </section>

        <div className="modal fade popup-map" id="modal_tour_map" role="dialog">
            <div className="modal-dialog modal-lg">
            <div className="modal-content">
                <div className="modal-header header-map">
                <div className="header-map-title">Map of tour</div>
                <button
                    type="button"
                    className="close"
                    style={{ marginTop: "4px", fontSize: "16px", opacity: 0.8 }}
                    data-dismiss="modal"
                    aria-label="Close"
                >
                    <span className="ico-x"></span>
                </button>
                </div>
                <div
                className="modal-body body-map"
                id="modal_tour_map_content"
                ></div>
            </div>
            </div>
        </div>

        <div className="reasons-to-choose">
            <label className="title">5 Reasons to choose BestPrice Travel</label>
            <div className="reasons-to-choose-list container">
            <div className="reasons-item">
                <i className="ico-trophy"></i>
                <div className="d-flex-service">
                <label className="reasons-item-title">
                    15+ Years of Experience
                </label>
                <div className="reasons-item-des">
                    Excellent services highly rated by Tripadvisor Travelers' Choice
                </div>
                </div>
            </div>

            <div className="reasons-item">
                <i className="ico-route"></i>
                <div className="d-flex-service">
                <label className="reasons-item-title">
                    Operation by local experts
                </label>
                <div className="reasons-item-des">
                    5,000+ reliable partners & local specialists in the Southeast
                    Asia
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

        <div className="container read-real-review margin-top-40">
            <label className="title">
            Read reviews about us on trusted platforms
            </label>
            <div className="read-real-review-list">
            {/* Review Item 1 */}
            <div className="review-item-img">
                {" "}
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
            {/* Review Item 1 */}
            <div className="review-item-content">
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
                />
                by Trustpilot
                </div>
                <div className="review-item-content-des">
                {expanded[0]
                    ? `We had a great experience in vietnam, even that we have to change our
                    plans due typhoon Yagi, the help and support from Best Price Travel and
                    specially from Anna was superb!!! Lin the guide and the driver were very
                    friendly. I gladly recommend them, we can’t wait to return to Vietnam !!!
                    Anna thanks and extend our gratitude to your team!!!`
                    : `We had a great experience in vietnam, even that we have to change our plans due typhoon Yagi, the help and support from Best Price Travel and
                    specially from Anna was superb!!!...`}
                </div>
                <div
                className="review-more"
                onClick={() => toggleExpand(0)}
                style={{ cursor: "pointer", color: "blue" }}
                >
                {expanded[0] ? "Show less" : "Read more"}
                </div>
                <div className="date">2024-09-02, Mario</div>
            </div>
            {/* Review Item 2 */}
            <div className="review-item-content">
                <i className="ico-comma-right">
                Hanoi city tour on motorbike - best experience ever!
                </i>
                <div className="review-item-content-star">
                <img
                    className="lazy-images"
                    width="89"
                    height="16"
                    src="https://d13jio720g7qcs.cloudfront.net/assets/img/icon/circle-trip.png"
                    alt="icon circle"
                />
                by Tripadvisor
                </div>
                <div className="review-item-content-des">
                {expanded[1]
                    ? `We used Bestpice Travel. Our consultant was Hang Moon - the best
                    consultant ever! The guide that took us on the motorbike (Mr Tom) was
                    simply the best! It was a wonderful experience (and it was raining!!).`
                    : `We used Bestpice Travel. Our consultant was Hang Moon - the best consultant ever!...`}
                </div>
                <div
                className="review-more"
                onClick={() => toggleExpand(1)}
                style={{ cursor: "pointer", color: "blue" }}
                >
                {expanded[1] ? "Show less" : "Read more"}
                </div>
                <div className="date">2024-09-01, ohstudios2</div>
            </div>
            {/* Review Item 3 */}
            <div className="review-item-content">
                <i className="ico-comma-right">3 day Ha Long Bay experience</i>
                <div className="review-item-content-star">
                <img
                    className="lazy-images"
                    width="89"
                    height="16"
                    src="https://d13jio720g7qcs.cloudfront.net/assets/img/icon/circle-trip.png"
                    alt="icon circle"
                />
                by Tripadvisor
                </div>
                <div className="review-item-content-des">
                {expanded[2]
                    ? `We organised with the brilliant Mia Nguyen at Best Price travel for a 3
                    day, 2 night tour with Orchid cruises on their nostalgia boat. Mia’s help
                    and organisation was brilliant. Due to the typhoon we had to change plans
                    but she was helpful, friendly and organised throughout. We genuinely
                    could not have asked for more from her. The boat was clean, comfortable
                    and with some absolutely brilliant staff. We are well, plenty of options
                    and lots of food available. The trips we took from the boat were even
                    better than expected. An amazing experience.`
                    : `We organised with the brilliant Mia Nguyen at Best Price travel for a 3 day, 2 night tour with Orchid cruises...`}
                </div>
                <div
                className="review-more"
                onClick={() => toggleExpand(2)}
                style={{ cursor: "pointer", color: "blue" }}
                >
                {expanded[2] ? "Show less" : "Read more"}
                </div>
                <div className="date">2024-09-01, Gav S</div>
            </div>
            </div>
        </div>

        <div className="container hr-mobile">
            <hr className="margin-top-60 margin-bottom-0" />
        </div>

        {/** Questions Section **/}
        <section className="question">
            <div className="container question">
            <div className="content-width-850">
                <div className="question__title">
                <h2 id="h_qa">
                    Questions & Answers <strong>(287)</strong>
                </h2>
                <div
                    className="ask-question"
                    data-toggle="modal"
                    data-target="#questions_modal"
                >
                    Ask a Question
                </div>
                </div>

                <div className="question__list">
                <div itemScope itemType="https://schema.org/QAPage">
                    <div
                    className="question__item item"
                    itemProp="mainEntity"
                    itemScope
                    itemType="https://schema.org/Question"
                    >
                    <div className="question__item__question item-q-a">
                        <div className="q-a-content" data-user-name="Andrew">
                        <div className="col-info" data-question-id="9406">
                            <div className="col-icon">
                            <div className="col-icon-text">
                                <i className="ico-q-review"></i>
                                <span className="text-q-review" data-text="Andrew">
                                Q
                                </span>
                            </div>
                            <div className="q-info">
                                <label>Andrew</label>
                                <span className="font-14">03/12/2024</span>
                            </div>
                            </div>

                            <div className="q-detail" itemProp="name">
                            <p>
                                Hello there, I am looking for tours from Hanoi to
                                Sapa then HaGiang and back to Hanoi from 9 days.
                                Dates are starting Feb 19th to Feb 27 inclusive. I
                                have booked flights there and back, hotels in Hanoi,
                                but I find the tours through other websites such as
                                trip advisor about 3 times what you are quoting.
                                Please can you quote. In Sapa we(my partner and I)
                                want to seethe Fransipan Legend, the cable car, what
                                looks like a train or monorail on the mountain top
                                and the big hand of Sapa. Other things we are open
                                to suggestions. Thank you. Regards .
                            </p>
                            </div>

                            <div className="row-reply">
                            <span className="a-reply" data-id="a_reply_9406">
                                <i className="ico-reply"></i>
                                <span>1</span>
                                Reply
                            </span>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div className="question__item__answer item-q-a a_reply_9406">
                        <span className="hide" itemProp="answerCount">
                        1
                        </span>
                        <div
                        className="q-a-content answer-7556"
                        data-user-name="BestPrice"
                        >
                        <div
                            className="col-info"
                            itemProp="acceptedAnswer"
                            itemScope
                            itemType="https://schema.org/Answer"
                        >
                            <div className="col-icon">
                            <i className="ico-logo"></i>
                            <div className="q-info a-info">
                                <label>BestPrice</label>
                                <span>04/12/2024</span>
                            </div>
                            </div>
                            <div className="q-detail" itemProp="text">
                            @Andrew:
                            <p>
                                Hi Andrew! We have a perfect itinerary just for you:
                                <a href="https://www.bestpricetravel.com/vietnam-tours/hill-tribes-of-northern-vietnam-9-days.html">
                                Hill Tribes of Northwest & Northeast Vietnam 9
                                days
                                </a>
                                - this 9-day itinerary start and end in Hanoi,
                                including both Sapa and Ha Giang, we can customize a
                                little bit to add the Fansipan Legend with cable car
                                and monorail for your. Price is outstandingly
                                reasonable, only from $1634/person and is one of the
                                top best selling tour. Please check your email for
                                detail quotation. Thank you so much!
                            </p>
                            </div>

                            <div className="row-reply">
                            <span
                                className="a-vote margin-right-20"
                                onClick={() => vote_answer(7556)}
                            >
                                <i className="ico-like"></i>
                                <span
                                className="number-vote"
                                itemProp="upvoteCount"
                                >
                                1 Like
                                </span>
                            </span>
                            <span className="a-reply">
                                <i className="ico-reply"></i>
                                Reply
                            </span>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div className="question__item__reply"></div>
                    </div>
                </div>
                <div itemScope itemType="https://schema.org/QAPage">
                    <div
                    className="question__item item"
                    itemProp="mainEntity"
                    itemScope
                    itemType="https://schema.org/Question"
                    >
                    <div className="question__item__question item-q-a">
                        <div className="q-a-content" data-user-name="Sabrina">
                        <div className="col-info" data-question-id="9228">
                            <div className="col-icon">
                            <div className="col-icon-text">
                                <i className="ico-q-review"></i>
                                <span className="text-q-review" data-text="Sabrina">
                                Q
                                </span>
                            </div>
                            <div className="q-info">
                                <label>Sabrina</label>
                                <span className="font-14">18/10/2024</span>
                            </div>
                            </div>

                            <div className="q-detail" itemProp="name">
                            <p>
                                Hello, I'm solo travelling and will be arriving in
                                Vietnam on the 11th November to Ho Chi Min City. I
                                will be leaving Ho Chi Min on the 26th November to
                                take a flight elsewhere so my trip would need to
                                start and finish in HCM. I'm interested in food,
                                culture, seeing Hoi An, lantern festivals, Ha Long
                                Bay. Easy walks vs treks. I'm currently in
                                Singaopore. Please can you share some thoughts to
                                the trip as soon as possible ?
                            </p>
                            </div>

                            <div className="row-reply">
                            <span className="a-reply" data-id="a_reply_9228">
                                <i className="ico-reply"></i>
                                <span>1</span>
                                Reply
                            </span>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div className="question__item__answer item-q-a a_reply_9228">
                        <span className="hide" itemProp="answerCount">
                        1
                        </span>
                        <div
                        className="q-a-content answer-7479"
                        data-user-name="BestPrice"
                        >
                        <div
                            className="col-info"
                            itemProp="acceptedAnswer"
                            itemScope
                            itemType="https://schema.org/Answer"
                        >
                            <div className="col-icon">
                            <i className="ico-logo"></i>
                            <div className="q-info a-info">
                                <label>BestPrice</label>
                                <span>18/10/2024</span>
                            </div>
                            </div>
                            <div className="q-detail" itemProp="text">
                            @Sabrina:
                            <p>
                                Thank you for contacting us, our travel consultant
                                will contact you for more detail and suggest plan.
                            </p>
                            </div>

                            <div className="row-reply">
                            <span
                                className="a-vote margin-right-20"
                                onClick={() => vote_answer(7479)}
                            >
                                <i className="ico-like"></i>
                                <span
                                className="number-vote"
                                itemProp="upvoteCount"
                                >
                                1 Like
                                </span>
                            </span>
                            <span className="a-reply">
                                <i className="ico-reply"></i>
                                Reply
                            </span>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div className="question__item__reply"></div>
                    </div>
                </div>
                <div itemScope itemType="https://schema.org/QAPage">
                    <div
                    className="question__item item"
                    itemProp="mainEntity"
                    itemScope
                    itemType="https://schema.org/Question"
                    >
                    <div className="question__item__question item-q-a">
                        <div className="q-a-content" data-user-name="Nirav">
                        <div className="col-info" data-question-id="9115">
                            <div className="col-icon">
                            <div className="col-icon-text">
                                <i className="ico-q-review"></i>
                                <span className="text-q-review" data-text="Nirav">
                                Q
                                </span>
                            </div>
                            <div className="q-info">
                                <label>Nirav</label>
                                <span className="font-14">09/09/2024</span>
                            </div>
                            </div>

                            <div className="q-detail" itemProp="name">
                            <p>
                                Please suggest itenary for vietnam (starting from Ho
                                chi minh) and combodia and finally arrive in Hanoi
                                6th Dec to 16th December 2024 (both days inclusive)
                                No of passengers: 4 (you already have the details)
                                Starting from Ho chi minh and arrive in Hanoi by
                                16th Dec Price to include: Itenary with hotel
                                (atleast 5 star or thereabout).
                            </p>
                            </div>

                            <div className="row-reply">
                            <span className="a-reply" data-id="a_reply_9115">
                                <i className="ico-reply"></i>
                                <span>1</span>
                                Reply
                            </span>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div className="question__item__answer item-q-a a_reply_9115">
                        <span className="hide" itemProp="answerCount">
                        1
                        </span>
                        <div
                        className="q-a-content answer-7389"
                        data-user-name="BestPrice"
                        >
                        <div
                            className="col-info"
                            itemProp="acceptedAnswer"
                            itemScope
                            itemType="https://schema.org/Answer"
                        >
                            <div className="col-icon">
                            <i className="ico-logo"></i>
                            <div className="q-info a-info">
                                <label>BestPrice</label>
                                <span>09/09/2024</span>
                            </div>
                            </div>
                            <div className="q-detail" itemProp="text">
                            @Nirav:
                            <p>
                                Great to welcome you to Vietnam. Our travel
                                consultant will contact you to deeply understand
                                your needs then suggest you best plan.
                            </p>
                            </div>

                            <div className="row-reply">
                            <span
                                className="a-vote margin-right-20"
                                onClick={() => vote_answer(7389)}
                            >
                                <i className="ico-like"></i>
                                <span
                                className="number-vote"
                                itemProp="upvoteCount"
                                >
                                1 Like
                                </span>
                            </span>
                            <span className="a-reply">
                                <i className="ico-reply"></i>
                                Reply
                            </span>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div className="question__item__reply"></div>
                    </div>
                </div>
                <div itemScope itemType="https://schema.org/QAPage">
                    <div
                    className="question__item item"
                    itemProp="mainEntity"
                    itemScope
                    itemType="https://schema.org/Question"
                    >
                    <div className="question__item__question item-q-a">
                        <div
                        className="q-a-content"
                        data-user-name="Ele william Moses"
                        >
                        <div className="col-info" data-question-id="9022">
                            <div className="col-icon">
                            <div className="col-icon-text">
                                <i className="ico-q-review"></i>
                                <span
                                className="text-q-review"
                                data-text="Ele william Moses"
                                >
                                Q
                                </span>
                            </div>
                            <div className="q-info">
                                <label>Ele william Moses</label>
                                <span className="font-14">06/08/2024</span>
                            </div>
                            </div>

                            <div className="q-detail" itemProp="name">
                            <p>How can I come I don't have Visa</p>
                            </div>

                            <div className="row-reply">
                            <span className="a-reply" data-id="a_reply_9022">
                                <i className="ico-reply"></i>
                                <span>1</span>
                                Reply
                            </span>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div className="question__item__answer item-q-a a_reply_9022">
                        <span className="hide" itemProp="answerCount">
                        1
                        </span>
                        <div
                        className="q-a-content answer-7320"
                        data-user-name="BestPrice"
                        >
                        <div
                            className="col-info"
                            itemProp="acceptedAnswer"
                            itemScope
                            itemType="https://schema.org/Answer"
                        >
                            <div className="col-icon">
                            <i className="ico-logo"></i>
                            <div className="q-info a-info">
                                <label>BestPrice</label>
                                <span>06/08/2024</span>
                            </div>
                            </div>
                            <div className="q-detail" itemProp="text">
                            @Ele william Moses:
                            <p>
                                Which country where are you from so we can check the
                                visa process.
                            </p>
                            </div>

                            <div className="row-reply">
                            <span
                                className="a-vote margin-right-20"
                                onClick={() => vote_answer(7320)}
                            >
                                <i className="ico-like"></i>
                                <span
                                className="number-vote"
                                itemProp="upvoteCount"
                                >
                                1 Like
                                </span>
                            </span>
                            <span className="a-reply">
                                <i className="ico-reply"></i>
                                Reply
                            </span>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div className="question__item__reply"></div>
                    </div>
                </div>
                <div itemScope itemType="https://schema.org/QAPage">
                    <div
                    className="question__item item"
                    itemProp="mainEntity"
                    itemScope
                    itemType="https://schema.org/Question"
                    >
                    <div className="question__item__question item-q-a">
                        <div
                        className="q-a-content"
                        data-user-name="Elizabeth Farr"
                        >
                        <div className="col-info" data-question-id="9020">
                            <div className="col-icon">
                            <div className="col-icon-text">
                                <i className="ico-q-review"></i>
                                <span
                                className="text-q-review"
                                data-text="Elizabeth Farr"
                                >
                                Q
                                </span>
                            </div>
                            <div className="q-info">
                                <label>Elizabeth Farr</label>
                                <span className="font-14">05/08/2024</span>
                            </div>
                            </div>

                            <div className="q-detail" itemProp="name">
                            <p>
                                My brother and I have flight arriving into danang
                                nov 12 around three thirty in afternoon We are
                                leaving from hanoi Sunday November 17 Ha long bay
                                with swim stop is a priority. . .we have weekend
                                engagements.so are not available from friday late
                                afternoon til our departure on Sunday . Can you
                                assist in itinerary getting us to Hanoi airport area
                                accommodations tour etc We will be leaving for a
                                week in Thailand after Can you assist there as well
                                Im in California USA so Im guessing will be a lag in
                                planning with Vietnam Im going to sleep now hoping
                                to get response by tomorrow in how to proceed with a
                                customized plan Thank you Elizabeth
                            </p>
                            </div>

                            <div className="row-reply">
                            <span className="a-reply" data-id="a_reply_9020">
                                <i className="ico-reply"></i>
                                <span>1</span>
                                Reply
                            </span>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div className="question__item__answer item-q-a a_reply_9020">
                        <span className="hide" itemProp="answerCount">
                        1
                        </span>
                        <div
                        className="q-a-content answer-7318"
                        data-user-name="BestPrice"
                        >
                        <div
                            className="col-info"
                            itemProp="acceptedAnswer"
                            itemScope
                            itemType="https://schema.org/Answer"
                        >
                            <div className="col-icon">
                            <i className="ico-logo"></i>
                            <div className="q-info a-info">
                                <label>BestPrice</label>
                                <span>05/08/2024</span>
                            </div>
                            </div>
                            <div className="q-detail" itemProp="text">
                            @Elizabeth Farr:
                            <p>
                                We will help you plan a customized trip, please
                                check your email.
                            </p>
                            </div>

                            <div className="row-reply">
                            <span
                                className="a-vote margin-right-20"
                                onClick={() => vote_answer(7318)}
                            >
                                <i className="ico-like"></i>
                                <span
                                className="number-vote"
                                itemProp="upvoteCount"
                                >
                                1 Like
                                </span>
                            </span>
                            <span className="a-reply">
                                <i className="ico-reply"></i>
                                Reply
                            </span>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div className="question__item__reply"></div>
                    </div>
                </div>
                </div>
                <div className="text-center">
                <button
                    className="btn-more-question"
                    id="btn_more_question"
                    onClick={() => show_more_questions()}
                >
                    Show more <strong>(282)</strong>
                    <i className="ico-chevron-down margin-left-3"></i>
                </button>
                </div>
                <div className="input-reply">
                <textarea
                    className="text-reply"
                    name="answer_content"
                    id="answer_content"
                    cols="30"
                    rows="3"
                ></textarea>
                <button
                    className="btn btn-default btn-block btn-reply"
                    data-toggle="modal"
                    data-target="#answer_modal"
                >
                    Send
                </button>
                <div className="clearfix"></div>
                </div>
            </div>
            </div>
            <div
            id="questions_modal"
            className="modal-questions modal fade"
            role="dialog"
            >
            <div className="modal-dialog">
                <div className="modal-content">
                <div className="modal-header">
                    <button
                    type="button"
                    className="close"
                    data-dismiss="modal"
                    aria-label="Close"
                    >
                    <span aria-hidden="true"> </span>
                    </button>
                    <div className="modal-title h3-title">Send Question</div>
                </div>
                <div className="modal-body">
                    <div className="content">
                    <input type="hidden" id="quest_des_id" value="235" />
                    <input type="hidden" id="quest_type_id" value="0" />
                    <input
                        type="hidden"
                        id="page_question_id"
                        value="dmlldG5hbS10b3Vycw=="
                    />
                    <div className="row">
                        <div className="col-xs-12 col-md-6 margin-bottom-15">
                        <input
                            type="text"
                            className="form-control"
                            name="name"
                            id="question_full_name"
                            placeholder="Full Name"
                        />
                        </div>
                        <div className="col-xs-12 col-md-6 margin-bottom-15">
                        <input
                            type="text"
                            className="form-control"
                            name="email"
                            id="question_email"
                            placeholder="Email Address"
                        />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-xs-12">
                        <textarea
                            className="form-control"
                            name="content"
                            rows="10"
                            maxLength="2000"
                            id="question_content"
                            placeholder="Ask us now"
                        ></textarea>
                        </div>
                        <div className="col-xs-12 text-center margin-top-10">
                        <button
                            type="button"
                            className="btn btn-default"
                            onClick={() => send_question(1)}
                        >
                            Send Question
                        </button>
                        </div>
                    </div>
                    </div>
                    <div className="notification text-center hidden">
                    Thank you very much for your question. We will answer you
                    soonest within 1 working day
                    </div>
                </div>
                </div>
            </div>
            </div>

            <div
            id="answer_modal"
            className="modal-questions modal fade"
            role="dialog"
            >
            <div className="modal-dialog">
                <div className="modal-content">
                <div className="modal-header">
                    <button
                    type="button"
                    className="close"
                    data-dismiss="modal"
                    aria-label="Close"
                    >
                    <span aria-hidden="true"> </span>
                    </button>
                    <div className="modal-title h3-title">Your Information</div>
                </div>
                <div className="modal-body">
                    <div className="content">
                    <input type="hidden" id="question_id" />
                    <div className="row form-group">
                        <div className="col-xs-12">
                        <input
                            type="text"
                            className="form-control"
                            name="name"
                            id="answer_full_name"
                            placeholder="Full Name"
                        />
                        </div>
                        <div className="col-xs-12 margin-top-20">
                        <input
                            type="text"
                            className="form-control"
                            name="email"
                            id="answer_email"
                            placeholder="Email Address"
                        />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-xs-12 text-center margin-top-10">
                        <button
                            type="button"
                            className="btn btn-default"
                            onClick={() => send_question(0)}
                        >
                            Send answer
                        </button>
                        </div>
                    </div>
                    </div>
                    <div className="notification text-center hidden">
                    Thank you very much for your question. We will answer you
                    soonest within 1 working day
                    </div>
                </div>
                </div>
            </div>
            </div>
        </section>

        <section className="container travel_guide cruise-travel-guide">
            <h2>Latest Articles</h2>
            <div className="row">
            <div className="col-xs-12 col-md-3">
                <a
                className="travel_guide__item"
                href="https://www.bestpricetravel.com/travel-guide/5-useful-information-for-first-time-visitors-when-travelling-to-vietnam-218.html"
                >
                <img
                    className="img-responsive"
                    width="290"
                    height="156"
                    src="images/6430e2afb8fbb.jpg"
                    alt="5 Useful Travel Tips For First-time Visitors When Travelling To Vietnam"
                    loading="lazy"
                />
                <div className="travel_guide__item__content">
                    <div className="travel_guide__item__name">
                    5 Useful Travel Tips For First-time Visitors When Travelling
                    To Vietnam
                    </div>
                    <div className="travel_guide__item__info">
                    March 15, 2024 - 38932 Views
                    </div>
                </div>
                </a>
            </div>

            <div className="col-xs-12 col-md-3">
                <a
                className="travel_guide__item"
                href="https://www.bestpricetravel.com/travel-guide/is-it-safe-to-travel-in-vietnam-1401.html"
                >
                <img
                    className="img-responsive"
                    width="290"
                    height="156"
                    src="images/5f27cd2f4dde2.jpg"
                    alt="Is it safe to travel in Vietnam?"
                    loading="lazy"
                />
                <div className="travel_guide__item__content">
                    <div className="travel_guide__item__name">
                    Is it safe to travel in Vietnam?
                    </div>
                    <div className="travel_guide__item__info">
                    February 26, 2024 - 783 Views
                    </div>
                </div>
                </a>
            </div>

            <div className="col-xs-12 col-md-3">
                <a
                className="travel_guide__item"
                href="https://www.bestpricetravel.com/travel-guide/most-common-travel-scams-to-avoid-in-vietnam-452.html"
                >
                <img
                    className="img-responsive"
                    width="290"
                    height="156"
                    src="images/603c5f12f273b.jpg"
                    alt="Most Common Travel Scams to Avoid in Vietnam"
                    loading="lazy"
                />
                <div className="travel_guide__item__content">
                    <div className="travel_guide__item__name">
                    Most Common Travel Scams to Avoid in Vietnam
                    </div>
                    <div className="travel_guide__item__info">
                    January 18, 2024 - 4695 Views
                    </div>
                </div>
                </a>
            </div>

            <div className="col-xs-12 col-md-3">
                <a
                className="travel_guide__item"
                href="https://www.bestpricetravel.com/travel-guide/tips-for-travelling-vietnam-on-a-budget-326.html"
                >
                <img
                    className="img-responsive"
                    width="290"
                    height="156"
                    src="images/57578bbb4e643.jpg"
                    alt="Tips For Traveling Vietnam On A Budget"
                    loading="lazy"
                />
                <div className="travel_guide__item__content">
                    <div className="travel_guide__item__name">
                    Tips For Traveling Vietnam On A Budget
                    </div>
                    <div className="travel_guide__item__info">
                    April 13, 2021 - 5043 Views
                    </div>
                </div>
                </a>
            </div>
            </div>

            <div className="travel_guide__see_all">
            <a
                className="btn btn-default btn-more btn-more-cruise"
                href="https://www.bestpricetravel.com/travel-guide/vietnam.html"
            >
                View all <i className="ico-right"></i>
            </a>
            </div>
        </section>

        <div className="cruise_link">
            <div className="container">
            <div className="h3-title">Travel styles</div>
            <div className="cruise_link__list margin-top-20">
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/highlight-tours">
                    Highlight Tours (14)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/family-holidays">
                    Family Holidays (16)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/food-tours">
                    Food Tours (13)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/beach-holidays">
                    Beach Holidays (14)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/small-group-tours">
                    Small Group (18)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/adventure-tours">
                    Adventure Tours (44)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/luxury-tours">
                    Luxury Tours (38)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/honeymoon-package-tours">
                    Honeymoon Package (7)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/trekking-hiking-tours">
                    Trekking &amp; Hiking (11)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/budget-tours">
                    Budget Tours (11)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/boat-tours">
                    Boat Tours (25)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/cycling-bike-tours">
                    Cycling &amp; Bike (21)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/motorbike-tours">
                    Motorbike Tours (9)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/golf-holidays">
                    Golf Holidays (10)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/medical-tours">
                    Medical Tours (19)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/health-spa-wellness-tours">
                    Health, Spa &amp; Wellness (11)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/war-tours">
                    War Tours (9)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/private-tours">
                    Private Tours (52)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/unique-tours">
                    Unique Tours (8)
                </a>
                </div>
            </div>

            <div className="h3-title">Combine Packages</div>
            <div className="cruise_link__list margin-top-20">
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/indochina-tours/vietnam-cambodia-tours">
                    Vietnam - Cambodia Tours
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/indochina-tours/vietnam-cambodia-thailand-tours">
                    Vietnam - Cambodia - Thailand Tours
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/indochina-tours/vietnam-laos-cambodia-tours">
                    Vietnam - Lao - Cambodia Tours
                </a>
                </div>
            </div>

            <div className="h3-title">Durations</div>
            <div className="cruise_link__list margin-top-20">
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/5-days">
                    5 days
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/7-days">
                    7 days
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/10-days">
                    10 days
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/2-weeks">
                    2 weeks
                </a>
                </div>
            </div>

            <div className="h3-title">Vietnam tours destinations</div>
            <div className="cruise_link__list margin-top-20">
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/hanoi-tours">
                    Hanoi (37)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/halong-bay-cruises">
                    Halong Bay (194)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/hoi-an-tours">
                    Hoi An (23)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/ho-chi-minh-city-tours">
                    Ho Chi Minh City (29)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/hue-tours">Hue (17)</a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/sapa-tours">Sapa (19)</a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/nha-trang-tours">
                    Nha Trang (19)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/ninh-binh-tours">
                    Ninh Binh (15)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/da-nang-tours">
                    Da Nang (9)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/mekong-delta-tours">
                    Mekong Delta (26)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/city-tours">
                    Vietnam City Tour (31)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/phu-quoc-tours">
                    Phu Quoc (14)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/ha-giang-tours">
                    Ha Giang (10)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/halong-sapa-tours">
                    Halong - Sapa (5)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/northern-vietnam-tours">
                    Northern Vietnam (34)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/southern-vietnam-tours">
                    Southern Vietnam (20)
                </a>
                </div>
                <div className="cruise_link__list__item">
                <a href="https://www.bestpricetravel.com/vietnam-tours/central-vietnam-tours">
                    Central Vietnam (15)
                </a>
                </div>
            </div>
            </div>
        </div>

        <div
            className="modal fade"
            id="filterModal"
            tabIndex={-1}
            role="dialog"
            aria-labelledby="myModalLabel"
        >
            <div className="modal-dialog" role="document">
            <div className="modal-content">
                <div className="modal-header">
                <button
                    type="button"
                    className="close"
                    data-dismiss="modal"
                    aria-label="Close"
                >
                    <span aria-hidden="true"> </span>
                </button>
                <label className="modal-title" id="myModalLabel">
                    Filter Results
                </label>
                </div>
                <div className="modal-body" id="filterModalBody"></div>
                <div className="modal-footer">
                <div className="row">
                    <div className="col-xs-6">
                    <button
                        type="button"
                        className="btn btn-default btn-block"
                        onClick={() => reset_filters()}
                    >
                        Reset
                    </button>
                    </div>
                    <div className="col-xs-6">
                    <button
                        type="button"
                        className="btn btn-orange btn-block"
                        onClick={() => filter_results()}
                    >
                        Done
                    </button>
                    </div>
                </div>
                </div>
            </div>
            </div>
        </div>
    </div>
  );
};
export default BodyMain;
