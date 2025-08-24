import React from 'react';
//import './Header.css';

const Header = () => {
  const validate_search_text = () => {
    const searchInput = document.getElementById('search_text').value.trim();
    if (searchInput === '') {
      alert('Please enter a search term.');
      return false;
    }
    return true;
  };

  const region_switcher = (regionClass) => {
    const selectedRegion = document.querySelector(regionClass);
    if (selectedRegion) {
      const regionValue = selectedRegion.getAttribute('data-value');
      console.log(`Switched to region: ${regionValue}`);
    }
  };
  const go_url = (url) => {
    window.location.href = url;
  };

  return (
    <div className="flex flex-col items-center">
      <header id="headerTop">
        <div className="container mx-auto flex justify-between items-center">
          <a href="https://www.bestpricetravel.com" className="logo" title="BestPrice Travel">
            <img
              loading="lazy"
              width="180"
              height="30"
              src="images/bestpricetravel-logo-28122023.svg"
              alt="BestPrice Travel"
            />
          </a>
          <div className="header-top-menu flex">
            <span className="btn-side-menu pull-right visible-xs margin-right-15 margin-top-20">
              <i className="ico-x"></i>
            </span>
            <nav className="nav-des">
              <ul className="nav nav-tabs">
                <li className="">
                  <button
                    className="mnu-main mnu-level-1 dropdown-toggle"
                    id="dropdownMenuDestination"
                    data-toggle="dropdown"
                    data-target="mg-s-tours"
                  >
                    Tours
                  </button>
                  <div
                    className="dropdown-menu mega-menu mg-dropdown mg-s-tours header-mega-menu-new dropdownMenuDestination"
                    aria-labelledby="dropdownMenuDestination"
                  >
                    <div className="d-flex-menu">
                      <ul className="nav nav-tabs nav-pills nav-stacked" role="tablist">
                        <li role="presentation" className="active">
                          <div
                            className="tab-menu"
                            href="#vietnam"
                            data-url="https://www.bestpricetravel.com/vietnam-tours"
                            data-backdrop="static"
                            aria-controls="vietnam"
                            role="tab"
                            data-toggle="tab"
                            aria-expanded="false"
                          >
                            Vietnam Tours
                          </div>
                        </li>
                        <li role="presentation">
                          <div
                            className="tab-menu"
                            href="#cambodia"
                            data-url="https://www.bestpricetravel.com/cambodia-tours"
                            data-backdrop="static"
                            aria-controls="cambodia"
                            role="tab"
                            data-toggle="tab"
                          >
                            Cambodia Tours
                          </div>
                        </li>
                        <li role="presentation">
                          <div
                            className="tab-menu"
                            href="#laos"
                            data-url="https://www.bestpricetravel.com/laos-tours"
                            data-backdrop="static"
                            aria-controls="laos"
                            role="tab"
                            data-toggle="tab"
                            aria-expanded="false"
                          >
                            Laos Tours
                          </div>
                        </li>
                        <li role="presentation">
                          <div
                            className="tab-menu"
                            href="#thailand"
                            data-url="https://www.bestpricetravel.com/thailand-tours"
                            data-backdrop="static"
                            aria-controls="thailand"
                            role="tab"
                            data-toggle="tab"
                            aria-expanded="false"
                          >
                            Thailand Tours
                          </div>
                        </li>
                        <li role="presentation">
                          <div
                            className="tab-menu"
                            href="#myanmar"
                            data-url="https://www.bestpricetravel.com/myanmar-tours"
                            data-backdrop="static"
                            aria-controls="myanmar"
                            role="tab"
                            data-toggle="tab"
                            aria-expanded="true"
                          >
                            Myanmar Tours
                          </div>
                        </li>
                        <li role="presentation">
                          <div
                            className="tab-menu"
                            href="#indochina"
                            data-url="https://www.bestpricetravel.com/indochina-tours"
                            data-backdrop="static"
                            aria-controls="indochina"
                            role="tab"
                            data-toggle="tab"
                          >
                            Indochina Tours
                          </div>
                        </li>
                      </ul>
                      <div className="tab-content mega_menu_content">
                        <div className="icon-close-mega-menu visible-xs">
                          <i className="ico-arrow-right ic-left"></i>
                          <span className="btn-side-menu pull-right">
                            <i className="ico-x"></i>
                          </span>
                        </div>
                        <div role="tabpanel" className="tab-pane" id="vietnam">
                          <div className="mega-item-menu">
                            <a
                              className="label"
                              href="https://www.bestpricetravel.com/vietnam-tours"
                              title="Vietnam tours"
                            >
                              ALL Vietnam Tour Packages
                            </a>
                            <ul>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/vietnam-tours/highlight-tours"
                                  title="Vietnam Highlight Tours"
                                >
                                  Highlight Tours
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/vietnam-tours/family-holidays"
                                  title="Vietnam Family Holidays"
                                >
                                  Family Holidays
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/vietnam-tours/luxury-tours"
                                  title="Vietnam Luxury Tours"
                                >
                                  Luxury Tours
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/vietnam-tours/beach-holidays"
                                  title="Vietnam Beach Holidays"
                                >
                                  Beach Holidays
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/vietnam-tours/small-group-tours"
                                  title="Vietnam Small Group"
                                >
                                  Small Group
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/vietnam-tours/adventure-tours"
                                  title="Vietnam Adventure Tours"
                                >
                                  Adventure Tours
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/vietnam-tours/honeymoon-package-tours"
                                  title="Vietnam Honeymoon Package"
                                >
                                  Honeymoon Package
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/vietnam-tours/trekking-hiking-tours"
                                  title="Vietnam Trekking & Hiking"
                                >
                                  Trekking & Hiking
                                </a>
                              </li>
                            </ul>
                          </div>
                          <div className="mega-item-menu">
                            <a
                              className="label"
                              href="https://www.bestpricetravel.com/vietnam-tours/city-tours"
                              title="Vietnam city tours"
                            >
                              Vietnam city tours
                            </a>
                            <ul>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/hanoi-tours"
                                  title="Hanoi Tours"
                                >
                                  Hanoi
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/halong-bay-cruises"
                                  title="Halong Bay Tours"
                                >
                                  Halong Bay
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/hoi-an-tours"
                                  title="Hoi An Tours"
                                >
                                  Hoi An
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/ho-chi-minh-city-tours"
                                  title="Ho Chi Minh City Tours"
                                >
                                  Ho Chi Minh City
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/hue-tours"
                                  title="Hue Tours"
                                >
                                  Hue
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/sapa-tours"
                                  title="Sapa Tours"
                                >
                                  Sapa
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div role="tabpanel" className="tab-pane" id="cambodia">
                          <div className="mega-item-menu">
                            <a
                              className="label"
                              href="https://www.bestpricetravel.com/cambodia-tours"
                              title="Vietnam tours"
                            >
                              ALL Cambodia Tour Packages
                            </a>
                            <ul>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/cambodia-tours/luxury-tours"
                                  title="Cambodia Luxury Tours"
                                >
                                  Luxury Tours
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/cambodia-tours/private-tours"
                                  title="Cambodia Private Tours"
                                >
                                  Private Tours
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/cambodia-tours/cycling-tours"
                                  title="Cambodia Cycling Tours"
                                >
                                  Cycling Tours
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/cambodia-tours/luxury-tours"
                                  title="Cambodia Luxury Tours"
                                >
                                  Luxury Tours
                                </a>
                              </li>
                            </ul>
                          </div>
                          <div className="mega-item-menu">
                            <a
                              className="label"
                              href="https://www.bestpricetravel.com/cambodia-tours/city-tours"
                              title="Cambodia city tours"
                            >
                              Cambodia city tours
                            </a>
                            <ul>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/battambang-tours"
                                  title="Battambang Tours"
                                >
                                  Battambang
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/phnom-penh-tours"
                                  title="Phnom Penh Tours"
                                >
                                  Phnom Penh
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/battambang-tours"
                                  title="Battambang Tours"
                                >
                                  Battambang
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div role="tabpanel" className="tab-pane" id="laos">
                          <div className="mega-item-menu">
                            <a
                              className="label"
                              href="https://www.bestpricetravel.com/laos-tours"
                              title="Laos Tours"
                            >
                              All Laos Tour Packages
                            </a>
                            <ul>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/laos-tours/family-tours"
                                  title="Laos Adventure Tours"
                                >
                                  Adventure Tours
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/laos-tours/classic-tours"
                                  title="Laos Classic Tours"
                                >
                                  Classic Tours
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/laos-tours/private-tours"
                                  title="Laos Private Tours"
                                >
                                  Private Tours
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/laos-tours/adventure-tours"
                                  title="Laos Adventure Tours"
                                >
                                  Adventure Tours
                                </a>
                              </li>
                            </ul>
                          </div>
                          <div className="mega-item-menu">
                            <label>Laos city tours</label>
                            <ul>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/luang-prabang-tours"
                                  title="Luang Prabang Tours"
                                >
                                  Luang Prabang
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/vientiane-tours"
                                  title="Vientiane Tours"
                                >
                                  Vientiane
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/vang-vieng-tours"
                                  title="Vang Vieng Tours"
                                >
                                  Vang Vieng
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div role="tabpanel" className="tab-pane" id="thailand">
                          <div className="mega-item-menu">
                            <a
                              className="label"
                              href="https://www.bestpricetravel.com/thailand-tours"
                              title="Thailand Tours"
                            >
                              All Thailand Tour Packages
                            </a>
                            <ul>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/thailand-tours/luxury-tours"
                                  title="Thailand Luxury Tours"
                                >
                                  Luxury Tours
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/thailand-tours/family-tours"
                                  title="Thailand Family Tours"
                                >
                                  Family Tours
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/thailand-tours/honeymoon-package-tours"
                                  title="Thailand Honeymoon Package"
                                >
                                  Honeymoon Package
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/thailand-tours/beach-holidays"
                                  title="Thailand Beach Holidays"
                                >
                                  Beach Holidays
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/thailand-tours/private-tours"
                                  title="Thailand Private Tours"
                                >
                                  Private Tours
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/thailand-tours/cheap-tours"
                                  title="Thailand Cheap Tours"
                                >
                                  Cheap Tours
                                </a>
                              </li>
                            </ul>
                          </div>
                          <div className="mega-item-menu">
                            <label>Thailand city tours</label>
                            <ul>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/bangkok-tours"
                                  title="Bangkok Tours"
                                >
                                  Bangkok
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/chiang-mai-tours"
                                  title="Chiang Mai Tours"
                                >
                                  Chiang Mai
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/chiang-mai-tours"
                                  title="Chiang Mai Tours"
                                >
                                  Chiang Mai
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/koh-samui-tours"
                                  title="Koh Samui Tours"
                                >
                                  Koh Samui
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div role="tabpanel" className="tab-pane" id="myanmar">
                          <div className="mega-item-menu">
                            <a
                              className="label"
                              href="https://www.bestpricetravel.com/myanmar-tours"
                              title="Myanmar Tours"
                            >
                              All Myanmar Tour Packages
                            </a>
                            <ul>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/myanmar-tours/classic-tours"
                                  title="Myanmar Classic Tours"
                                >
                                  Classic Tours
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/myanmar-tours/family-tours"
                                  title="Myanmar Family Tours"
                                >
                                  Family Tours
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/myanmar-tours/luxury-tours"
                                  title="Myanmar Luxury Tours"
                                >
                                  Luxury Tours
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/myanmar-tours/adventure-tours"
                                  title="Myanmar Adventure Tours"
                                >
                                  Adventure Tours
                                </a>
                              </li>
                            </ul>
                          </div>
                          <div className="mega-item-menu">
                            <label>Myanmar city tours</label>
                            <ul>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/bagan-tours"
                                  title="Bagan Tours"
                                >
                                  Bagan
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/mandalay-tours"
                                  title="Mandalay Tours"
                                >
                                  Mandalay
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/yangon-tours"
                                  title="Yangon Tours"
                                >
                                  Yangon
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/inle-lake-tours"
                                  title="Inle Lake Tours"
                                >
                                  Inle Lake
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div role="tabpanel" className="tab-pane active" id="indochina">
                          <div className="mega-item-menu">
                            <a
                              className="label"
                              href="https://www.bestpricetravel.com/indochina-tours"
                              title="Indochina Tours"
                            >
                              All Indochina Tour Packages
                            </a>
                            <ul>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/indochina-tours"
                                  title="Indochina Tours"
                                >
                                  All Indochina Tour Packages
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/indochina-tours/vietnam-cambodia-thailand-tours"
                                  title="Vietnam Cambodia Thailand"
                                >
                                  Vietnam Cambodia Thailand
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/indochina-tours/vietnam-laos-cambodia-tours"
                                  title="Vietnam Laos Cambodia"
                                >
                                  Vietnam Laos Cambodia
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/indochina-tours/vietnam-thailand-tours"
                                  title="Vietnam Thailand"
                                >
                                  Vietnam Thailand
                                </a>
                              </li>
                            </ul>
                          </div>
                          <div className="mega-item-menu">
                            <label>Indochina country tours</label>
                            <ul>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/vietnam-tours"
                                  title="Vietnam Tours"
                                >
                                  Vietnam
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/cambodia-tours"
                                  title="Cambodia Tours"
                                >
                                  Cambodia
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/laos-tours"
                                  title="Laos Tours"
                                >
                                  Laos
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/thailand-tours"
                                  title="Thailand Tours"
                                >
                                  Thailand
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/myanmar-tours"
                                  title="Myanmar Tours"
                                >
                                  Myanmar
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="">
                  <button
                    className="mnu-main mnu-level-1 dropdown-toggle"
                    id="dropdownMenuCruise"
                    data-toggle="dropdown"
                    data-target="mg-s-cruises"
                  >
                    Cruises
                  </button>
                  <div
                    className="dropdown-menu mega-menu mg-dropdown mg-s-cruises header-mega-menu-new dropdownMenuCruise"
                    aria-labelledby="dropdownMenuCruise"
                  >
                    <div className="d-flex-menu">
                      <ul className="nav nav-tabs nav-pills nav-stacked" role="tablist">
                        <li role="presentation" className="active">
                          <div
                            className="tab-menu"
                            title="Halong Bay Cruises: Great offer rates 2025"
                            href="#halong_mnu"
                            data-url="https://www.bestpricetravel.com/halong-bay-cruises"
                            role="tab"
                            data-toggle="tab"
                            aria-expanded="true"
                          >
                            Halong Bay Cruises
                          </div>
                        </li>
                        <li role="presentation" className="">
                          <div
                            className="tab-menu"
                            title="Mekong River Cruises: Great offer rates 2025"
                            href="#mekong_mnu"
                            data-url="https://www.bestpricetravel.com/mekong-river-cruises"
                            role="tab"
                            data-toggle="tab"
                            aria-expanded="false"
                          >
                            Mekong River Cruises
                          </div>
                        </li>
                        <li role="presentation" className="">
                          <a
                            className="link-menu"
                            title="Myanmar River Cruises"
                            href="https://www.bestpricetravel.com/myanmar-river-cruises"
                          >
                            Myanmar River Cruises
                          </a>
                        </li>
                      </ul>
                      <div className="tab-content mega_menu_content">
                        <div className="icon-close-mega-menu visible-xs">
                          <i className="ico-arrow-right ic-left"></i>
                          <span className="btn-side-menu pull-right">
                            <i className="ico-x"></i>
                          </span>
                        </div>
                        <div role="tabpanel" className="tab-pane active" id="halong_mnu">
                          <div className="mega-item-menu">
                            <a
                              className="label"
                              title="Halong Bay Cruises: Great offer rates 2025"
                              href="https://www.bestpricetravel.com/halong-bay-cruises"
                            >
                              ALL HALONG BAY CRUISES
                            </a>
                            <ul>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/halong-bay-cruises/luxury-cruises"
                                  title="Halong Bay Luxury Cruises"
                                >
                                  Luxury Cruises
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/halong-bay-cruises/budget-cruises"
                                  title="Halong Bay Budget Cruises"
                                >
                                  Budget Cruises
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/halong-bay-cruises/day-cruises"
                                  title="Halong Bay Day Cruises"
                                >
                                  Day Cruises
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/halong-bay-cruises/lan-ha-bay-cruises"
                                  title="Lan Ha Bay Cruises"
                                >
                                  Lan Ha Bay
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/halong-bay-cruises/bai-tu-long-bay-cruises"
                                  title="Bai Tu Long Bay Cruises"
                                >
                                  Bai Tu Long Bay
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/halong-bay-cruises/private-cruises"
                                  title="Halong Bay Private Cruises"
                                >
                                  Private Cruises
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/halong-bay-cruises/overnight-cruises"
                                  title="Halong Bay Overnight Cruises"
                                >
                                  Overnight Cruises
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/halong-bay-cruises/mid-range-cruises"
                                  title="Halong Bay Mid-range Cruises"
                                >
                                  Mid-range Cruises
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/halong-bay-cruises/honeymoon-cruises"
                                  title="Halong Bay Honeymoon Cruises"
                                >
                                  Honeymoon Cruises
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/halong-bay-cruises/cat-ba-island-cruises"
                                  title="Halong Bay Cat Ba Island Cruises"
                                >
                                  Cat Ba Island
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/halong-bay-cruises/family-cruises"
                                  title="Halong Bay Family Cruises"
                                >
                                  Family Cruises
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/halong-bay-cruises/junk-boat-cruises"
                                  title="Halong Bay Junk Boat Cruises"
                                >
                                  Junk Boat
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/halong-bay-cruises/small-boat-cruises"
                                  title="Halong Bay Small Boat Cruises"
                                >
                                  Small Boat
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div role="tabpanel" className="tab-pane active" id="mekong_mnu">
                          <div className="mega-item-menu">
                            <a
                              className="label"
                              title="Mekong River Cruises: Great offer rates 2025"
                              href="https://www.bestpricetravel.com/mekong-river-cruises"
                            >
                              ALL MEKONG RIVER CRUISES
                            </a>
                            <ul>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/mekong-river-cruises/luxury-cruises"
                                  title="Mekong River Luxury Cruises"
                                >
                                  Luxury Cruises
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/mekong-river-cruises/budget-cruises"
                                  title="Mekong River Budget Cruises"
                                >
                                  Budget Cruises
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/mekong-river-cruises/private-small-boat-cruises"
                                  title="Mekong River Private Small Boat Cruises"
                                >
                                  Private Small Boat
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/mekong-river-cruises/vietnam-cambodia-cruises"
                                  title="Mekong River Vietnam to Cambodia Cruises"
                                >
                                  Vietnam to Cambodia Cruises
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/mekong-river-cruises/cambodia-vietnam-cruises"
                                  title="Mekong River Cambodia to Vietnam Cruises"
                                >
                                  Cambodia to Vietnam Cruises
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/mekong-river-cruises/mekong-delta-cruises"
                                  title="Mekong River Mekong Delta Cruises"
                                >
                                  Mekong Delta Cruises
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/mekong-river-cruises/cambodia-cruises"
                                  title="Mekong River Cambodia River Cruises"
                                >
                                  Cambodia River Cruises
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/mekong-river-cruises/vietnam-cruises"
                                  title="Mekong River Vietnam River Cruises"
                                >
                                  Vietnam River Cruises
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/mekong-river-cruises/laos-cruises"
                                  title="Mekong River Laos River Cruises"
                                >
                                  Laos River Cruises
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/mekong-river-cruises/saigon-siem-reap-cruises"
                                  title="Mekong River Saigon to Siem Reap"
                                >
                                  Saigon to Siem Reap
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/mekong-river-cruises/saigon-phnom-penh-cruises"
                                  title="Mekong River Saigon to Phnom Penh"
                                >
                                  Saigon to Phnom Penh
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/mekong-river-cruises/phnom-penh-siem-reap-cruises"
                                  title="Mekong River Phnom Penh to Siem Reap"
                                >
                                  Phnom Penh to Siem Reap
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/mekong-river-cruises/phnom-penh-saigon-cruises"
                                  title="Mekong River Phnom Penh to Saigon"
                                >
                                  Phnom Penh to Saigon
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/mekong-river-cruises/siem-reap-phnom-penh-cruises"
                                  title="Mekong River Siem Reap to Phnom Penh"
                                >
                                  Siem Reap to Phnom Penh
                                </a>
                              </li>
                              <li>
                                <a
                                  href="https://www.bestpricetravel.com/mekong-river-cruises/siem-reap-saigon-cruises"
                                  title="Mekong River Siem Reap to Saigon"
                                >
                                  Siem Reap to Saigon
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="">
                  <button
                    className="mnu-main mnu-level-1 dropdown-toggle"
                    id="dropdownMenuAboutUs"
                    data-toggle="dropdown"
                    data-target="mg-about"
                  >
                    About us
                  </button>
                  <ul className="dropdown-menu mega-menu mg-dropdown mg-about" aria-labelledby="dropdownMenuAboutUs">
                    <li>
                      <a
                        className="mnu-level-2"
                        title="About us"
                        rel="nofollow noopener"
                        href="https://www.bestpricetravel.com/aboutus"
                        data-parent="mg-about"
                      >
                        About us
                      </a>
                    </li>
                    <li>
                      <a
                        className="mnu-level-2"
                        title="Contact Us"
                        rel="nofollow noopener"
                        href="https://www.bestpricetravel.com/aboutus/contact"
                        data-parent="mg-about"
                      >
                        Contact Us
                      </a>
                    </li>
                    <li>
                      <a
                        className="mnu-level-2"
                        title="Meet Our Team"
                        rel="nofollow noopener"
                        href="https://www.bestpricetravel.com/our-team"
                        data-parent="mg-about"
                      >
                        Meet Our Team
                      </a>
                    </li>
                    <li>
                      <a
                        className="mnu-level-2"
                        title="BestPrice on the News"
                        rel="nofollow noopener"
                        href="https://www.bestpricetravel.com/aboutus/on-the-news"
                        data-parent="mg-about"
                      >
                        BestPrice on the News
                      </a>
                    </li>
                  </ul>
                </li>
              </ul>
            </nav>
            <a
              href="https://www.tripadvisor.com/Attraction_Review-g293924-d4869921-Reviews-BestPrice_Travel-Hanoi.html"
              className="tripadvisor"
              rel="nofollow noopener"
              target="_blank"
            >
              <img
                width="69"
                height="41"
                loading="lazy"
                src="https://d13jio720g7qcs.cloudfront.net/assets/icon/tripadvisor-traveller-choice-2022.png"
                alt="Tripadvisor traveler choice"
              />
              <span>Traveler choice</span>
            </a>
            <div className="region-selector_hearder">
              <div className="dropdown" style= {{    marginLeft: "10px" }}>
                <span className="dropdown-toggle" type="button" data-toggle="dropdown" title="global">
                  <img
                    width="25"
                    height="25"
                    src="https://d13jio720g7qcs.cloudfront.net/assets/icon/country/global.png"
                    alt="global"
                  />
                </span>
                <ul
                  aria-label="regions"
                  type="text"
                  id="ck_regions"
                  className="select-field__input field__input dropdown-menu"
                >
                  <li className="title_region">Region</li>
                  <li data-value="en" className="ck_regions_en" onClick={() => region_switcher('.ck_regions_en')}>
                    <img
                      width="20"
                      height="14"
                      loading="lazy"
                      src="https://d13jio720g7qcs.cloudfront.net/assets/icon/country/global.png"
                      alt="Global"
                    />
                    Global
                  </li>
                  <li data-value="en-au" className="ck_regions_en-au" onClick={() => region_switcher('.ck_regions_en-au')}>
                    <img
                      width="20"
                      height="14"
                      loading="lazy"
                      src="https://d13jio720g7qcs.cloudfront.net/assets/icon/country/au.png"
                      alt="Australia"
                    />
                    Australia
                  </li>
                  <li data-value="en-sg" className="ck_regions_en-sg" onClick={() => region_switcher('.ck_regions_en-sg')}>
                    <img
                      width="20"
                      height="14"
                      loading="lazy"
                      src="https://d13jio720g7qcs.cloudfront.net/assets/icon/country/sg.png"
                      alt="Singapore"
                    />
                    Singapore
                  </li>
                  <li data-value="en-eu" className="ck_regions_en-eu" onClick={() => region_switcher('.ck_regions_en-eu')}>
                    <img
                      width="20"
                      height="14"
                      loading="lazy"
                      src="https://d13jio720g7qcs.cloudfront.net/assets/icon/country/eu.png"
                      alt="Europe"
                    />
                    Europe
                  </li>
                  <li data-value="en-uk" className="ck_regions_en-uk" onClick={() => region_switcher('.ck_regions_en-uk')}>
                    <img
                      width="20"
                      height="14"
                      loading="lazy"
                      src="https://d13jio720g7qcs.cloudfront.net/assets/icon/country/uk.png"
                      alt="United Kingdom"
                    />
                    United Kingdom
                  </li>
                  <li data-value="en-us" className="ck_regions_en-us" onClick={() => region_switcher('.ck_regions_en-us')}>
                    <img
                      width="20"
                      height="14"
                      loading="lazy"
                      src="https://d13jio720g7qcs.cloudfront.net/assets/icon/country/us.png"
                      alt="United States"
                    />
                    United States
                  </li>
                  <li data-value="en-ca" className="ck_regions_en-ca" onClick={() => region_switcher('.ck_regions_en-ca')}>
                    <img
                      width="20"
                      height="14"
                      loading="lazy"
                      src="https://d13jio720g7qcs.cloudfront.net/assets/icon/country/ca.png"
                      alt="Canada"
                    />
                    Canada
                  </li>
                  <li data-value="en-in" className="ck_regions_en-in" onClick={() => region_switcher('.ck_regions_en-in')}>
                    <img
                      width="20"
                      height="14"
                      loading="lazy"
                      src="https://d13jio720g7qcs.cloudfront.net/assets/icon/country/in.png"
                      alt="Indian"
                    />
                    Indian
                  </li>
                  <li data-value="en-es" className="ck_regions_en-es" onClick={() => region_switcher('.ck_regions_en-es')}>
                    <img
                      width="20"
                      height="14"
                      loading="lazy"
                      src="https://d13jio720g7qcs.cloudfront.net/assets/icon/country/es.png"
                      alt="Spain"
                    />
                    Spain
                  </li>
                </ul>
              </div>
            </div>
            <div onClick={() => go_url('https://www.bestpricetravel.com/myfavourites')} className="btn-favourite">
              <i className="ico-heart fav_0"></i>
              <div className="fav_1">
                <i className="ico-heart"></i>
                <span className="num-favourite"></span>
              </div>
            </div>
            <div className="box-search-header search-header-dt search-header-mobile">
              <form
                id="frm_search_text"
                className="pull-left"
                name="frm_search_text"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (validate_search_text()) {
                    document.getElementById('frm_search_text').submit();
                  }
                }}
                action="https://www.bestpricetravel.com/search"
              >
                <div className="search-group">
                  <input
                    type="text"
                    className="form-control input-default"
                    name="q"
                    id="search_text"
                    defaultValue=""
                    autoComplete="off"
                    placeholder="Your searching here..."
                  />
                  <span
                    className="ico-search"
                    onClick={() => {
                      if (validate_search_text()) {
                        document.getElementById('frm_search_text').submit();
                      }
                    }}
                  ></span>
                </div>
              </form>
            </div>
            <button className="btn-search-header btn-search-header-ipad" title="search">
              <i className="ico-search"></i>
            </button>
          </div>
          <div className="bpt-bar">
            <a
              href="https://www.tripadvisor.com/Attraction_Review-g293924-d4869921-Reviews-BestPrice_Travel-Hanoi.html"
              rel="nofollow noopener"
              target="_blank"
              title="LINK_TRIP_EN"
            >
              <i className="ico-trip"></i>
            </a>
            <button className="btn-search-header" title="search">
              <i className="ico-search"></i>
            </button>
            <span className="btn-side-menu">
              <i className="ico-menu-new"></i>
            </span>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;