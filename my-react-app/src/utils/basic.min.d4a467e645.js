function on_orientation_change() {
  window.addEventListener("orientationchange", (e) => {
    $(":root").removeClass("state-sidebar"),
      0 < $(".home-search-form").length &&
        ($(".home-search-form .nav-tabs li").removeClass("active"),
        $(".home-search-form .nav-tabs li.tab_item_1").addClass("active"),
        $(".home-search-form .tab-content .search-form-type-2").removeClass(
          "active"
        ),
        $(".home-search-form .tab-content #search_tour_form").addClass(
          "active"
        ),
        $(".core-value--padding-top").css("margin-top", ""));
  });
}
function init_filter_block() {
  var e;
  (is_ipad_screen() || is_mobile_screen()) &&
    0 < $(".space-fixed").length &&
    ((e = 0) < $(".list_search").length &&
      (e =
        $(".list_search").parent().offset().top +
        $(".list_search").parent().height() -
        $(window).height()),
    50 <= $(window).scrollTop() &&
      ($(".space-fixed").addClass("filter-block-fixed"),
      $(".space-fixed").css("height", "auto")),
    $(window).scroll(function () {
      50 <= $(window).scrollTop() && $(window).scrollTop() <= e
        ? ($(".space-fixed").addClass("filter-block-fixed"),
          $(".space-fixed").css("height", "auto"))
        : $(".space-fixed").removeClass("filter-block-fixed");
    }));
}
function show_review_mobile(e, t) {
  is_mobile_screen() &&
    $(e).click(function (e) {
      e.stopPropagation(), $(t).toggle(), $(this).toggleClass("show");
    });
}
function init_page_table_of_contents() {
  0 < $(".col-menu-page").length &&
    $(".col-menu-page a").each(function () {
      var e = $(this).attr("href");
      "" != e &&
        "#" == e.substring(0, 1) &&
        ((e = window.location.href + $(this).attr("href")),
        $(this).attr("href", e));
    });
}
function go_position_content_id(e, t, a) {
  var i;
  0 < $(e).length &&
    ((i = is_mobile_screen()),
    $("#tab-details").length,
    parseInt($(".header_main").height()),
    null == t && (t = "fast"),
    null == a && (a = 0),
    window.MSStream || /iPad|iPhone|iPod/.test(navigator.userAgent),
    setTimeout(function () {
      $("html, body").animate({ scrollTop: $(e).offset().top }, t);
    }, 500));
}
function init_destination_table_of_content() {
  0 < $(".table-content").length &&
    ($(".table-content li a").click(function () {
      $(".table-content li a").removeClass("active"),
        $(".height-content .bp-lazy-load").each(function () {
          var e = $(this).attr("data-src");
          $(this).attr("src", e);
        }),
        $(this).addClass("active"),
        is_mobile_screen() &&
          ($(".table-content__title").toggleClass("active"),
          $(".table-content-list").slideToggle(),
          $("html").toggleClass("html-overflow-hidden")),
        !0 === $(".data-content-page").hasClass("text-end") &&
          ($(".data-content-page").toggleClass("text-end"),
          $(".data-content-page").toggleClass("content-read"),
          $(".content-page-button span").hide());
      var e = 0;
      is_mobile_screen() && (e -= 50),
        go_position_content_id_1("#" + $(this).attr("data-content-id"), 0, e);
    }),
    !is_tablet_screen()) &&
    0 < $(".col-menu-page").length &&
    $(window).scroll(function () {
      var e = $(".col-content-page").height();
      $(".col-menu-page").css("height", e + "px");
    });
}
function go_position_content_id_1(e, t, a) {
  var i;
  0 < $(e).length &&
    ((i = is_mobile_screen()),
    $("#tab-details").length,
    parseInt($(".header_main").height()),
    null == t && (t = "fast"),
    null == a && (a = 0),
    window.MSStream || /iPad|iPhone|iPod/.test(navigator.userAgent),
    setTimeout(function () {
      $("html, body").animate(
        { scrollTop: i ? $(e).offset().top - 55 : $(e).offset().top },
        t
      );
    }, 500));
}
function photo_slider_tour(e = ".photo-slider-tour", t = !0) {
  0 < $(e).length &&
    ($(e).owlCarousel({
      stagePadding: 0,
      loop: !1,
      margin: 0,
      nav: !!t,
      lazyLoad: !0,
      video: !0,
      navText: t
        ? ['<i class="ico-left"></i>', '<i class="ico-right"></i>']
        : "",
      dots: !t,
      responsive: { 0: { items: 1 }, 600: { items: 1 }, 1e3: { items: 1 } },
    }),
    $(".owl-carousel .owl-nav button.owl-prev").attr({
      title: "prev",
      role: "button",
    }),
    $(".owl-carousel .owl-nav button.owl-next").attr({
      title: "next",
      role: "button",
    }));
}
function init_adv_slide(e) {
  0 < $(".slider-ads-3").length &&
    ($(".slider-ads-3").owlCarousel({
      lazyLoad: !0,
      video: !1,
      nav: !0,
      navText: ['<i class="ico-left"></i>', '<i class="ico-right"></i>'],
      responsiveClass: !0,
      responsive: {
        0: { items: 1, nav: !0 },
        768: { items: 1, nav: !0 },
        1e3: { items: 1, nav: !0 },
      },
      stagePadding: 0,
      loop: !0,
      margin: 0,
    }),
    $(".owl-carousel .owl-nav button.owl-prev").attr({
      title: "prev",
      role: "button",
    }),
    $(".owl-carousel .owl-nav button.owl-next").attr({
      title: "next",
      role: "button",
    }));
}
function init_search_text() {
  $(".btn-search-header").click(function () {
    (is_mobile_screen() || is_ipad_screen()) &&
      ($(document.createElement("div"))
        .addClass("modal-backdrop fade in")
        .css("z-index", 900)
        .attr("id", "box_search_header_backdrop")
        .appendTo("body"),
      $("#box_search_header_backdrop").click(function () {
        hide_search_header();
      })),
      $(".box-search-header").show(),
      $(this).addClass("active"),
      $(".header-top-menu").addClass("open-search"),
      $("#search_text").focus();
  }),
    $(".btn-search-header-m").click(function () {
      0 < $(".box-search-header").length &&
        ($(".ui_overlay").html($(".box-search-header").html()),
        $(".box-search-header").remove()),
        $(".ui_overlay").show(),
        $(".ui_overlay #search_text").focus(),
        $(".ui_overlay .btn-close").click(function () {
          $(".ui_overlay").hide();
        });
    }),
    $(".box-search-header .btn-close").click(function () {
      hide_search_header();
    }),
    $(".box-search-header .ico-search").click(function () {
      $("#frm_search_text").submit();
    });
}
function is_ipad_screen() {
  return !!window.matchMedia(
    "only screen and (min-device-width: 480px) and (max-device-width: 1180px)"
  ).matches;
}
function hide_search_header() {
  0 < $("#box_search_header_backdrop").length &&
    $("#box_search_header_backdrop").remove(),
    $(".box-search-header").hide(),
    $(".btn-search-header").removeClass("active"),
    $(".header-top-menu").removeClass("open-search");
}
function validate_search_text(e) {
  return (
    null == e && (e = "search_text"),
    0 != $("#" + e).val().length ||
      (alert(i18n.error_search_text), $("#" + e).focus(), !1)
  );
}
function _load_header() {
  $.ajax({
    url: "/get-header-data",
    type: "GET",
    cache: !1,
    dataType: "json",
    success: function (a) {
      void 0 !== a.favourite_numb &&
        "" != a.favourite_numb &&
        ($(".fav_0").hide(),
        $(".fav_1").show(),
        $(".num-favourite").html(a.favourite_numb)),
        void 0 !== a.favourite &&
          "" != a.favourite &&
          $(".btn-favourite").each(function () {
            var e = $(this).attr("data-id");
            if (e)
              for (var t = 0; t < a.favourite.length; t++)
                e == a.favourite[t] &&
                  ($("#fv_" + e).attr("data-fav", 1),
                  0 < $("#fv_img_" + e).length || 0 < $("#fv_" + e).length) &&
                  ($("#fv_img_" + e).removeClass("ico-heart"),
                  $("#fv_img_" + e).addClass("ico-heart-o"),
                  $("#fv_" + e + " span").removeClass("ico-heart"),
                  $("#fv_" + e + " span").addClass("ico-heart-o"));
          }),
        0 < $("#bp_xs_id").length &&
          void 0 !== a.mbv &&
          "" != a.mbv &&
          ($("#bp_xs_id").val(a.mbv), 0 < $("input[name='bp_xs_id']").length) &&
          $("input[name='bp_xs_id']").val(a.mbv),
        0 < $("#ga_start_date").length &&
          void 0 !== a.ga_start_date &&
          "" != a.ga_start_date &&
          $("#ga_start_date").val(a.ga_start_date),
        0 < $("#bp_date").length &&
          void 0 !== a.ga_start_date &&
          "" != a.ga_start_date &&
          $("#bp_date").val(a.ga_start_date);
      var e = $(".check_rate_form").find(".bpv-date-input");
      1 == $(e).length &&
        void 0 !== a.departure_date &&
        "" != a.departure_date &&
        $(e).val(a.departure_date),
        0 < $("#deals_end_time").length &&
          get_countdown_timer(a.current_time, "expire_timer"),
        0 < $("#deal-campain-expire-timer").length &&
          get_countdown_timer(a.current_time, "deal-campain-expire-timer"),
        "undefined" != typeof init_region_switcher &&
          "function" == typeof init_region_switcher &&
          init_region_switcher(a);
    },
  });
}
function get_advertises() {
  $(".div-ad-area").each(function () {
    var e = $(this).attr("data-ad-page"),
      t = $(this).attr("data-ad-area"),
      a = $(this).attr("data-des-id"),
      i = $(this).attr("data-ts-id"),
      n = $(this).attr("data-pn-id");
    $.ajax({
      url: "get-slide.html",
      type: "GET",
      data: {
        page: e,
        area: t,
        destination_id: a,
        travel_style_id: i,
        partner_id: n,
      },
      success: function (e) {
        "" != e
          ? ($(".div-ad-area").html(e), $(".div-ad-area").show())
          : $(".div-ad-area").hide();
      },
    });
  });
}
function closeDestination(e) {
  $(".search-form__content__form__destination__input").removeClass("fixed"),
    $(".search-form__content__form__destination__input .fixed-close").addClass(
      "d-none"
    );
}
function init_header_ui() {
  $(".header-top-menu img").unveil(200),
    $(".btn-side-menu").click(function () {
      $(":root").toggleClass("state-sidebar"),
        $(".header-top-menu").removeClass("open-search"),
        $(".box-search-header").css("display", "block"),
        $(".mega_menu_content").css("display", "none");
    }),
    $(".bs-sidebar-overlay").click(function () {
      $(":root").toggleClass("state-sidebar");
    }),
    $(".bs-sidebar").on("swipeleft", function (e) {
      $(":root").toggleClass("state-sidebar");
    }),
    $("#tour_destination").click(function () {
      is_mobile_screen() &&
        ($(".search-form__content__form__destination__input").addClass("fixed"),
        $(
          ".search-form__content__form__destination__input .fixed-close"
        ).removeClass("d-none"));
    }),
    $(document).on("click", ".mega-menu", function (e) {
      e.stopPropagation();
    }),
    0 < $("#btn-search-mobile").length && $("#btn-search-mobile").bpvToggle(),
    $("#destinations_link").click(function () {
      $("#list_destinations").is(":visible")
        ? $("#list_destinations").hide()
        : $("#list_destinations").show();
    }),
    $(document).on("click", function (e) {
      var t = $(".list-destinations").is(":visible"),
        a =
          (is_mobile_screen() && (t = $("#m_list_destinations").is(":visible")),
          $(e.target).attr("id")),
        i = $(e.target).hasClass("tab-content"),
        n = $(e.target).hasClass("a-item"),
        e = $(e.target).hasClass("bpt-des-links");
      !t ||
        "destinations_link" == a ||
        i ||
        n ||
        e ||
        $(".list-destinations").hide();
    }),
    $("#btnDestinations").click(function () {
      $("#m_list_destinations").is(":visible")
        ? $("#m_list_destinations").hide()
        : $("#m_list_destinations").show();
    }),
    $(".icon-search-form, .label-search-form").click(function (e) {
      e.stopPropagation();
      var e = $(this).attr("data-input"),
        t = $(this).attr("data-class");
      "" != e && null != e
        ? $(e).focus()
        : "" != t && null != t && $(t).click();
    });
}
function init_mobile_menu() {
  $(".mnu-main").click(function (e) {
    e.stopPropagation();
    var e = $(this).attr("id"),
      t = $(this).attr("data-target");
    "" != t &&
      null != t &&
      !1 !== e.indexOf("dropdown") &&
      ($(".mnu-level-1").hide(),
      $("." + t + " .mnu-level-2").show(),
      $("." + t).show());
  }),
    $(".mnu-level-2").click(function (e) {
      e.stopPropagation();
      var e = $(this).attr("href"),
        t = $(this).attr("data-parent");
      if ("mg-about" !== t && null != e && "" != e && -1 !== e.indexOf("#"))
        return (
          $(".mnu-level-2").hide(),
          $(".mega-menu .tab-content").hide(),
          $("." + t + " .tab-content").show(),
          $(e).show(),
          !1
        );
    }),
    $(".mnu-back").click(function () {
      var e = $(this).attr("data-level"),
        t = $(this).attr("data-parent");
      2 == e &&
        ($(".mnu-level-2").hide(),
        $(".mnu-level-1").show(),
        $(".mega-menu .tab-content").hide()),
        3 == e &&
          ($("#headerTop").animate({ scrollTop: 0 }, "fast"),
          $(".mega-menu .tab-content .tab-pane").hide(),
          $("." + t + " .mnu-level-2").show());
    });
}
function init_footer_ui() {
  $("#btn_more_address").bpvToggle(),
    init_icon_up_down(),
    $(".tailor_container img").unveil(200),
    $(".bpt-footer-contact img").unveil(200),
    $(".lazy-images").unveil(200);
}
function init_search_form_ui() {
  var e,
    t,
    a = window.matchMedia("(max-width: 767px)").matches;
  0 < $("#frm_tour_search").length &&
    (new Loader().require(
      [
        "https://d13jio720g7qcs.cloudfront.net/assets/libs/jquery-ui-1.11.2.datepicker/jquery-datepicker-ui.min.css",
        "https://d13jio720g7qcs.cloudfront.net/assets/libs/typeahead-0.10.5/typeahead.handlebars.min.js",
      ],
      function () {
        a ||
          (0 < $("#tour_destination_group").length &&
            set_search_des_auto("tour"),
          0 < $("#cruise_destination_group").length &&
            set_search_des_auto("cruise"));
      }
    ),
    set_help(".glyphicon-info-sign"),
    set_help(".glyphicon-question-sign"),
    $("#frm_tour_search").parent().hasClass("hide") ||
      get_current_tour_search(),
    0 < $("#tour_destination").length &&
      "" != $("#tour_destination").attr("data-id") &&
      (((e = []).id = $("#tour_destination").attr("data-id")),
      (e.destination_type = $("#tour_destination").attr("data-type")),
      get_search_data(e, !0)),
    add_clear_search((t = a ? "#mb_tour_destination" : "#tour_destination")),
    $(t).blur(function () {
      "" != $.trim($(t).val()) && add_clear_search(t);
    })),
    0 < $("#cruise_destination_group").length &&
      mobile_modal_destination("cruise"),
    0 < $("#tour_destination_group").length && mobile_modal_destination("tour"),
    0 < $("#frm_flight_search").length && init_flight_search_form(),
    init_datepicker_ui(),
    0 < $(".duration-form").length && set_popover(".duration-form"),
    0 < $(".tour_price-form").length && set_popover(".tour_price-form"),
    0 < $(".travel_styles-form").length && set_popover(".travel_styles-form");
}
function mobile_modal_destination(e) {
  var t = window.matchMedia("(max-width: 767px)").matches;
  0 < $("#" + e + "_destination").length &&
    t &&
    ($("#" + e + "_destination").focus(function () {
      $(this).trigger("blur");
    }),
    $("#" + e + "_destination_group").on("click", function () {
      $("#bgr_tour_destination").show().addClass("in"),
        $("#mb_" + e + "_destination").trigger("focus");
    }),
    $(".close, .modal-backdrop-bgr").click(function () {
      $("#bgr_tour_destination").hide().removeClass("in");
    }),
    new Loader().require(
      [
        "https://d13jio720g7qcs.cloudfront.net/assets/libs/jquery-ui-1.11.2.datepicker/jquery-datepicker-ui.min.css",
        "https://d13jio720g7qcs.cloudfront.net/assets/libs/typeahead-0.10.5/typeahead.handlebars.min.js",
      ],
      function () {
        0 < $("#" + e + "_destination_group").length &&
          set_search_des_auto(e, !0);
      }
    ),
    $(".search-choice-close").click(function () {
      $("#mb_" + e + "_destination").val(""),
        $("#mb_" + e + "_destination").trigger("focus"),
        $("#mb_" + e + "_destination").typeahead("val", ""),
        "" == $("#mb_" + e + "_destination").val() &&
          ($("#tour_destination").val(""), $("#cruise_destination").val(""));
    }));
}
function checkSearchDestination() {
  0 < $("#cruise_destination_url").length &&
    0 < $("#cruise_destination_url").val().length &&
    (event.preventDefault(),
    (window.location.href = $("#cruise_destination_url").val()));
}
function init_flight_search_form() {
  $("#flight_to").on("focus", function (e) {
    is_mobile_screen() && $(this).trigger("blur");
  }),
    $("#flight_from").on("focus", function (e) {
      is_mobile_screen() && $(this).trigger("blur");
    }),
    init_flight_airports(),
    show_return_date(),
    $(
      ".icon-change-des-horizontal, .icon-change-des-vertical, .search-form__content__des__change"
    ).click(function (e) {
      e.preventDefault();
      var e = $("#flight_from").val(),
        t = $("#flight_to").val();
      $("#flight_from").val(t), $("#flight_to").val(e);
    }),
    init_flight_passenger(),
    change_flight_depart_return_date("departure", "returning"),
    init_flight_search_destination(),
    click_out_form();
  var e = $("#flight_from").attr("value");
  e && update_flight_destination(e, "flight_from"),
    0 < $(".flight_from_auto").length &&
      new Loader().require(
        [
          "https://d13jio720g7qcs.cloudfront.net/assets/libs/typeahead-0.10.5/typeahead.bundle.min.js",
          "https://d13jio720g7qcs.cloudfront.net/assets/libs/typeahead-0.10.5/handlebars.min.010820151722.js",
        ],
        function () {
          set_up_flight_des_autocomplete();
        }
      );
}
function init_flight_passenger() {
  $(".flight-passenger").each(function () {
    set_popover(".flight-passenger-" + $(this).attr("data-key"), "manual", !1);
  });
  var t = [
    $(".cr_adults").val(),
    $(".cr_children").val(),
    $(".cr_infants").val(),
  ];
  $(".ADT").val($(".cr_adults").val()),
    $(".CHD").val($(".cr_children").val()),
    $(".INF").val($(".cr_infants").val()),
    $(document).on("change", ".popover .cr_adults", function () {
      var e = $(".popover .cr_adults").val();
      $(".ADT").val(e), (t[0] = e), load_flight_passenger(t);
    }),
    $(document).on("change", ".modal .cr_adults", function () {
      var e = $(this).val();
      $(".ADT").val(e), (t[0] = e), load_flight_passenger(t);
    }),
    $(document).on("change", ".popover .cr_children", function () {
      var e = $(".popover .cr_children").val();
      $(".CHD").val(e), (t[1] = e), load_flight_passenger(t);
    }),
    $(document).on("change", ".modal .cr_children", function () {
      var e = $(this).val();
      $(".CHD").val(e), (t[1] = e), load_flight_passenger(t);
    }),
    $(document).on("change", ".popover .cr_infants", function () {
      var e = $(".popover .cr_infants").val();
      $(".INF").val(e), (t[2] = e), load_flight_passenger(t);
    }),
    $(document).on("change", ".modal .cr_infants", function () {
      var e = $(this).val();
      $(".INF").val(e), (t[2] = e), load_flight_passenger(t);
    }),
    $("[data-toggle=popover]").on("inserted.bs.popover", function () {
      $(".cr_adults").val(t[0]),
        $(".cr_children").val(t[1]),
        $(".cr_infants").val(t[2]);
    }),
    $(".flight-passenger").each(function () {
      is_mobile_screen()
        ? $(this).attr("data-toggle", "modal")
        : $(this).attr("data-toggle", "popover");
    }),
    $(".popover-content-passenger").each(function () {
      var e = $(this).attr("id");
      $("#" + e).on("shown.bs.modal", function () {
        $(".modal .cr_adults").val(t[0]),
          $(".modal .cr_children").val(t[1]),
          $(".modal .cr_infants").val(t[2]);
      });
    }),
    $(".modal").on("show.bs.modal", function () {
      $(".modal .cr_adults").val(t[0]),
        $(".modal .cr_children").val(t[1]),
        $(".modal .cr_infants").val(t[2]);
    }),
    $(".icon-passenger-form-v2").click(function () {
      $(this).parent().find(".flight-passenger").click();
    }),
    $(".icon-arrow-down-flight-pass-v2").click(function () {
      $(this).parent().find(".flight-passenger").click();
    }),
    $("body").on("click", function (e) {
      $(".col-passenger .passengers").each(function () {
        $(this).is(e.target) ||
          0 !== $(this).has(e.target).length ||
          0 !== $(".popover").has(e.target).length ||
          $(this).popover("hide");
      });
    }),
    0 < $(".popover-content-passenger").length && load_flight_passenger(t);
}
function load_flight_passenger(e) {
  var t =
    1 < e[0] ? e[0] + " " + i18n.label_adults : e[0] + " " + i18n.label_adult;
  "" != e[1] &&
    0 < e[1] &&
    "undefined" != e[1] &&
    (t +=
      1 < e[1]
        ? ", " + e[1] + " " + i18n.label_children
        : ",  " + e[1] + " " + i18n.label_child),
    "" != e[2] &&
      0 < e[2] &&
      "undefined" != e[2] &&
      (t +=
        1 < e[2]
          ? ", " + e[2] + " " + i18n.label_infants
          : ",  " + e[2] + " " + i18n.label_infant),
    $(".flight-passenger").val(t);
}
function set_up_flight_des_autocomplete() {
  is_mobile_screen();
  var e = new Bloodhound({
      datumTokenizer: function (e) {
        return Bloodhound.tokenizers.whitespace(e.name);
      },
      queryTokenizer: Bloodhound.tokenizers.whitespace,
      remote: {
        url: "/suggest-flight-destinations.html?name=%QUERY",
        replace: function (e, t) {
          return (val =
            null != (val = $(".flight_from_code").val()) && "" != val
              ? val
              : $(".flight_to_code").val())
            ? e.replace("%QUERY", t) + "&code=" + encodeURIComponent(val)
            : e.replace("%QUERY", t);
        },
      },
    }),
    a = (e.initialize(), ".flight_to_autocomplete"),
    e =
      ($(a)
        .typeahead(
          { minLength: 3, highlight: !0, hint: !1 },
          {
            displayKey: "name",
            source: e.ttAdapter(),
            templates: {
              header: '<span class="lb-header">Flying To</span>',
              empty: [
                '<div class="error" style="padding: 10px;">',
                "Airport Not Found!",
                "</div>",
              ].join("\n"),
              suggestion: Handlebars.compile(
                "<p onclick=\"update_flight_destination('{{airport_name}} ({{airport_code}})','flight_to')\"><strong>{{airport_code}}</strong> - {{airport_name}} - {{city}}</p>"
              ),
            },
          }
        )
        .on("typeahead:selected", function (e, t) {
          $(".flight_to_autocomplete").val(
            t.city + " (" + t.airport_code + ")"
          ),
            $(".flight_to_code").val(t.airport_code),
            $(a).data("selected_value", $(a).val()),
            $(a).popover("hide");
        }),
      new Bloodhound({
        datumTokenizer: function (e) {
          return Bloodhound.tokenizers.whitespace(e.name);
        },
        queryTokenizer: Bloodhound.tokenizers.whitespace,
        remote: {
          url: "/suggest-flight-destinations.html?name=%QUERY",
          replace: function (e, t) {
            return (val = $("#flight_to_code").val())
              ? e.replace("%QUERY", t) + "&code=" + encodeURIComponent(val)
              : e.replace("%QUERY", t);
          },
        },
      })),
    a = (e.initialize(), ".flight_from_autocomplete");
  $(a)
    .typeahead(
      { minLength: 3, highlight: !0, hint: !1 },
      {
        displayKey: "name",
        source: e.ttAdapter(),
        templates: {
          header: '<span class="lb-header">Flying From</span>',
          empty: [
            '<div class="error" style="padding: 10px;">',
            "Airport Not Found!",
            "</div>",
          ].join("\n"),
          suggestion: Handlebars.compile(
            "<p onclick=\"update_flight_destination('{{airport_name}} ({{airport_code}})','flight_from')\"><strong>{{airport_code}}</strong> - {{airport_name}} - {{city}}</p>"
          ),
        },
      }
    )
    .on("typeahead:selected", function (e, t) {
      $(".flight_from_autocomplete").val(t.city + " (" + t.airport_code + ")"),
        $(".flight_from_code").val(t.airport_code),
        $(a).data("selected_value", $(a).val()),
        $(a).popover("hide");
    });
}
function update_flight_popover() {
  $(".flight-pass #adt").val($(".popover-content #flight_adults").val()),
    $(".flight-pass #chd").val($(".popover-content #flight_children").val()),
    $(".flight-pass #inf").val($(".popover-content #flight_infants").val()),
    init_popover_flight_passenger();
}
function init_flight_airports() {
  $(".li-tab-des").click(function () {
    $(".flight-form-des .bpv-sort-arow").hide(),
      $(this).find("span").show(),
      "flight_from" == $(this).attr("data-id")
        ? hide_tab_destinations("flight_to")
        : hide_tab_destinations("flight_from");
  }),
    is_mobile_screen() &&
      ($(".list-flight-des .ul-flight-des").removeClass("fade active"),
      $(".list-flight-des .ul-flight-des").addClass("collapse")),
    $(".select-des").click(function () {
      0 == $(this).find(".flight-form-des").is(":visible")
        ? $(":root").removeClass("state-sidebar-flight")
        : $(":root").addClass("state-sidebar-flight");
    }),
    $(".des-input").click(function () {
      0 == $(".flight_from_destination").is(":visible") &&
      0 == $(".flight_to_destination").is(":visible")
        ? $(":root").removeClass("state-sidebar-flight")
        : ($(":root").addClass("state-sidebar-flight"),
          ($(".flight_from_autocomplete").is(":visible")
            ? $(".flight_from_autocomplete")
            : $(".flight_to_autocomplete")
          ).focus());
    });
}
function init_popover_flight_passenger() {
  var e = "",
    t = $(".flight-pass #adt").val(),
    a =
      ("" != t &&
        0 < t &&
        "undefined" != t &&
        (e += 1 < t ? t + " " + i18n.label_adults : t + " " + i18n.label_adult),
      $(".flight-pass #chd").val()),
    i =
      ("" != a &&
        0 < a &&
        "undefined" != a &&
        (e +=
          1 < a
            ? ", " + a + " " + i18n.label_children
            : ",  " + a + " " + i18n.label_child),
      $(".flight-pass #inf").val());
  "" != i &&
    0 < i &&
    "undefined" != i &&
    (e +=
      1 < i
        ? ", " + i + " " + i18n.label_infants
        : ",  " + i + " " + i18n.label_infant),
    "" !=
      (e =
        0 < t && 0 < a && 0 < i
          ? parseInt(t) + parseInt(a) + parseInt(i) + " " + i18n.passengers
          : e) && $(".flight-passenger").text(e);
}
function init_datepicker_ui() {
  0 < $(".bpdatepicker").length &&
    ($(".bpdatepicker").each(function () {
      var a = $(this).attr("data-available-dates"),
        i = "#" + $(this).attr("data-day-id"),
        n = "#" + $(this).attr("data-date-id"),
        o = "#" + $(this).attr("data-month-id"),
        e = $(this).attr("data-selected-date"),
        t = $(this).attr("data-loading-asyn"),
        r = $(this).attr("data-lang-code");
      null != a && "" != a && (a = JSON.parse(a)),
        $(o).change(function () {
          change_datepicker_month(i, o, n, a);
        }),
        "" == e && "" != $(n).val() && (e = $(n).val()),
        init_datepicker(i, o, n, a, e),
        1 == t
          ? new Loader().require(
              [
                "https://d13jio720g7qcs.cloudfront.net/assets/libs/jquery-ui-1.11.2.datepicker/jquery-ui.event.move." +
                  r +
                  ".min.04041124.js",
              ],
              function () {
                var e;
                setup_datepicker(
                  n,
                  a,
                  function (e, t) {
                    set_current_selected_date(i, o, n, a, e),
                      select_form_check_rate();
                  },
                  r
                ),
                  "#returning_date_flight" == n &&
                    ((e = $("#departure_date_flight").val()),
                    jQuery().datepicker) &&
                    $("#returning_date_flight").datepicker(
                      "option",
                      "minDate",
                      e
                    );
              }
            )
          : (setup_datepicker(
              n,
              a,
              function (e, t) {
                set_current_selected_date(i, o, n, a, e),
                  "#returning_date_flight" == n &&
                    ((e = $("#departure_date_flight").val()),
                    $("#returning_date_flight").datepicker(
                      "option",
                      "minDate",
                      e
                    ));
              },
              r
            ),
            "#returning_date_flight" == n &&
              ((e = $("#departure_date_flight").val()),
              $("#returning_date_flight").datepicker("option", "minDate", e)));
    }),
    $(".ico-calendar").click(function () {
      $(this).parent().find(".bpv-date-input").focus();
    }),
    $(".btn_calendar").click(function () {
      var e = $(this).attr("data-id");
      e && $("#" + e).focus();
    })),
    init_date_range_picker();
}
function select_form_check_rate() {
  is_mobile_screen() ||
    ($("#travellerContent").show(), $("#tourPersons").show());
}
function init_date_range_picker(i) {
  0 < $(".bp-date-range-picker").length &&
    ((null != i && "" != i) || (i = !1),
    $(".bp-date-range-picker").each(function () {
      var e = "#" + $(this).attr("data-date-id"),
        t = $(this).attr("data-available-dates"),
        a = $(this).attr("data-singleDate");
      $(this).attr("data-selected-date");
      setup_date_range_picker(
        e,
        (t = null != t && "" != t ? JSON.parse(t) : t),
        a,
        i
      );
    }));
}
function init_travel_guide() {
  is_mobile_screen() &&
    $("#btn_more_articles").bpvToggle(function () {
      var e = $(this).attr("data-target");
      $(e).is(":visible")
        ? $(this).html(
            i18n.show_less +
              ' <span class="glyphicon glyphicon-menu-up margin-left-10"></span>'
          )
        : $(this).html(
            i18n.show_more +
              ' <span class="glyphicon glyphicon-menu-down margin-left-10"></span>'
          );
    }),
    $(".travel-guide img").unveil(200, function () {
      $(this).load(function () {
        this.style.opacity = 1;
      });
    });
}
function collapse_tab() {
  $(".bpv-collapse").each(function () {
    var e;
    $(this).is(":visible") &&
      ((e = $(this).attr("data-target")),
      $(e).hasClass("tab-pane") &&
        $(e).removeClass("tab-pane").addClass("collapse"),
      $(e).hasClass("active")) &&
      $(e).removeClass("active").addClass("in");
  });
}
function init_icon_up_down() {
  $("#btn_more_address").click(function () {
    $("#btn_more_address .icon").toggleClass("icon-menu-up");
  }),
    $("#btn-core-value").click(function () {
      $("#btn-core-value .icon").toggleClass("icon-menu-up");
    });
}
function init_photo_slider_new() {
  $(".tab-gallery-menu .tab-gallery-item").click(function () {
    var e = $(this).attr("id");
    $(".tab-gallery-item").removeClass("active-show"),
      $(".tab-gallery-item#" + e).addClass("active-show"),
      $(".img-tab").removeClass("show-gallery-item"),
      $("." + e).toggleClass("show-gallery-item");
  }),
    slider_fotorama(".count-img, .tour-slider .item img", ".img-tab #fotorama");
}
function slider_fotorama(e, t) {
  $(e).click(function () {
    is_mobile_screen() ||
      new Loader().require([
        "https://www.bestprice.vn/assets/libs/fotorama-4.6.4/fotorama.css",
        "https://www.bestprice.vn/assets/libs/fotorama-4.6.4/fotorama.min.231220221452.js",
      ]);
  });
}
function init_photo_slider() {
  $(".photo-slider").each(function () {
    var e = "#" + $(this).attr("data-id"),
      t = $(e + " .photo-slider");
    $(e + " .photo-slider").owlCarousel({
      lazyLoad: !0,
      video: !0,
      onInitialized: function () {
        reset_video_size(e);
      },
      onResized: function () {
        reset_video_size(e);
      },
      navText: [
        '<i class="glyphicon glyphicon-menu-left"></i>',
        '<i class="glyphicon glyphicon glyphicon-menu-right"></i>',
      ],
      responsiveClass: !0,
      responsive: { 0: { items: 1, nav: !0 }, 768: { items: 1, nav: !0 } },
      loop: !0,
    }),
      $(e + " .btnNext").click(function () {
        t.trigger("next.owl.carousel", [300]);
      }),
      $(e + " .btnPrev").click(function () {
        t.trigger("prev.owl.carousel", [300]);
      });
  });
}
function go_url(e) {
  void 0 !== e && (window.location.href = e);
}
function open_url(e) {
  void 0 !== e && window.open(e, "_blank").focus();
}
function go_top(e) {
  null == e && (e = "fast"), $("html, body").animate({ scrollTop: 0 }, e);
}
function go_bottom(e) {
  null == e && (e = "slow"),
    $("html, body").animate(
      { scrollTop: $(document).height() - $(window).height() },
      e
    );
}
function go_position(e, t) {
  null == t && (t = "fast");
  var a = is_mobile_screen(),
    i = 0;
  0 < $("#tab-details").length && !a && (i = 50),
    0 < $(".check_rate_overview").length && a && (i = 50),
    $("html, body").animate(
      { scrollTop: 0 < $(e).length ? $(e).offset().top - i - 5 : 0 },
      t
    );
}
function equal_height(e, t) {
  null == t && (t = 0);
  var a = $.trim(e).split(",");
  for (i = 0; i < a.length; i++) {
    var n = $.trim(a[i]);
    if ($(n).length) {
      var o = $.trim(n).split(" "),
        r = [];
      if (
        (1 < o.length &&
          1 < $(o[0]).length &&
          $(o[0]).each(function (e) {
            var t = $(this).attr("id");
            null != t && r.push("#" + t + " " + o[1]);
          }),
        0 < r.length)
      )
        for (i = 0; i < r.length; i++) set_item_height(r[i], t);
      else set_item_height(n, t);
    }
  }
}
function set_item_height(e, t) {
  var a = 0;
  $(e).each(function (e) {
    var t = $(this).outerHeight(!0);
    $(this).css("min-height"), (a = a < t ? t : a);
  }),
    $(e).css("height", a + t);
}
function is_height_overlapping(e) {
  var a = !1,
    i = "";
  return (
    $(e).length &&
      $(e).each(function (e) {
        var t = $(this).outerHeight(!0);
        $(this).is(":visible") && "" != i && i != t && (a = !0), (i = t);
      }),
    a
  );
}
(init_ui = function () {
  _load_header(),
    init_search_text(),
    init_search_form_ui(),
    init_header_ui(),
    init_adv_slide(),
    on_orientation_change(),
    0 < $(".popular_route").length && init_popular_flights(),
    0 < $(".free-flight-popup").length && set_modal(".free-flight-popup"),
    0 < $(".flight-destinations").length && init_flight_destinations(),
    0 < $(".quick-contact-modal").length &&
      $(".modal-quick-contact").click(function (e) {
        e.stopPropagation();
        e = $(this).attr("data-target");
        $(e).modal();
      }),
    0 < $(".btn-number").length && init_input_plus_minus(),
    0 < $(".list_3").length &&
      (is_mobile_screen() ||
        $(".list_3 .list_3__row").each(function () {
          var e = $(this).attr("id");
          equal_height("#" + e + " .list_3__item__name", -5),
            equal_height("#" + e + " .list_3__item__review" - 8);
        }),
      0 < $(".btn-more-style").length) &&
      $(".btn-more-style").click(function () {
        var e =
            '<span class="glyphicon glyphicon-menu-down margin-left-10"></span>',
          t = $(this).attr("data-id");
        $(t)
          .find(".list-more img")
          .each(function (e, t) {
            var a = $(t).attr("data-src");
            $(t).attr("src", a);
          }),
          "none" == $(t + " .list-more").css("display")
            ? ($(this).html($(this).attr("data-text-less") + e),
              $(this).html(
                $(this).attr("data-text-less") + e.replace("down", "up")
              ),
              $(t + " .list-more").show())
            : ($(this).html($(this).attr("data-text-more") + e),
              $(t + " .list-more").hide());
      }),
    0 < $(".list_4").length &&
      !is_mobile_screen() &&
      (equal_height(".list_4 .name"),
      equal_height(".list_4 .see-deal"),
      equal_height(".list_4 .review_price")),
    0 < $("#btn-core-value").length &&
      (is_mobile_screen()
        ? ($("#btn-core-value").bpvToggle(),
          set_popover(".core-value .policy-1"),
          set_popover(".core-value .policy-2"),
          set_popover(".core-value .policy-3"))
        : set_popover(".core-value .policy", "hover")),
    0 < $(".book-width-confident").length &&
      (is_mobile_screen()
        ? set_popover(".book-width-confident")
        : set_popover(".book-width-confident", "hover")),
    0 < $(".flash-sale").length && init_flash_sale_time(),
    0 < $(".question").length && (show_reply(), show_reply_a(), text_review()),
    init_lazyload_youtube(),
    init_filter_block(),
    init_footer_ui(),
    init_mega_menu(),
    is_mobile_screen() && init_mega_menu_mobile(),
    $(document).on("click", function (e) {
      $('[data-toggle="popover"],[data-original-title]').each(function () {
        $(this).is(e.target) ||
          0 !== $(this).has(e.target).length ||
          0 !== $(".popover").has(e.target).length ||
          ((
            ($(this).popover("hide").data("bs.popover") || {}).inState || {}
          ).click = !1);
      });
    }),
    custom_select(),
    init_page_table_of_contents(),
    update_table_of_content_href(),
    0 < $(".table-content").length &&
      ($(".table-content__title").click(function () {
        $("html").toggleClass("html-overflow-hidden"),
          $(".table-content-list").slideToggle(),
          $(".table-content__title").toggleClass("active");
      }),
      $(".table-content li p, .table-content li a").click(function () {
        $(".table-content li p, .table-content li a").removeClass("active"),
          $(".content-page .bp-lazy-load").each(function () {
            var e = $(this).attr("data-src");
            $(this).attr("src", e);
          }),
          $(this).addClass("active"),
          is_mobile_screen() &&
            ($(".table-content__title").toggleClass("active"),
            $(".table-content-list").slideToggle(),
            $("html").toggleClass("html-overflow-hidden")),
          !0 === $(".col-content-page .data-content-page").hasClass("off") &&
            ($(".col-content-page .data-content-page").toggleClass("off"),
            $(".col-content-page .content-page-button button").addClass(
              "hide"
            ));
        var e = 0;
        is_mobile_screen() && (e += 50),
          go_position_content_id_1("#" + $(this).attr("data-content-id"), 0, e);
      }),
      is_mobile_screen() &&
        $(document).mouseup(function (e) {
          var t = $(".table-content-list"),
            a = $(".table-content__title");
          !$(".table-content-list").is(":visible") ||
            t.is(e.target) ||
            a.is(e.target) ||
            0 !== t.has(e.target).length ||
            0 !== a.has(e.target).length ||
            ($(".table-content__title").toggleClass("active"),
            $("html").toggleClass("html-overflow-hidden"),
            $(".table-content-list").slideToggle());
        }),
      !is_tablet_screen()) &&
      0 < $(".col-menu-page").length &&
      $(window).scroll(function () {
        var e = $(".col-content-page").height();
        $(".col-menu-page").css("height", e + "px");
      }),
    0 < $("#read-more").length &&
      $("#read-more").click(function (e) {
        $(".data-content-page").toggleClass("content-read"),
          document
            .querySelector(".data-content-page")
            .classList.contains("content-read")
            ? $(this).text("Read less")
            : $(this).text("Read more");
      }),
    0 < $(".tab-our-team").length &&
      $(".tab-our-team .item").click(function () {
        var e = $(this).attr("id");
        $(".content-team .item-content").removeClass("active"),
          $("." + e).addClass("active"),
          $(".tab-our-team .item").removeClass("item-active"),
          $("#" + e).addClass("item-active");
      }),
    set_show_hide(
      ".attr-show-more-travel-style",
      "",
      i18n.show_more,
      i18n.show_less
    ),
    set_show_hide(".attr-show-more", "", i18n.show_more, i18n.show_less),
    set_show_hide(
      ".attr-show-more-travel-style",
      "",
      i18n.show_more,
      i18n.show_less
    ),
    set_show_hide(
      ".attr-show-more-cruise-properties",
      "",
      i18n.show_more,
      i18n.show_less
    ),
    set_show_hide(
      ".attr-show-more-tour-destination",
      "",
      i18n.show_more,
      i18n.show_less
    ),
    set_show_hide(
      ".attr-show-more-tour-duration",
      "",
      i18n.show_more,
      i18n.show_less
    ),
    0 < $(".breakdown-score-wrapper").length &&
      (show_review_mobile(
        ".trip-rating .bpv-color-title",
        ".reviewTravelerType"
      ),
      show_review_mobile(
        ".trip-type .bpv-color-title",
        ".reviewTravelerTypeFilter"
      )),
    0 < $("#gdpr").length &&
      ($(".js-cookies-decline").click(function () {
        $("#gdpr").hide();
      }),
      $(".modal-backdrop-gdpr").click(function () {
        $("#gdpr-cookies").modal("hide");
      })),
    $(".icon-close-mega-menu i").on("click", function (e) {
      $(".tab-pane").hasClass("active") &&
        $(".mega_menu_content").css("display", "none");
    }),
    is_mobile_screen() &&
      $(".header-top-menu nav ul li .tab-menu").each(function () {
        $(this).click(function () {
          go_url($(this).attr("data-url"));
        });
      });
}),
  (is_mobile_screen = function () {
    return !!window.matchMedia("(max-width: 768px)").matches;
  }),
  (is_tablet_screen = function () {
    return !!window.matchMedia("(max-width: 1024px)").matches;
  });
var CURRENCIES = {
  en: "$",
  us: "$",
  eu: "€",
  au: "$",
  uk: "£",
  sg: "$",
  ca: "$",
  in: "₹",
  es: "€",
};
function currency(e) {
  var t;
  return (
    0 < $("#currency_eur").length &&
      ((t = $("#currency_eur").val()), (e = Math.round(parseFloat(e) * t))),
    e
  );
}
function get_currency_symbol() {
  var e = "en";
  return (
    0 < $("#region_code").length &&
      "" != $("#region_code").val() &&
      (e = $("#region_code").val()),
    CURRENCIES[e]
  );
}
function get_cruise_price_from() {
  var t = "",
    a = !0,
    n = get_currency_symbol();
  $(".cruise-ids").each(function () {
    var e = $(this).attr("data-id");
    a || (t += "&"), (t = t + "cruise_ids[]=" + e), (a = !1);
  }),
    $.ajax({
      url: "/cruises-price-from",
      type: "POST",
      dataType: "json",
      data: t,
      success: function (e) {
        for (var t = 0; t < e.length; t++) {
          var a = e[t],
            i = a.cruise_id;
          a.price_origin != a.price_from
            ? $(".c-origin-" + i).html(n + a.price_origin)
            : $(".c-price-origin-" + i).hide(),
            (isNaN(a.price_from)
              ? ($(".has-price-form-" + i).hide(),
                $(".non-price-form-" + i).show(),
                $(".c-price-origin-" + i))
              : ($(".cruise-ids-" + i).attr("data-price", a.price_from),
                $(".c-from-" + i).html(n + a.price_from),
                $(".c-item-from-" + i).attr("data-price-filter", a.price_from),
                $(".c-from-" + i).show(),
                $(".c-unit-" + i).show(),
                $(".c-label-from-" + i).show(),
                $(".c-price-included-" + i).show(),
                $(".c-price-tag-" + i).show(),
                $(".c-currency-" + i).show(),
                $(".c-night-" + i).html(a.duration),
                $(".c-night-" + i).show(),
                a.price_origin == a.price_from &&
                  ($(".c-currency-origin-" + i).hide(),
                  $(".c-currency-from-" + i).removeClass("hidden")),
                $(".c-includes-" + i).html(a.service_includes),
                $(".c-excludes-" + i).html(a.service_excludes),
                1 == e[t].is_hot_deals &&
                  a.price_origin != a.price_from &&
                  $("#c-pro-rate-" + i).length &&
                  ((a = Math.round(
                    (100 * (a.price_origin - a.price_from)) / a.price_origin
                  )),
                  $("#c-pro-rate-" + i).html("-" + a + "%"),
                  $("#c-pro-rate-" + i).show(),
                  $("#c-pro-rate-bg-" + i).show()),
                $(".non-price-form-" + i))
            ).hide();
        }
      },
    });
}
function get_tour_price_from() {
  var n = get_currency_symbol(),
    t = "",
    a = !0;
  $(".tour-ids").each(function () {
    var e = $(this).attr("data-id");
    a || (t += "&"), (t = t + "tour_ids[]=" + e), (a = !1);
  }),
    "" != t &&
      $.ajax({
        url: "/tour-price-from",
        type: "POST",
        dataType: "json",
        data: t,
        success: function (e) {
          for (var t = 0; t < e.length; t++) {
            var a = e[t],
              i = a.tour_id;
            0 < a.price_origin && a.price_origin != a.price_from
              ? $(".t-origin-" + i).html(n + a.price_origin)
              : $(".t-price-origin-" + i).hide(),
              (isNaN(a.price_from)
                ? ($(".has-price-form-" + i).hide(), $(".non-price-form-" + i))
                : ($(".has-price-form-" + i).show(),
                  $(".non-price-form-" + i).hide(),
                  $(".t-from-" + i).html(n + a.price_from),
                  $(".t-item-from-" + i).attr(
                    "data-price-filter",
                    a.price_from
                  ),
                  $(".t-from-" + i).show(),
                  $(".t-unit-" + i).show(),
                  $(".t-currency-" + i).show(),
                  $(".t-label-from-" + i).show(),
                  $(".t-price-included-" + i).show(),
                  $(".t-price-tag-" + i))
              ).show(),
              a.price_origin == a.price_from &&
                ($(".t-currency-origin-" + i).hide(),
                $(".t-currency-from-" + i).removeClass("hidden")),
              e[t].is_hot_deals;
            a.price_origin != a.price_from &&
              ((a = Math.round(
                (100 * (a.price_origin - a.price_from)) / a.price_origin
              )),
              $(".t-offer-rate-" + i).html(a + "%"),
              $(".t-offer-rate-" + i).show());
          }
        },
      });
}
function get_tour_promotion_night_deal(e) {
  $.ajax({
    url: "/tour-promotion-night-deal",
    type: "POST",
    dataType: "json",
    data: e,
    success: function (e) {
      for (var t = 0; t < e.length; t++) {
        var i,
          n,
          o,
          a = e[t],
          r = a.promotion,
          a = a.tour_id;
        $(".see-deal-" + a).append(r),
          $(".see-deal-" + a).css("margin-top", "10px"),
          0 < $(".see-deal-" + a).length &&
            ((i = 0),
            (o = n = ""),
            $(".item-promotion-see").each(function (e) {
              var t,
                a = $(".item-promotion-see").parent().attr("data-content");
              ("" != o && a == o) ||
                ((o = a),
                $("." + a + " .item-promotion-see").each(function (e) {
                  var t = $(this).outerHeight(!0);
                  "" != n && n != t && 0, (i = i < t ? t : i), (n = t);
                }),
                (t = $("." + a).outerHeight(!0)),
                $("." + a).css("height", parseInt(t) + parseInt(i) - 10));
            }));
      }
    },
  });
}
function get_cruise_promotion_night_deal(e) {
  $.ajax({
    url: "/cruise-promotion-night-deal",
    type: "POST",
    dataType: "json",
    data: e,
    success: function (e) {
      for (var t = 0; t < e.length; t++) {
        var i,
          n,
          o,
          a = e[t],
          r = a.promotion,
          a = a.cruise_id,
          r =
            ($(".see-deal-" + a).append(r),
            $(".see-deal-" + a)
              .parent()
              .find("item-promotion").length),
          s = 0,
          s = r
            ? ($(".see-deal-" + a).css("margin-top", "10px"), 10)
            : ($(".see-deal-" + a).css("margin-top", "5px"), -5);
        0 < $(".see-deal-" + a).length &&
          ((i = 0),
          (o = n = ""),
          $(".item-promotion-see-deal").each(function (e) {
            var t,
              a = $(".item-promotion-see-deal").parent().attr("data-content");
            ("" != o && a == o) ||
              ((o = a),
              $("." + a + " .item-promotion-see-deal").each(function (e) {
                var t = $(this).outerHeight(!0);
                "" != n && n != t && 0, (i = i < t ? t : i), (n = t);
              }),
              (t = $("." + a).outerHeight(!0)),
              $("." + a).css(
                "height",
                parseInt(t) + parseInt(i) - parseInt(s)
              ));
          }));
      }
    },
  });
}
var daysofweek = i18n.days_of_week,
  FORMAT_DATE = "dd-mm-yy";
function date_to_str(e) {
  pad = function (e, t) {
    for (e = String(e), t = t || 2; e.length < t; ) e = "0" + e;
    return e;
  };
  var t = e.getDate(),
    a = e.getMonth(),
    e = (a++, e.getFullYear());
  return pad(t) + "-" + pad(a) + "-" + e;
}
function str_to_date(e) {
  e = e.split("-");
  return new Date(
    parseInt(e[2], 10),
    [parseInt(e[1], 10) - 1],
    parseInt(e[0], 10),
    0,
    0,
    0,
    0
  );
}
function init_datepicker(e, t, a, i, n) {
  (o =
    0 < $("#bp_date").length && "" != $("#bp_date").val()
      ? new Date($("#bp_date").val())
      : new Date()),
    (null != n && "" != n) || (n = date_to_str((n = o)));
  var o,
    r = o;
  if (0 < i.length && -1 == i.indexOf(n))
    for (var s = 0; s < i.length; s++) {
      var l = str_to_date(i[s]);
      if (l != str_to_date(n) && r <= l) {
        n = i[s];
        break;
      }
    }
  set_current_selected_date(e, t, a, i, n);
}
function change_datepicker_day(e, t, a) {
  e = get_current_selected_date(e, t);
  $(a).val(e), $(a).change();
}
function change_datepicker_month(e, t, a, i, n) {
  init_datepicker_days(e, t, i),
    (n = null == n ? !0 : n) &&
      ((i = get_current_selected_date(e, t)), $(a).val(i), $(a).change());
}
function init_datepicker_days(e, t, a) {
  for (
    var i = $.trim($(e + " option:selected").val()),
      n = "",
      o = $(t + " option:selected")
        .val()
        .split("-"),
      r = days_in_month(o[0], o[1]),
      s = !1,
      l = 0;
    l < r.length;
    ++l
  ) {
    var d = r[l].split("-"),
      c = d[1].toString();
    is_available_dates((c = 1 == c.length ? "0" + c : c), t, a) &&
      ((n += '<option value="' + c + '">' + d[0] + ", " + d[1] + "</option>"),
      i == d[1]) &&
      (s = !0);
  }
  $(e).html(n), s && $(e).val(i);
}
function days_in_month(e, t) {
  (e = parseInt(e, 10)), (t = parseInt(t, 10));
  for (
    var a = new Array(), i = 32 - new Date(t, e - 1, 32).getDate(), n = 1;
    n <= i;
    ++n
  )
    (day = new Date(t, e - 1, n)), a.push(daysofweek[day.getDay()] + "-" + n);
  return a;
}
function is_available_dates(e, t, a) {
  if (0 == a.length) return !0;
  for (
    var i = e + "-" + $(t + " option:selected").val(), n = 0;
    n < a.length;
    n++
  )
    if (i == a[n]) return !0;
  return !1;
}
function setup_date_range_picker(i, e, t, a) {
  (t = void 0 !== t && "" !== t && "false" !== t),
    a && $(i).data("dateRangePicker").destroy();
  var n = is_mobile_screen();
  $(i)
    .dateRangePicker({
      stickyMonths: !0,
      singleMonth: "auto",
      singleDate: t,
      language: get_region_code(),
      format: "#date_flight_popup" === i ? "MMMM D Y" : "YYYY-MM-DD",
      customArrowPrevSymbol: '<i class="ico-left font-20"></i>',
      customArrowNextSymbol: '<i class="ico-right font-20"></i>',
      startDate: new Date(),
      separator: " - ",
      extraClass: "date-range-picker-custom",
      monthSelect: !0,
      yearSelect: !0,
      showTopbar: !1,
      customOpenAnimation: function (e) {
        $(this).fadeIn(300, e);
      },
      customCloseAnimation: function (e) {
        $(this).fadeOut(300, e);
      },
      setValue: function (e, t, a) {
        $(i).val(e),
          $("#s1").val(t),
          (a = "Invalid date" == a ? t : a),
          $("#s2").val(a),
          is_mobile_screen() ||
            "#date_flight_popup" !== i ||
            $(".flight-passenger").click();
      },
    })
    .bind("datepicker-close", function () {
      n &&
        ($("body").removeClass("bgr_datepicker"),
        $(".title_departure_mb").remove());
    })
    .bind("datepicker-open", function () {
      n &&
        $("body")
          .addClass("bgr_datepicker")
          .append(
            '<div class="title_departure_mb"><span>Departure</span><span class="ico-x"></span></div>'
          );
    });
}
function setup_datepicker(e, t, a, i, n) {
  var o = 2;
  (n = !1),
    is_mobile_screen() && ((n = !0), (o = 1)),
    null == a && "function" != typeof a && (a = null),
    $(e).datepicker("destroy"),
    n
      ? ($(e).datepicker({
          numberOfMonths: o,
          currentText: i18n.today,
          minDate: 0,
          language: get_region_code(),
          dateFormat: FORMAT_DATE,
          beforeShowDay: function (e) {
            e = date_to_str(e);
            return "" == t || 0 == t.length ? [!0] : [-1 != t.indexOf(e)];
          },
          onSelect: a,
          closeText: "",
          beforeShow: function (e) {
            $("body")
              .addClass("bgr_datepicker")
              .append(
                '<div class="title_departure_mb"><span>Departure</span><span class="ico-x"></span></div>'
              );
          },
          onClose: function (e) {
            $("body").removeClass("bgr_datepicker"),
              $(".title_departure_mb").remove();
          },
        }),
        $(".ui-datepicker").on("swipeleft", function (e) {
          $(".ui-datepicker-next").hasClass("ui-state-disabled") ||
            $(".ui-datepicker-next").trigger("click");
        }),
        $(".ui-datepicker").on("swiperight", function (e) {
          $(".ui-datepicker-prev").hasClass("ui-state-disabled") ||
            $(".ui-datepicker-prev").trigger("click");
        }),
        $(e).on("focus", function (e) {
          $(this).trigger("blur");
        }))
      : $(e).datepicker({
          numberOfMonths: o,
          language: get_region_code(),
          showButtonPanel: n,
          minDate: 0,
          dateFormat: FORMAT_DATE,
          beforeShowDay: function (e) {
            e = date_to_str(e);
            return "" == t || 0 == t.length ? [!0] : [-1 != t.indexOf(e)];
          },
          onSelect: function (e) {
            var t, a;
            0 < $("#trip_start").length &&
              ((a = str_to_date(e)),
              (e = str_to_date(e)),
              (t = $("#trip_end").attr("data-duration")),
              (e = e.setDate(e.getDate() + Number(t))),
              (t = new Date(e)),
              (e = cvt_datetimeformat(a)),
              (a = cvt_datetimeformat(t)),
              $("#trip_start").html(e),
              $("#trip_end").html(a));
          },
        });
}
function get_region_code() {
  return "es" == $("body").attr("rg-code") ? "es" : "en";
}
function cvt_datetimeformat(e) {
  var t = get_region_code();
  return (
    new Intl.DateTimeFormat(t, { weekday: "short" }).format(e) +
    ", " +
    new Intl.DateTimeFormat(t, { year: "numeric" }).format(e) +
    " " +
    new Intl.DateTimeFormat(t, { month: "short" }).format(e) +
    " " +
    new Intl.DateTimeFormat(t, { day: "2-digit" }).format(e)
  );
}
function get_current_selected_date(e, t) {
  return (
    $(e + " option:selected").val() + "-" + $(t + " option:selected").val()
  );
}
function set_current_selected_date(e, t, a, i, n) {
  var o, r;
  $(e).length &&
    $(t).length &&
    ((o = (r = n.split("-"))[0]),
    (r = r[1] + "-" + r[2]),
    $(t + ' option[value="' + r + '"]').prop("selected", !0),
    change_datepicker_month(e, t, a, i, !1),
    $(e + ' option[value="' + o + '"]').prop("selected", !0)),
    $(a).val(n),
    $(a).change();
}
function change_datepicker_date(e, t, a) {
  var i = $(e).val(),
    a =
      (null != a && "" != a && 0 < $(a).length && (t = parseInt($(a).val())),
      (t = parseInt(t)),
      isNaN(t) && (t = 0),
      (departure_date_obj = str_to_date(i)).setDate(
        departure_date_obj.getDate() + t
      ),
      i18n.month_names),
    t = i18n.days_of_week,
    a =
      a[departure_date_obj.getMonth()] + " " + departure_date_obj.getFullYear(),
    a =
      t[departure_date_obj.getDay()] +
      " " +
      departure_date_obj.getDate() +
      " " +
      a,
    t =
      (-1 == (a += get_date_direction(e, i)).indexOf("NaN") &&
        $(e + "_end").text(a),
      $("#dpk_is_load_departure_date_flight").val()),
    i = null == $("#dpk_is_mobile").val() || 0 == $("#dpk_is_mobile").val();
  "#departure_date_flight" == e &&
    $("#dpk_is_load_departure_date_flight").val("0"),
    "#departure_date_flight" == e &&
      i &&
      0 == t &&
      jQuery().datepicker &&
      $("#returning_date_flight").datepicker("option", "minDate", $(e).val()),
    $(".overview_date").html($(".bpv-date-input").val());
}
function get_date_direction(e, t) {
  return (
    (direction = ""),
    (0 < $("#is_cruise_tour").length && 0 == $("#is_cruise_tour").val()) ||
      ((e = e.replace("#", "")),
      $("#upstream_dates_" + e).length &&
        -1 !=
          (upstream_dates = $("#upstream_dates_" + e)
            .val()
            .split(",")).indexOf(t) &&
        (direction = " (" + i18n.cruise_upstream + ")"),
      $("#downstream_dates_" + e).length &&
        -1 !=
          (downstream_dates = $("#downstream_dates_" + e)
            .val()
            .split(",")).indexOf(t) &&
        (direction = " (" + i18n.cruise_downstream + ")")),
    direction
  );
}
function children_birthday_form_new(e) {
  for (var t = $("#num_cabin_" + e).val(), a = 1; a <= t; a++)
    for (var i = $("#" + e + "_chdinf_" + a).val(), n = 1; n <= 3; n++)
      n <= i
        ? $("#row_children_" + e + "_" + a + "_" + n).show()
        : $("#row_children_" + e + "_" + a + "_" + n).hide();
}
function children_birthday_form(e) {
  if (((null != e && "" != e) || (e = 0), 0 == $("#group_chd_" + e).length))
    return children_birthday_form_new(e), !0;
  var t = $("#children_" + e).val(),
    a = $("#infants_" + e).val();
  if (
    (0 < t || 0 < a
      ? $("#group_chdinf_" + e).show()
      : $("#group_chdinf_" + e).hide(),
    0 < t)
  ) {
    $("#group_chd_" + e).show();
    for (var i = 1; i <= 5; i++)
      i <= t
        ? ($("#row_children_" + e + "_" + i).show(),
          "" != (n = $("#children_birthday_" + e + "_" + i).val()) &&
            ((o = n.split("-")),
            $("select[id=children_day_" + e + "_" + i + "]").val(o[0]),
            $("select[id=children_month_" + e + "_" + i + "]").val(o[1]),
            $("select[id=children_year_" + e + "_" + i + "]").val(o[2])))
        : $("#row_children_" + e + "_" + i).hide();
  } else $("#group_chd_" + e).hide();
  if (0 < a) {
    $("#group_inf_" + e).show();
    for (var n, o, i = 1; i <= 5; i++)
      i <= a
        ? ($("#row_infants_" + e + "_" + i).show(),
          "" != (n = $("#infants_birthday_" + e + "_" + i).val()) &&
            ((o = n.split("-")),
            $("select[id=infants_day_" + e + "_" + i + "]").val(o[0]),
            $("select[id=infants_month_" + e + "_" + i + "]").val(o[1]),
            $("select[id=infants_year_" + e + "_" + i + "]").val(o[2])))
        : $("#row_infants_" + e + "_" + i).hide();
  } else $("#group_inf_" + e).hide();
}
function height_cabin_mobile() {
  var e = $(".list-select-cabin"),
    t = $(".list-select-cabin .list-cabin-arm"),
    a = $(".travellerContent-tour .cabin-details");
  t.removeClass("height-cabin"),
    is_mobile_screen() &&
      (t.height() < window.innerHeight / 2
        ? $("#travellerContent").addClass("height-cabin")
        : $("#travellerContent").removeClass("height-cabin"),
      t.height() > window.innerHeight / 2 ? e.css("top", 10) : e.css("top", ""),
      0 < a.length &&
        (a.height() > window.innerHeight / 2
          ? e.addClass("list-select--tour")
          : e.removeClass("list-select--tour"),
        a.height() > window.innerHeight - 106
          ? e.css("height", "97%")
          : e.css("height", "auto")),
      0 < $("#tourPersons").length) &&
      ($("#tourPersons .cabin-arm").height() > window.innerHeight - 76
        ? $("#tourPersons").css("height", "97%")
        : $("#tourPersons").css("height", "auto"));
}
function validate_chd_inf_birthday_new(e) {
  for (var t = !1, a = 1, i = 1; i <= 6; i++)
    for (var n = 1; n <= 3; n++) {
      var o = $("#" + e + "_chdinf_" + i).val();
      n <= o &&
        0 < o &&
        ((o = $("#children_birthday_" + e + "_" + a).val()),
        parseInt(o) <= 0) &&
        (t = !0),
        a++;
    }
  return (
    t &&
      ($("#travellerContent").show(),
      $(".check_rate_form__content__person__input").append(
        $("<div class='bgr-color-mobile' onclick='bgr_show()'></div>")
      ),
      height_cabin_mobile(),
      alert("Please enter child's age")),
    t
  );
}
function validate_chd_inf_birthday(e) {
  if (0 < $("#travellerContent").length)
    return validate_chd_inf_birthday_new(e);
  var t = "#group_chdinf_" + e,
    a =
      ($(t + " .age-warning").hide(),
      $(t + " select").removeClass("bpv-input-warning"),
      !1),
    i = ((null != e && "" != e) || (e = 0), $("#children_" + e).val()),
    n = $("#infants_" + e).val(),
    o = $("#tour_date_" + e).val(),
    r = o.split("-"),
    s = parseInt(r[0]),
    l = parseInt(r[1]) - 1,
    r = parseInt(r[2]),
    d = parseInt($("#infant_age_util_" + e).val()),
    c = parseInt($("#children_age_to_" + e).val());
  if (0 < i) {
    var _ = new Date(r - c, l, s, 0, 0, 0, 0),
      u = new Date(r - (d + 1), l, s, 0, 0, 0, 0);
    $(t + " .warn_cr_date_to").html(o),
      $(t + " .warn_chd_age_from").html(date_to_str(_)),
      $(t + " .warn_chd_age_to").html(date_to_str(u));
    for (var h = 1; h <= i; h++)
      (is_chd_error = validate_chd_input(_, u, "children", e + "_" + h)) &&
        ((a = !0),
        $("#chd_age_warning_" + e).show(),
        $("#tourPersons").show(),
        $(".check_rate_form__content__person__input").append(
          $("<div class='bgr-color-mobile' onclick='bgr_show()'></div>")
        ));
    if (a) return a;
  }
  if (0 < n) {
    var p = new Date(r - d - 1, l, s, 0, 0, 0, 0),
      m = new Date(r, l, s, 0, 0, 0, 0);
    p.setTime(p.getTime() + 864e5),
      $(t + " .warn_cr_date_to").html(o),
      $(t + " .warn_inf_age_from").html(date_to_str(p)),
      $(t + " .warn_inf_age_to").html(date_to_str(m));
    for (h = 1; h <= n; h++)
      (is_inf_error = validate_chd_input(p, m, "infants", e + "_" + h)) &&
        ((a = !0),
        $("#inf_age_warning_" + e).show(),
        $("#tourPersons").show(),
        $(".check_rate_form__content__person__input").append(
          $("<div class='bgr-color-mobile' onclick='bgr_show()'></div>")
        ));
  }
  return a;
}
function validate_chd_input(e, t, a, i) {
  var n = !1,
    o = $("select[id=" + a + "_day_" + i + "]").val(),
    r = $("select[id=" + a + "_month_" + i + "]").val(),
    s = $("select[id=" + a + "_year_" + i + "]").val(),
    o = parseInt(o),
    r = parseInt(r) - 1,
    s = parseInt(s),
    l = new Date(s, r, o, 0, 0, 0, 0);
  return (
    isNaN(o) &&
      ($("select[id=" + a + "_day_" + i + "]").addClass("bpv-input-warning"),
      (n = !0)),
    isNaN(r) &&
      ($("select[id=" + a + "_month_" + i + "]").addClass("bpv-input-warning"),
      (n = !0)),
    isNaN(s) &&
      ($("select[id=" + a + "_year_" + i + "]").addClass("bpv-input-warning"),
      (n = !0)),
    (t < l || l < e) &&
      ($("select[id=" + a + "_day_" + i + "]").addClass("bpv-input-warning"),
      $("select[id=" + a + "_month_" + i + "]").addClass("bpv-input-warning"),
      $("select[id=" + a + "_year_" + i + "]").addClass("bpv-input-warning"),
      (n = !0)),
    n
      ? $("#" + a + "_birthday_" + i).removeAttr("name")
      : ((r = 1 + r),
        $("#" + a + "_birthday_" + i).val(o + "-" + r + "-" + s),
        $("#" + a + "_birthday_" + i).attr("name", a + "_birthday_" + i)),
    n
  );
}
var Register = function () {
    (this.resources = []), (this.loaders = []);
  },
  register =
    ((Register.prototype = {
      addResource: function (e) {
        this.isRegistered(e) || this.resources.push({ src: e, loaded: !1 });
      },
      addLoader: function (e) {
        this.loaders.push(e);
      },
      setLoaded: function (e) {
        for (var t = 0; t < this.resources.length; t++)
          e == this.resources[t].src && (this.resources[t].loaded = !0);
      },
      isLoaded: function (e) {
        for (var t = 0; t < this.resources.length; t++)
          if (e == this.resources[t].src && this.resources[t].loaded) return !0;
        return !1;
      },
      isRegistered: function (e) {
        for (var t = 0; t < this.resources.length; t++)
          if (e == this.resources[t].src) return !0;
        return !1;
      },
      fireLoaderCallback: function () {
        for (var e = 0; e < this.loaders.length; e++)
          this.loaders[e].fireCallback();
      },
    }),
    new Register()),
  Loader = function () {
    (this.isFiredCallback = !1), (this.resources = []), (this.callback = "");
  };
function is_script_file(e) {
  return -1 < e.indexOf(".js") || -1 < e.indexOf("googleapis");
}
function set_help(e) {
  $(e).each(function () {
    var e, t, a;
    is_mobile_screen()
      ? set_modal(this)
      : ($(this).css("cursor", "pointer"),
        (null != (a = $(this).attr("data-title")) && "" != a) ||
          (a = i18n.help),
        (e = $(this).attr("data-target")),
        (e = $(e).html()),
        (null != (t = $(this).attr("data-placement")) && "" != t) ||
          (t = "auto"),
        "" != $.trim(e) &&
          ((a = {
            container: "body",
            title: a,
            placement: t,
            html: !0,
            content: e,
            trigger: "hover",
          }),
          $(this).popover(a)));
  });
}
function set_popover(l, d, c) {
  null == d && (d = "manual"),
    null == c && (c = !0),
    $(l).each(function () {
      var e = $(this).attr("data-pop"),
        t = $(this).attr("data-class");
      if ("" == e || null == e)
        if (is_mobile_screen()) set_modal(l, c);
        else {
          var a = this,
            e = $(this).attr("data-target");
          if (null == e) return !1;
          var i = e.substring(1, e.length),
            n = "",
            o =
              ("hover" != d &&
                1 == c &&
                (n =
                  '<div class="popover-footer text-right"><button type="button" class="btn btn-blue btn-sm ' +
                  i +
                  '">' +
                  i18n.close +
                  "</button></div>"),
              $(l).attr("data-ico-theme")),
            r = $(l).attr("data-icon");
          void 0 !== o
            ? (r = '<i class="' + o + '"></i>')
            : void 0 !== r && (r = '<img src="/assets/img/icon/' + r + '">');
          var s,
            o =
              '<div class="popover ' +
              t +
              '" role="tooltip"><div class="arrow"></div>' +
              (r
                ? '<div class="popover-icon">' +
                  r +
                  '<h3 class="popover-title"></h3></div>'
                : '<h3 class="popover-title"></h3>') +
              '<div class="popover-content"></div>' +
              n +
              "</div>",
            t =
              ("hover" != d &&
                (s =
                  (s =
                    null != (s = $(this).attr("data-title")) && "" != s
                      ? s
                      : i18n.help) +
                  '<button type="button" class="close ' +
                  i +
                  '" aria-hidden="true" data-dismiss="popover"><span class="glyphicon glyphicon-remove"></span></button>'),
              $(e).html()),
            r = $(this).attr("data-placement");
          (null != r && "" != r) || (r = "auto right"),
            "" != $.trim(t) &&
              ((n = {
                container: "body",
                title: s,
                placement: r,
                html: !0,
                content: t,
                template: o,
                trigger: d,
              }),
              $(a).popover(n),
              $(a).click(function () {
                $(a).popover("toggle");
              }),
              $(a).on("shown.bs.popover", function () {
                $("." + i).click(function () {
                  $(a).popover("hide");
                }),
                  0 < $(".btn-number").length &&
                    init_input_plus_minus(".pop-flight-passenger");
              })),
            $(a).attr("data-pop", "1");
        }
    });
}
function set_modal(e, t, a) {
  null == t && (t = !0), null == a && (a = !0);
  var i = $(e).attr("data-modal-class"),
    n =
      (null == (i = null != i && "" != i ? i : $(e).attr("data-class")) &&
        (i = ""),
      $(e).attr("data-ico-theme")),
    o = $(e).attr("data-icon"),
    n =
      (void 0 !== o && "" != i
        ? (o = '<img src="/assets/img/icon/' + o + '">')
        : void 0 !== n && "" != i && (o = '<i class="' + n + '"></i>'),
      0 == t ? 'id="modal_filter"' : ""),
    r =
      null == (r = $(e).attr("data-modal-click")) || "" == r
        ? ""
        : "onclick=\"$('" + r + "').click()\"",
    s = "",
    l =
      (1 == t &&
        (s =
          '<div class="modal-footer"><button type="button" class="btn btn-blue" ' +
          r +
          ' data-dismiss="modal">' +
          i18n.close +
          "</button></div>"),
      "<div " +
        n +
        ' class="modal fade custom-modal ' +
        i +
        '" tabindex="-1" role="dialog"><div class="modal-dialog modal-lg"><div class="modal-content" role="document">' +
        (1 == a
          ? '<div class="modal-header"><button type="button" class="close" ' +
            r +
            ' data-dismiss="modal" aria-label="Close"><svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.405828 0.402581C0.665758 0.144809 1.01825 0 1.38579 0C1.75334 0 2.10583 0.144809 2.36576 0.402581L7.26697 5.26458L12.1682 0.402581C12.4296 0.152114 12.7797 0.0135217 13.1432 0.0166545C13.5066 0.0197873 13.8542 0.164395 14.1112 0.419331C14.3682 0.674267 14.514 1.01913 14.5172 1.37965C14.5203 1.74018 14.3806 2.0875 14.1281 2.34683L9.2269 7.20883L14.1281 12.0708C14.3806 12.3302 14.5203 12.6775 14.5172 13.038C14.514 13.3985 14.3682 13.7434 14.1112 13.9983C13.8542 14.2533 13.5066 14.3979 13.1432 14.401C12.7797 14.4041 12.4296 14.2655 12.1682 14.0151L7.26697 9.15308L2.36576 14.0151C2.10434 14.2655 1.75421 14.4041 1.39078 14.401C1.02735 14.3979 0.679705 14.2533 0.422713 13.9983C0.165721 13.7434 0.0199469 13.3985 0.0167888 13.038C0.0136308 12.6775 0.153341 12.3302 0.405828 12.0708L5.30704 7.20883L0.405828 2.34683C0.145976 2.08898 0 1.73931 0 1.37471C0 1.01011 0.145976 0.660432 0.405828 0.402581Z" fill="#444444"/></svg></button><label class="modal-title" id="myModalLabel">Modal title</label></div>'
          : '<button type="button" class="close" ' +
            r +
            ' data-dismiss="modal" aria-label="Close"><svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.405828 0.402581C0.665758 0.144809 1.01825 0 1.38579 0C1.75334 0 2.10583 0.144809 2.36576 0.402581L7.26697 5.26458L12.1682 0.402581C12.4296 0.152114 12.7797 0.0135217 13.1432 0.0166545C13.5066 0.0197873 13.8542 0.164395 14.1112 0.419331C14.3682 0.674267 14.514 1.01913 14.5172 1.37965C14.5203 1.74018 14.3806 2.0875 14.1281 2.34683L9.2269 7.20883L14.1281 12.0708C14.3806 12.3302 14.5203 12.6775 14.5172 13.038C14.514 13.3985 14.3682 13.7434 14.1112 13.9983C13.8542 14.2533 13.5066 14.3979 13.1432 14.401C12.7797 14.4041 12.4296 14.2655 12.1682 14.0151L7.26697 9.15308L2.36576 14.0151C2.10434 14.2655 1.75421 14.4041 1.39078 14.401C1.02735 14.3979 0.679705 14.2533 0.422713 13.9983C0.165721 13.7434 0.0199469 13.3985 0.0167888 13.038C0.0136308 12.6775 0.153341 12.3302 0.405828 12.0708L5.30704 7.20883L0.405828 2.34683C0.145976 2.08898 0 1.73931 0 1.37471C0 1.01011 0.145976 0.660432 0.405828 0.402581Z" fill="#444444"/></svg></button>') +
        '<div class="modal-body"></div>' +
        s +
        "</div></div></div>");
  $(e).click(function () {
    var e = $(this).attr("data-title"),
      t =
        ((null != e && "" != e) || (e = i18n.help),
        void 0 !== o && "" != i && (e = o + e),
        $(this).attr("data-target")),
      t = $(t).html();
    0 == $(".custom-modal").length &&
      ($("body").append(l),
      $(".custom-modal .modal-title").html(e),
      $(".custom-modal .modal-body").html(t),
      $(".custom-modal .hide").show(),
      $(".custom-modal").modal(),
      $(".custom-modal").on("hidden.bs.modal", function () {
        $(".custom-modal").remove();
      }),
      $(".custom-modal").on("shown.bs.modal", function () {
        0 < $(".btn-number").length && init_input_plus_minus(".custom-modal");
      }));
  });
}
function hover_promotion(e) {
  0 < $(e).length &&
    (is_mobile_screen() ? set_popover(e, null, !1) : set_popover(e, "hover"));
}
function set_show_hide(e, r, s, l, d) {
  null == r && (r = "fast"),
    null == d && (d = !1),
    $(e).each(function () {
      "1" != $(this).attr("data-register") &&
        ($(this).attr("data-register", "1"),
        $(this).click(function (e) {
          var t,
            a,
            i = $(this).attr("data-show"),
            n = $(this).attr("data-target"),
            o = $(this).attr("data-icon");
          "" != o &&
            ((t = $(o).attr("data-show")), (a = $(o).attr("data-hide"))),
            "show" == i
              ? ($(n).hide(r),
                $(this).attr("data-show", "hide"),
                d ? null != s && $(this).html(s) : null != s && $(this).text(s),
                "" != o && ($(o).removeClass(t), $(o).addClass(a)))
              : ($(this).attr("data-show", "show"),
                $(n).show(r),
                d ? null != l && $(this).html(l) : null != l && $(this).text(l),
                "" != o && ($(o).removeClass(a), $(o).addClass(t)));
        }));
    });
}
function my_favourite(a, i, e) {
  e.stopPropagation();
  var n = $("#fv_" + i + "_" + a).attr("data-fav");
  $.ajax({
    url: "/update-my-favourite",
    type: "POST",
    cache: !1,
    data: { id: a, action: n, module: i },
    success: function (e) {
      var t = 1 == n ? 0 : 1;
      (0 < $("#fv_img_" + i + "_" + a).length ||
        0 < $("#fv_" + i + "_" + a).length) &&
        ($("#fv_" + i + "_" + a).attr("data-fav", t),
        0 == t
          ? ($("#fv_img_" + i + "_" + a).removeClass("ico-heart-o"),
            $("#fv_img_" + i + "_" + a).addClass("ico-heart"),
            $(".non-add").show(),
            $(".added").hide(),
            $("#fv_" + i + "_" + a + " span").removeClass("ico-heart-o"),
            $("#fv_" + i + "_" + a + " span").addClass("ico-heart"),
            $("#fv_" + i + "_" + a + " i").removeClass("ico-heart-o"),
            $("#fv_" + i + "_" + a + " i").addClass("ico-heart"))
          : ($("#fv_img_" + i + "_" + a).removeClass("ico-heart"),
            $("#fv_img_" + i + "_" + a).addClass("ico-heart-o"),
            $(".non-add").hide(),
            $(".added").show(),
            $("#fv_" + i + "_" + a + " span").removeClass("ico-heart"),
            $("#fv_" + i + "_" + a + " span").addClass("ico-heart-o"),
            $("#fv_" + i + "_" + a + " i").removeClass("ico-heart"),
            $("#fv_" + i + "_" + a + " i").addClass("ico-heart-o"))),
        "" != e &&
          ("0" == e
            ? ($(".fav_1").hide(), $(".fav_0"))
            : ($(".num-favourite").html(e), $(".fav_0").hide(), $(".fav_1"))
          ).show();
    },
    error: function (e, t, a) {},
  });
}
function get_cruise_properties_deck_plans(e, t) {
  $.ajax({
    url: "/get_cruise_properties",
    type: "POST",
    cache: !0,
    data: { id: e },
    success: function (e) {
      $("#cruise_properties_deckplans").html(e),
        $("#lb_cruise_name").html(t),
        init_header_arrow(".h-t");
    },
  });
}
function set_search_des_auto(a, e) {
  var t = $(".search-form--cruise #tour_destination_id").val(),
    t =
      null != t && "" != t
        ? "/" + a + "-des-auto-prefetch/" + t + "/" + a + "-des-auto.json"
        : "/" + a + "-des-auto-prefetch/" + a + "-des-auto.json",
    t = new Bloodhound({
      datumTokenizer: Bloodhound.tokenizers.obj.whitespace("name"),
      queryTokenizer: Bloodhound.tokenizers.whitespace,
      prefetch: { ttl: 0, url: t },
      limit: 20,
    }),
    i = (t.initialize(), ""),
    i =
      "cruise" === (a = e ? "mb_" + a : a) || "mb_cruise" === a
        ? '<div class="tt-dataset-destinations__item"><div class="tt-dataset-destinations__item__left"><div class="tt-dataset-destinations__item__left__city">{{name}}</div><div class="tt-dataset-destinations__item__left__country">{{parent_name}}</div></div></div>'
        : '<div class="tt-dataset-destinations__item"><div class="tt-dataset-destinations__item__left"><div class="tt-dataset-destinations__item__left__city">{{name}}</div><div class="tt-dataset-destinations__item__left__country">{{parent_name}}</div></div><div class="tt-dataset-destinations__item__right"><div class="tt-dataset-destinations__item__right__type">{{destination_type}}</div><div class="tt-dataset-destinations__item__right__number">{{number_tours}} ' +
          i18n.lbl_tours +
          "</div></div></div>";
  $("#" + a + "_destination")
    .typeahead(
      { minLength: 2, highlight: !0, hint: !0, autoselect: !0 },
      {
        name: "destinations",
        displayKey: "name",
        source: t.ttAdapter(),
        templates: { suggestion: Handlebars.compile(i) },
      }
    )
    .on("typeahead:selected", function (e, t) {
      "hotel" == a
        ? null != t.is_hotel
          ? ($("#" + a + "_destination_id").val(""),
            $("#hotel_search_id").val(t.id))
          : ($("#" + a + "_destination_id").val(t.id),
            $("#hotel_search_id").val(""))
        : $("#" + a + "_destination_id").val(t.id),
        $("#" + a + "_destination").blur(),
        $(":root").removeClass("state-html"),
        $(".search-form__content__form__destination__input").removeClass(
          "fixed"
        ),
        0 < $("#cruise_destination_url").length &&
          null != t.url &&
          $("#cruise_destination_url").val(t.url),
        "tour" == a && get_search_data(t),
        is_mobile_screen() &&
          ("mb_cruise" == a
            ? ($("#cruise_destination_id").val(t.id),
              $("#cruise_destination").val(t.name),
              $("#mb_cruise_destination").attr("value", t.name),
              add_clear_search("#cruise_destination_id"))
            : ($("#tour_destination_id").val(t.id),
              $("#tour_destination").val(t.name),
              $("#mb_tour_destination").attr("value", t.name),
              0 < $(".overview_number_name").length &&
                $(".overview_number_name").html(
                  $("#mb_tour_destination").val()
                )),
          $("#bgr_tour_destination").hide().removeClass("in"));
    })
    .on("typeahead:autocompleted", function (e, t) {
      $(".tt-dataset-destinations").append('<span class="arrow"></span>'),
        $(".tt-dataset-destination .tt-suggestions .tt-suggestion")
          .first()
          .addClass("tt-cursor");
    })
    .on("keyup", function (e) {
      13 != e.keyCode &&
        ($("#" + a + "_destination").popover("destroy"),
        $("#" + a + "_destination").removeClass("input-error"),
        $("#" + a + "_destination_id").val(""),
        "hotel" == a && $("#hotel_search_id").val(""),
        0 < $("#cruise_destination_url").length) &&
        $("#cruise_destination_url").val("");
    });
}
function get_search_data(e, t) {
  var a = "",
    t =
      ((t = "" != t && null != t ? t : !1) &&
        (a = $("#duration").find(":selected").val()),
      e.destination_type),
    e = e.id,
    i = $("#tour_duration_json").val();
  if (
    ("" != i &&
      null != t &&
      null != i &&
      ($("#duration").find("option").not(":first").remove(),
      (i = JSON.parse(i)),
      jQuery.each(i, function (e, t) {
        -1 == e &&
          ("" != a && a == t
            ? $("#duration").append(
                $("<option>", { value: t, text: t, selected: !0 })
              )
            : $("#duration").append($("<option>", { value: t, text: t })));
      }),
      jQuery.each(i, function (e, t) {
        -1 != e &&
          ("" != a && a == t
            ? $("#duration").append(
                $("<option>", { value: t, text: t, selected: !0 })
              )
            : $("#duration").append($("<option>", { value: t, text: t })));
      })),
    "Country" == t || "3" == t)
  ) {
    $(".filter_duration").removeClass("d-none");
    for (var n = -1; n < 5; n++) $(".filter_duration_" + n).addClass("d-none");
    $(".filter_duration_5").addClass("css-border");
  } else if ("City" == t || "4" == t) {
    if (798 != e) {
      $("#duration option").each(function (e) {
        4 < e && $(this).remove();
      }),
        $(".filter_duration").removeClass("d-none css-border");
      for (n = 5; n < 15; n++) $(".filter_duration_" + n).addClass("d-none");
    }
  } else if (null != t) {
    $("#duration option").each(function (e) {
      4 == e && $(this).remove(), 6 == e && $(this).remove();
    }),
      $(".filter_duration").removeClass("d-none css-border"),
      $(".filter_duration_4").addClass("d-none"),
      $(".filter_duration_6").addClass("d-none");
    for (n = 9; n < 15; n++) $(".filter_duration_" + n).addClass("d-none");
  }
}
function add_clear_search(e) {
  var t,
    a = window.matchMedia("(max-width: 767px)").matches;
  0 === $(e).parent().parent().find(".search-choice-close").length &&
    ((t = $(
      '<span class="glyphicon glyphicon-remove search-choice-close"></span>'
    )),
    (0 == $(e).parent().parent().find(".twitter-typeahead").length
      ? $(e)
      : $(e).parent().parent().find(".twitter-typeahead")
    )
      .parent()
      .append(t),
    t.click(function () {
      clear_search(e), a && $("#bgr_tour_destination").show().addClass("in");
    }));
}
function clear_search(e) {
  $(e).val(""),
    $(e).focus(),
    $(e).typeahead("val", ""),
    $(e).parent().parent().find(".search-choice-close").remove();
}
function validate_search(e, t, a) {
  ("" != a && null != a) || (a = "tour");
  var i = $(e + "_id").val(),
    n = $("#hotel_search_id").val();
  return (
    ("hotel" == a ? "" != i || "" != n : "tour" != a || "" != i) ||
    ($(e).addClass("input-error"),
    set_popover(e, "manual"),
    $(e).popover("show"),
    $(e).focus(),
    !1)
  );
}
function alert_travel_start_date(e, t = !0) {
  var a = !1;
  return (
    str_to_date($(e).val()) <=
      str_to_date(
        date_to_str(
          0 < $("#bp_date").length && "" != $("#bp_date").val()
            ? new Date($("#bp_date").val())
            : new Date()
        )
      ) && (t && alert(i18n.search_alert_date), (a = !0)),
    a
  );
}
function get_current_tour_search() {
  $.getJSON("/get_lasted_tour_search", function (e) {
    var t, a, i, n, o, r;
    null != e.destination &&
      (0 < $(".overview_number_name").length && !is_mobile_screen()
        ? $(".overview_number_name").html($("#tour_destination").val())
        : $(".overview_number_name").html($("#mb_tour_destination").val()),
      $(".overview_number_duration").html($(".duration-form").html()),
      "" != (t = null != e.travel_styles ? e.travel_styles : new Array()) &&
        $('.filter_travel_styles input[type="radio"]').each(function () {
          var e;
          t == $(this).val() &&
            "" != (e = $.trim($(this).parent().parent().text())) &&
            select_value_popup(t, e, ".travel_styles-form");
        }),
      ((o = []).id = e.destination_id),
      (o.destination_type = e.destination_type),
      (a = null != e.duration ? e.duration : ""),
      $('#duration option[value="' + a + '"]').prop("selected", !0),
      "" != a &&
        $('.filter_duration input[type="radio"]').each(function () {
          var e = $('.duration-form-input[name="duration"]').val();
          a != $(this).val() ||
            "" != e ||
            ($(this).parent().parent().hasClass("d-none") &&
              "1" != $("#is_cruise_tour").val()) ||
            select_value_popup(a, a, ".duration-form");
        }),
      (i = $("#tour_type option[value='']").text()),
      $("#tour_type").find("option").remove(),
      (n = o.destination_type),
      void 0 === (o = o.id) &&
        ((o = $("#tour_destination").attr("data-id")),
        (n = $("#tour_destination").attr("data-type"))),
      $.ajax({
        url: "get-tour-types",
        type: "POST",
        dataType: "json",
        data: { id: o, type: n },
        success: function (t) {
          "" != t &&
            ($("#tour_type").find("option").remove(),
            $("#tour_type").append('<option value="">' + i + "</option>"),
            $.each(t, function (e) {
              $("#tour_type").append(
                '<option value="' + t[e].id + '">' + t[e].name + "</option>"
              );
            }));
        },
      }),
      (o = null != e.group_type ? e.group_type : ""),
      $('#group_type option[value="' + o + '"]').prop("selected", !0),
      (r = null != e.budgets ? e.budgets : new Array()),
      $(".-budgets").each(function () {
        var e = $(this).val();
        -1 != r.indexOf(e) && $(this).prop("checked", !0);
      })),
      null != e.departure_date &&
        set_current_selected_date(
          "#departure_day",
          "#departure_month",
          "#departure_date",
          [],
          e.departure_date
        );
  });
}
function show_loading_data(e, t, a) {
  null == e && (e = !0), (null != a && "" != a) || (a = i18n.loading);
  a =
    '<div class="bpt-loading"><div class="bpt-loading-content text-center"><span class="spinner"></span><span class="ico-loading text-center"></span><br/><span class="l-label">BEST PRICE GUARANTEE</span><br/><span class="l-title">We‛ll match any price on the web, or refund the difference</span><br/></div></div><div class="bpt-loading-bgr"></div>';
  e
    ? (null == t || "" == t ? $("body") : $(t)).append(a)
    : ($(".bpt-loading").remove(), $(".bpt-loading-bgr").remove());
}
function load_arrow_offer(e, a) {
  $(e).each(function () {
    var e = this,
      t = 0;
    a
      ? ($(e)
          .find(".item-offer")
          .each(function () {
            $(this).height() > t && (t = parseInt($(this).height(), 10));
          }),
        $(e)
          .find(".item-offer")
          .css("height", t + 10 + "px"))
      : (t = parseInt($(e).find(".item-offer").height(), 10)),
      0 < t &&
        ((t = (t + 10) / 2),
        $(e)
          .find(".item-offer-arrow-before")
          .css("border-width", t + "px 16px"),
        $(e)
          .find(".item-offer-arrow-after")
          .css("border-width", t + "px 15px"));
  });
}
function getShowLinkText(e) {
  return -1 < e.indexOf(i18n.read_more)
    ? i18n.read_less + ' <span class="glyphicon glyphicon-triangle-top"></span>'
    : i18n.read_more +
        ' <span class="glyphicon glyphicon-triangle-bottom"></span>';
}
function reset_video_size(e, t) {
  $(".owl-item[data-video]").each(function () {
    var e = $(this).find(".owl-video").attr("data-bg");
    is_mobile_screen() &&
      (e = $(this).find(".owl-video").attr("data-src-mobile")),
      $(this)
        .find(".owl-video-tn")
        .css("background-image", "url(" + e + ")");
  });
}
function load_more_cruise_tour_items(n, o) {
  $(o).click(function (e) {
    e.preventDefault();
    var t = $(o).attr("data-limit"),
      e = (5 != t && (t = 10), $(this).attr("data-link")),
      a = $(o).attr("data-offset"),
      i = $(this).data();
    (i.offset = a),
      show_loading_data(),
      $.ajax({
        url: e,
        type: "POST",
        data: { data: i },
        success: function (e) {
          show_loading_data(!1),
            "" != e
              ? ($(n + "_btn").length && $(n + "_btn").remove(),
                $(n).append(e),
                (a = parseInt(a) + parseInt(t)),
                $(o).attr("data-offset", a),
                set_popover(".what-included"))
              : $(o).remove();
        },
        error: function (e, t, a) {
          show_loading_data(!1);
        },
      });
  });
}
function show_review_tab() {
  var e;
  is_mobile_screen()
    ? ($(".tab-customer-reviews").click(), go_position(".tab-customer-reviews"))
    : 0 < $(".tab-customer-reviews").length
    ? ((e = 0 < $("#h_tab_reviews").length ? 40 : 0),
      $("html, body").animate(
        { scrollTop: $(".tab-customer-reviews").offset().top - 50 - e },
        "fast"
      ))
    : $("#tab_reviews").click();
}
function see_overview(e, t, a, i, n) {
  var o =
      '<div class="modal fade" id="service_overview" tabindex="-1" role="dialog" aria-labelledby="see_more_deal_title" aria-hidden="true"><div class="modal-dialog modal-lg"><div class="modal-content"><div class="modal-header" id="service_overview_header"></div><div class="modal-body" id="service_overview_cnt"></div><div class="modal-footer"><button type="button" class="btn btn-blue btn-sm" data-dismiss="modal">' +
      i18n.close +
      "</button></div></div></div></div>",
    o =
      (0 < $("#service_overview").length || $("body").append(o),
      '<button type="button" class="close" data-dismiss="modal" aria-label="Close"><span aria-hidden="true"><span class="glyphicon glyphicon-remove"></span></span></button>'),
    a =
      ("" != a &&
        null != a &&
        (o = o + '<h2 class="text-highlight margin-bottom-0">' + a + "</h2>"),
      $("#service_overview_header").html(o),
      $("#service_overview_cnt").html(""),
      $("#service_overview").modal(),
      "");
  "tour" == t && (a = "/ajax/Tour_Ajax/see_overview/"),
    "cruise" == t && (a = "/ajax/Cruise_Ajax/see_overview/"),
    "hotel" == t && (a = "/ajax/Hotel_Ajax/see_overview/"),
    "" !=
      (a = "destination" == t ? "/ajax/Destination_Ajax/see_overview/" : a) &&
      (show_loading_data(!0, "#service_overview_cnt"),
      $.ajax({
        url: a,
        type: "POST",
        cache: !0,
        dataType: "json",
        data: { url_title: e },
        success: function (e) {
          $("#service_overview_header h2").html(e.title),
            $("#service_overview_cnt").html(e.content),
            show_loading_data(!1);
        },
      }));
}
function load_sale_support_image() {
  $.ajax({
    url: "load_sale_support_image",
    type: "POST",
    success: function (e) {
      "" != e && $("#img_support_home").attr("src", e);
    },
  });
}
function get_cabin_arrangements(e) {
  null == e && (e = !1);
  var t,
    a,
    i = $("#arrange_tour_id").val(),
    n =
      ((a =
        0 < $("#cb_tours").length
          ? ((t = $("input[name=tour_id]").val()), 0)
          : ((t = i), 1)),
      $("#adults_" + i).val()),
    o = $("#children_" + i).val(),
    r = $("#infants_" + i).val(),
    s = $("#tour_date_" + i).val();
  $.ajax({
    url: "get-cabin-arrangements.html",
    type: "GET",
    data: {
      id: i,
      tour_id: t,
      adults: n,
      children: o,
      infants: r,
      tour_date: s,
      is_change_cabin: e,
      is_tour: a,
    },
    success: function (e) {
      $("#re_arrange_cabin_area_" + i).html(e);
    },
  });
}
function send_email_check_price(e, t) {
  var a = $("#quick_full_name_" + e).val(),
    i = $("#quick_itinerary_" + e).val(),
    n = $("#quick_email_address_" + e).val(),
    o = $("#quick_date_" + e).val(),
    r = $("#quick_group_size_" + e).val(),
    s = $("#quick_phone_number_" + e).val();
  return "" == a
    ? ($("#quick_full_name_" + e).addClass("bpv-input-warning"), !1)
    : ($("#quick_full_name_" + e).removeClass("bpv-input-warning"),
      "" == i
        ? ($("#quick_itinerary_" + e).addClass("bpv-input-warning"), !1)
        : ($("#quick_itinerary_" + e).removeClass("bpv-input-warning"),
          "" == n
            ? ($("#quick_email_address_" + e).addClass("bpv-input-warning"), !1)
            : ($("#quick_email_address_" + e).removeClass("bpv-input-warning"),
              "" == o
                ? ($("#quick_date_" + e).addClass("bpv-input-warning"), !1)
                : ($("#quick_date_" + e).removeClass("bpv-input-warning"),
                  "" == s
                    ? ($("#quick_phone_number_" + e).addClass(
                        "bpv-input-warning"
                      ),
                      !1)
                    : ($("#quick_phone_number_" + e).removeClass(
                        "bpv-input-warning"
                      ),
                      "" == r || isNaN(r)
                        ? ($("#quick_group_size_" + e).addClass(
                            "bpv-input-warning"
                          ),
                          !1)
                        : ($("#quick_group_size_" + e).removeClass(
                            "bpv-input-warning"
                          ),
                          void $.ajax({
                            url: "send-email-check-price.html",
                            type: "POST",
                            data: {
                              full_name: a,
                              itinerary: i,
                              email: n,
                              date: o,
                              phone: s,
                              group_size: r,
                              bp_xs_id: $("#bp_xs_id").val(),
                            },
                            success: function (e) {
                              "" != e &&
                                $(
                                  ".quick-contact-modal-" + t + " .close"
                                ).click();
                            },
                          })))))));
}
function init_flash_sale_time() {
  $(".flash-sale").each(function () {
    var e = $(this).attr("data-id"),
      t = $(this).attr("data-time-current"),
      a = $(this).attr("data-time-to");
    "" != e && "" != a && "" != t && show_countdown_deals(e, t, a);
  });
}
function show_countdown_deals(n, o, e) {
  var r = new Date(e).getTime(),
    s = 0;
  setInterval(function () {
    var e = new Date(o).getTime(),
      e = r - e - 1e3 * s,
      t =
        (Math.floor(e / 864e5),
        0 <= (t = Math.floor((e % 864e5) / 36e5)) && t <= 9 ? "0" + t : t),
      a = 0 <= (a = Math.floor((e % 36e5) / 6e4)) && a <= 9 ? "0" + a : a,
      i = 0 <= (i = Math.floor((e % 6e4) / 1e3)) && i <= 9 ? "0" + i : i;
    0 < e
      ? ($(".tour-hh-" + n).html(t),
        $(".tour-mm-" + n).html(a),
        $(".tour-ss-" + n).html(i),
        $(".flash-sale-" + n).show())
      : $(".flash-sale-" + n).hide(),
      (s += 1);
  }, 1e3);
}
function sort_list_cruise() {
  var l = $("#filter_list").val();
  setTimeout(function () {
    var t = new Array();
    $(".list-sort-cruises .item").each(function () {
      $(this).removeClass("item-more-m hide-mobile"),
        $(this).removeClass("item-more hide");
      var e = $(this);
      t.push(e);
    });
    for (var e = t.length - 1; 0 <= e; e--)
      for (var a = 1; a <= e; a++) {
        var i,
          n = 0,
          o = 0;
        "default" == l
          ? ((n = $(t[a - 1]).attr("data-default")),
            (o = $(t[a]).attr("data-default")),
            (n = parseInt(n)),
            (o = parseInt(o)))
          : "review" == l
          ? ((n = $(t[a - 1]).attr("data-review")),
            (o = $(t[a]).attr("data-review")),
            (n = parseFloat(n)),
            (o = parseFloat(o)),
            (n = 0 == n ? parseFloat(0) : n),
            (o = 0 == o ? parseFloat(0) : o))
          : "price_low_hight" == l
          ? ((n =
              0 == (n = $(t[a - 1]).attr("data-price")) || "NaN" == n || "" == n
                ? 1e5
                : n),
            (o =
              0 == (o = $(t[a]).attr("data-price")) || "NaN" == o || "" == o
                ? 1e5
                : o),
            (n = parseFloat(n)),
            (o = parseFloat(o)))
          : "price_hight_low" == l &&
            ((n =
              0 == (n = $(t[a - 1]).attr("data-price")) || "NaN" == n || "" == n
                ? 0
                : n),
            (o =
              0 == (o = $(t[a]).attr("data-price")) || "NaN" == o || "" == o
                ? 0
                : o),
            (n = parseFloat(n)),
            (o = parseFloat(o))),
          "price_low_hight" == l || "default" == l
            ? o < n && ((i = t[a - 1]), (t[a - 1] = t[a]), (t[a] = i))
            : n < o && ((i = t[a - 1]), (t[a - 1] = t[a]), (t[a] = i));
      }
    for (var r = "", e = 0; e < t.length; e++) {
      var s = $(t[e]).clone();
      $(s).wrap("<div>"),
        2 < e && $(s).addClass("item-more-m hide-mobile"),
        5 < e && $(s).addClass("item-more hide"),
        0 == e
          ? (r += '<div class="row top-deals">')
          : e % 3 == 0 && (r += '</div><div class="row top-deals">'),
        (r += $(s).parent().html()),
        e == t.length - 1 && (r += "</div>");
    }
    $(".list-sort-cruises").html(r);
  }, 50);
}
function send_question(e) {
  var t = $("#page_question_id").val();
  if (1 == e) {
    var a = $("#question_full_name").val(),
      i = $("#question_email").val(),
      n = $("#question_content").val(),
      o = {
        full_name: a,
        email: i,
        content: n,
        des_id: $("#quest_des_id").val(),
        type_id: $("#quest_type_id").val(),
        page: t,
        is_question: e,
      };
    if ("" == a)
      return $("#question_full_name").addClass("bpv-input-warning"), !1;
    if (($("#question_full_name").removeClass("bpv-input-warning"), "" == i))
      return $("#question_email").addClass("bpv-input-warning"), !1;
    if (($("#question_email").removeClass("bpv-input-warning"), "" == n))
      return $("#question_content").addClass("bpv-input-warning"), !1;
    $("#question_content").removeClass("bpv-input-warning");
  } else
    var t = $("#question_id").val(),
      a = $("#answer_content").val(),
      r = {
        is_question: e,
        full_name: $("#answer_full_name").val(),
        email: $("#answer_email").val(),
        question_id: t,
        content: a,
      };
  i = 1 == e ? o : r;
  (i.bp_xs_id = $("#bp_xs_id").val()),
    $.ajax({
      url: "/send-question",
      type: "POST",
      data: i,
      success: function (e) {
        1 == e &&
          ($("#questions_modal .modal-body .content").addClass("hidden"),
          $("#questions_modal .modal-body .notification").removeClass("hidden"),
          $("#answer_modal .modal-body .content").addClass("hidden"),
          $("#answer_modal .modal-body .notification").removeClass("hidden"),
          setTimeout(function () {
            $("#answer_modal").modal("hide");
          }, 2e3));
      },
    });
}
function set_question_modal() {
  $(document).ready(function () {
    $("#questions_modal").on("show.bs.modal", function () {
      $("#questions_modal .modal-body .content").removeClass("hidden"),
        $("#questions_modal .modal-body .notification").addClass("hidden");
    }),
      $("#answer_modal").on("show.bs.modal", function () {
        $("#answer_modal .modal-body .content").removeClass("hidden"),
          $("#answer_modal .modal-body .notification").addClass("hidden");
      });
  });
}
function show_more_questions() {
  var e = $("#quest_des_id").val(),
    t = $("#quest_type_id").val(),
    a = $("#page_question_id").val();
  $.ajax({
    url: "/show-more-questions",
    type: "POST",
    data: { des_id: e, type_id: t, page: a },
    success: function (e) {
      "" != e &&
        ($(".question__list").html(e),
        $("#btn_more_question").hide(),
        text_review(),
        show_reply(),
        show_reply_a(),
        $(".input-reply").each(function (e) {
          1 === e && $(this).remove();
        }));
    },
  });
}
function init_faq_tab() {
  $("#faq_accordion").length &&
    ($("#faq_accordion").on("show.bs.collapse", function (e) {
      $(e.target).parent().addClass("panel-active");
    }),
    $("#faq_accordion").on("hidden.bs.collapse", function (e) {
      $(e.target).parent().removeClass("panel-active");
    }));
}
function show_more_item(i, n) {
  var o = is_mobile_screen() ? " .item-mobile-hidden" : " .item-desktop-hidden";
  $(document).ready(function () {
    var e,
      t,
      a = $(i).parents("." + n);
    0 < $(a).find(".btn-replace").length &&
      ($(a).find(".btn-more").addClass("hidden"),
      $(a).find(".btn-more").removeClass("visible-xs"),
      $(a).find(".btn-replace").removeClass("hidden"),
      $(a).find(".btn-replace").removeClass("hidden-xs")),
      0 < $(i).length &&
        ((e =
          $(i).data("text-more") +
          '<i class="glyphicon glyphicon-menu-down margin-left-10"></i>'),
        (t =
          $(i).data("text-less") +
          '<i class="glyphicon glyphicon-menu-up margin-left-10"></i>'),
        1 == $(i).attr("data-show")
          ? ($(i).attr("data-show", 0),
            $(i).html(t),
            0 < $(a).find(o).length && $(a).find(o).show(),
            0 < $(a).find(".item-hidden").length &&
              $(a).find(".item-hidden").show())
          : ($(i).attr("data-show", 1),
            $(i).html(e),
            0 < $(a).find(o).length && $(a).find(o).hide(),
            0 < $(a).find(".item-hidden").length &&
              $(a).find(".item-hidden").hide()));
  });
}
function show_reply() {
  $(document).ready(function () {
    $(".a-reply").click(function () {
      $(".row-reply .a-vote").show(),
        $(".row-reply .a-reply").show(),
        $(".input-reply").insertAfter(
          $(this).parents(".item-q-a").find(".q-a-content").last()
        ),
        $(".input-reply").show(),
        (q_a_user_name = $(this)
          .parents(".item-q-a .q-a-content")
          .attr("data-user-name")),
        (question_id = $(this).parents(".item").attr("data-question-id")),
        $(".input-reply .text-reply").val("@" + q_a_user_name + ": "),
        $(".input-reply .text-reply").focus(),
        $("#answer_modal #question_id").val(question_id);
    });
  });
}
function show_reply_a() {
  $(".question__item__question .a-reply").click(function () {
    var e = $(this).attr("data-id");
    $(".question__item__answer").hide(), $("." + e).show();
  });
}
function text_review() {
  $(".text-q-review").each(function () {
    var e = $(this).attr("data-text");
    $(this).html(e.slice(0, 1));
  });
}
function vote_answer(t) {
  $.ajax({
    url: "/vote-answer",
    type: "POST",
    data: { answer_id: t },
    success: function (e) {
      -1 == e
        ? alert("Voted")
        : 0 != e &&
          ($(".answer-" + t + " .a-vote").html(
            '<svg class="margin-right-4" width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.0001 5H9.79112L10.6334 2.47475C10.7849 2.01875 10.7084 1.51325 10.4271 1.12325C10.1459 0.73325 9.68987 0.5 9.20912 0.5H8.00012C7.77737 0.5 7.56662 0.599 7.42337 0.77L3.89837 5H2.00012C1.17287 5 0.500122 5.67275 0.500122 6.5V13.25C0.500122 14.0773 1.17287 14.75 2.00012 14.75H11.9804C12.2855 14.749 12.5832 14.6554 12.834 14.4816C13.0849 14.3077 13.277 14.0619 13.3851 13.7765L15.4529 8.26325C15.4843 8.17904 15.5003 8.08987 15.5001 8V6.5C15.5001 5.67275 14.8274 5 14.0001 5ZM2.00012 6.5H3.50012V13.25H2.00012V6.5ZM14.0001 7.86425L11.9804 13.25H5.00012V6.0215L8.35112 2H9.21062L8.03912 5.51225C8.00109 5.62499 7.99048 5.74517 8.00818 5.86282C8.02587 5.98048 8.07136 6.09222 8.14087 6.18878C8.21038 6.28535 8.3019 6.36395 8.40786 6.41807C8.51381 6.4722 8.63114 6.50028 8.75012 6.5H14.0001V7.86425Z" fill="black"></path></svg>' +
              e
          ),
          $(".answer-" + t + " .a-vote").attr("onclick", ""),
          $(".answer-" + t + " .a-vote").addClass("voted"),
          $(".input-reply").hide());
    },
  });
}
function init_mapbox(e) {
  null == e && (e = "map");
  var t = $("#" + e).data("latitude"),
    a = $("#" + e).data("longitude"),
    i = $("#" + e).data("zoom"),
    e =
      ((0 !== i && null != i && "" !== i) || (i = 10),
      (mapboxgl.accessToken =
        "pk.eyJ1IjoiY3VvbmdsZCIsImEiOiJja2NtdGZqbDkwNG5zMnRtcXNnaWdoc3AzIn0.xjMSKu3wZb4vT8FpUh4FyA"),
      new mapboxgl.Map({
        container: e,
        style: "mapbox://styles/mapbox/streets-v11",
        center: [a, t],
        zoom: i,
      })),
    i = new mapboxgl.Marker({ color: "#f33e33" });
  i.setLngLat([a, t]),
    i.addTo(e),
    e.addControl(new mapboxgl.NavigationControl()),
    e.addControl(new mapboxgl.FullscreenControl());
}
function update_table_of_content_href() {
  var i = (i = $(location).attr("href")).split("#")[0];
  $(".table-of-contents a").each(function (e, t) {
    var a = $(t).attr("href"),
      a = i + a;
    $(t).attr("href", a);
  });
}
function init_lazyload_youtube() {
  if (0 < $(".youtube-content .youtube").length) {
    for (
      var e = document.querySelectorAll(".youtube-content .youtube"), t = 0;
      t < e.length;
      t++
    ) {
      var a = "",
        i = e[t].dataset.img,
        n =
          ((null != i && "" != i) ||
            ((a = " img-default"),
            (i =
              "https://img.youtube.com/vi/" +
              e[t].dataset.embed +
              "/sddefault.jpg")),
          new Image()),
        o = (n.setAttribute("src", ""), e[t].dataset.height),
        o =
          (null != o &&
            "" != o &&
            (n.setAttribute("height", o), n.setAttribute("data-height", o)),
          e[t].dataset.width),
        o =
          (null != o &&
            "" != o &&
            (n.setAttribute("width", o), n.setAttribute("data-width", o)),
          e[t].dataset.embed),
        o =
          (null != o &&
            "" != o &&
            (n.setAttribute("embed", o), n.setAttribute("data-embed", o)),
          e[t].dataset.id),
        o =
          (null != o && "" != o && n.setAttribute("data-id", o),
          e[t].dataset.alt);
      null != o && "" != o
        ? n.setAttribute("alt", o)
        : n.setAttribute("alt", "Video Youtube"),
        n.setAttribute("data-src", i),
        n.setAttribute("class", "lazy-images img-responsive" + a),
        n.addEventListener("load", void e[t].appendChild(n));
    }
    for (t = 0; t < e.length; t++)
      e[t].addEventListener("click", function () {
        var e = this.dataset.id,
          t = this.dataset.width,
          a = this.dataset.height;
        loadVideoYouTube(e, this.dataset.embed, a, t);
      });
  }
}
function loadVideoYouTube(e, t, a, i) {
  var n = document.createElement("script"),
    o =
      ((n.src = "https://www.youtube.com/iframe_api"),
      document.getElementsByTagName("script")[0]);
  o.parentNode.insertBefore(n, o),
    void 0 !== window.YT
      ? createPlayerVideo(e, t, a, i)
      : setTimeout(loadVideoYouTube, 500, e, t, a, i);
}
function onYouTubeIframeAPIReady() {
  window.addEventListener("click", function (e) {
    var e = $(e.target),
      t = e.attr("data-height"),
      a = e.attr("data-width");
    createPlayerVideo(e.attr("data-id"), e.attr("data-embed"), t, a);
  });
}
function createPlayerVideo(e, t, a, i) {
  player = new YT.Player(e, {
    height: a,
    width: i,
    autoplay: 1,
    videoId: t,
    playerVars: { playsinline: 1 },
    events: { onReady: onPlayerReady },
  });
}
function onPlayerReady(e) {
  e.target.playVideo();
}
function read_more(e) {
  $("#" + e + "_short").hide(), $("#" + e + "_full").show();
}
function read_less(e) {
  $("#" + e + "_short").show(),
    $("#" + e + "_full").hide(),
    $([document.documentElement, document.body]).animate(
      { scrollTop: $("#" + e + "_short").offset().top - 100 },
      500
    );
}
function init_input_plus_minus(t) {
  null != t && "" != t ? (t += " ") : (t = ""),
    $(t + ".btn-number").click(function (e) {
      e.preventDefault(),
        (fieldName = $(this).attr("data-field")),
        (type = $(this).attr("data-type"));
      var e = $("." + fieldName),
        t = parseInt(e.val());
      isNaN(t)
        ? e.val(0)
        : "minus" == type
        ? (t > e.attr("min") &&
            (e.val(t - 1).change(), $("." + fieldName + "_txt").text(t - 1)),
          parseInt(e.val()) == e.attr("min") && $(this).attr("disabled", !0))
        : "plus" == type &&
          (t < e.attr("max") &&
            (e.val(t + 1).change(), $("." + fieldName + "_txt").text(t + 1)),
          parseInt(e.val()) == e.attr("max")) &&
          $(this).attr("disabled", !0);
    }),
    $(t + ".input-number").focusin(function () {
      $(this).data("oldValue", $(this).val());
    }),
    $(t + ".input-number").change(function () {
      (minValue = parseInt($(this).attr("min"))),
        (maxValue = parseInt($(this).attr("max"))),
        (valueCurrent = parseInt($(this).val()));
      var e = $(this).attr("data-name");
      valueCurrent >= minValue
        ? $(
            t + ".btn-number[data-type='minus'][data-field='" + e + "']"
          ).removeAttr("disabled")
        : (alert("Sorry, the minimum value was reached"),
          $(this).val($(this).data("oldValue"))),
        valueCurrent <= maxValue
          ? $(
              t + ".btn-number[data-type='plus'][data-field='" + e + "']"
            ).removeAttr("disabled")
          : (alert("Sorry, the maximum value was reached"),
            $(this).val($(this).data("oldValue")));
    }),
    $(t + ".input-number").keydown(function (e) {
      -1 !== $.inArray(e.keyCode, [46, 8, 9, 27, 13, 190]) ||
        (65 == e.keyCode && !0 === e.ctrlKey) ||
        (35 <= e.keyCode && e.keyCode <= 39) ||
        ((e.shiftKey || e.keyCode < 48 || 57 < e.keyCode) &&
          (e.keyCode < 96 || 105 < e.keyCode) &&
          e.preventDefault());
    });
}
function select_value_popup(e, t, a) {
  $(a).text(t);
  var i,
    t = $(a).attr("data-target");
  is_mobile_screen()
    ? ((i = $(a).attr("data-class")), $("." + i).modal("hide"))
    : $(a).popover("hide"),
    $(t).find("input").removeAttr("checked"),
    $(a + e.replace(/ /g, "")).attr("checked", "checked"),
    $(a + "-input").val(e),
    $(a + e).attr("checked", "checked"),
    $(".overview_number_duration").html($(".duration-form").html()),
    $(".overview_number_type").html($(".travel_styles-form").html());
}
function show_popover(t, a, i) {
  setTimeout(function () {
    void 0 !== i &&
      ($(".modal-search-form .popover-content .filter_row").remove(),
      $(".modal-search-form_1 .popover-content .filter_row").remove(),
      (e = $("#" + i).html()),
      $(".modal-search-form .popover-content").append(e),
      $(".modal-search-form_1 .popover-content").append(e));
    var e = $('input[name="' + a + '"]').val();
    $(t + e.replace(/ /g, "")).attr("checked", "checked");
  });
}
function quick_contact_modal(e, t, a) {
  var i = "#modal_quick_contact_" + e + t;
  $.ajax({
    url: "/quick-contact-modal",
    type: "POST",
    data: { id: e, type: a, key: t },
    success: function (e) {
      $("body").append(e), $(i).modal(), init_datepicker_ui();
    },
  });
}
function init_mega_menu() {
  var t;
  is_mobile_screen() &&
    ((t = ""),
    $(".mnu-level-1").click(function (e) {
      (t = $(this).attr("id")),
        setTimeout(() => {
          $(".nav-tabs li").hasClass("open") ||
            $(".mnu-level-1").removeClass("active-lv1");
        }, 100),
        $(".mnu-level-1").removeClass("active-lv1"),
        $("#" + t).toggleClass("active-lv1");
    }),
    $(".mega-item-menu label").click(function () {
      $(`.${t}.header-mega-menu-new .tab-pane`).removeClass("active"),
        $(`.${t}.header-mega-menu-new .nav-stacked li`).removeClass("active"),
        $(`.${t}.header-mega-menu-new .tab-content`).css("display", "none"),
        $(".visible-xs hr").css("display", "block");
    }),
    $(".header-mega-menu-new .nav-stacked li .tab-menu").click(function () {
      $(`.${t} .tab-content`).css("display", "block"),
        $(".visible-xs hr").css("display", "none");
    }),
    $("#headerTop").append("<div id='clickOutsideMenu'></div>"),
    $("#clickOutsideMenu").click(function () {
      $(":root").toggleClass("state-sidebar"),
        $(".header-top-menu").removeClass("open-search"),
        $(".box-search-header").css("display", "block");
    }));
}
function init_mega_menu_mobile() {
  0 < $(".mega-menu .item-mobile").length &&
    $(".mega-menu .item-mobile .tab-menu-mobile").click(function () {
      var e = $(this).attr("id");
      $("." + e).toggleClass("item-show"),
        $(".nav-mobile #" + e).toggleClass("tab-show");
    });
}
function is_bot() {
  for (
    var e = window.navigator.userAgent,
      t = [
        "googlebot",
        "bingbot",
        "mediapartners-google",
        "lighthouse",
        "insights",
      ],
      a = 0,
      i = 0;
    i < t.length;
    i++
  )
    if (-1 !== e.toLowerCase().indexOf(t[i].toLowerCase())) {
      a = 1;
      break;
    }
  return 1 == a;
}
function check_custom_select_open() {
  $(".custom-select").prop("open") &&
    ($(".custom-select").append($("<div class='bgr-cabin-mobile'></div>")),
    $("body").addClass("body-hide-scroll-1"));
}
function custom_select() {
  0 < $(".custom-select").length &&
    (is_mobile_screen() &&
      ($(".custom-select").click(function (e) {
        var t = $(".bgr-cabin-mobile");
        (!t.is(e.target) && 0 === t.has(e.target).length) ||
          ($(".bgr-cabin-mobile").remove(),
          $("body").removeClass("body-hide-scroll-1"),
          $(".custom-select").removeAttr("open"));
      }),
      $("#cb_tours").click(function (e) {
        setTimeout(() => {
          check_custom_select_open();
        }, 100);
      })),
    $(".list-ul-cabin li label").click(function (e) {
      var t = $(this).attr("for");
      is_mobile_screen() &&
        ($(".bgr-cabin-mobile").remove(),
        $("body").removeClass("body-hide-scroll-1")),
        $(".label-n").removeClass("active"),
        $(this).addClass("active"),
        $(".custom-select").removeAttr("open"),
        $(".radios input").removeAttr("checked"),
        $("#" + t).attr("checked", "checked"),
        is_mobile_screen() ||
          setTimeout(() => {
            $(".bpv-date-input").focus();
          }, 100);
    }));
}
function get_countdown_timer(e, n) {
  var o = $("#" + n).attr("data-date") - e,
    r = setInterval(function () {
      var e = (o -= 1) % 60,
        t = (o - e) / 60,
        a = t % 60,
        t = (t - a) / 60,
        i = t % 24,
        t = (t - i) / 24;
      0 < t
        ? $("#" + n + " #deals_end_time").html(
            t + "d " + i + "h " + a + "m " + e + "s"
          )
        : $("#" + n + " #deals_end_time").html(i + "h " + a + "m " + e + "s"),
        o < 0 && clearInterval(r);
    }, 1e3);
}
(Loader.prototype = {
  require: function (e, t) {
    register.addLoader(this), (this.callback = t);
    for (var a = 0; a < e.length; a++)
      is_script_file(e[a])
        ? (this.resources.push(e[a]), this.writeScript(e[a]))
        : this.writeCSS(e[a]);
  },
  fireCallback: function () {
    if (!this.isFiredCallback) {
      for (var e = !0, t = 0; t < this.resources.length; t++)
        e = e && register.isLoaded(this.resources[t]);
      e &&
        "function" == typeof this.callback &&
        (this.callback.call(), (this.isFiredCallback = !0));
    }
  },
  writeCSS: function (e) {
    for (
      var t = '<link rel="stylesheet" type="text/css" href="' + e + '"/>',
        a = $("head")[0],
        i = $(a).children(),
        n = !1,
        o = 0;
      o < i.length;
      o++
    ) {
      var r = i[o];
      if ($(r).attr("href") == e) {
        n = !0;
        break;
      }
    }
    n || $(a).append(t);
  },
  writeScript: function (t) {
    register.isRegistered(t)
      ? register.isLoaded(t) && register.fireLoaderCallback()
      : (register.addResource(t),
        $.ajax({ url: t, dataType: "script", cache: !0 }).done(function (e) {
          register.setLoaded(t), register.fireLoaderCallback();
        }));
  },
}),
  (jQuery.fn.bpvToggle = function (i) {
    $(this).click(function (e) {
      e.preventDefault();
      var t = $(this).attr("data-target");
      if (0 == $(t).length) return !1;
      var a = this;
      $(t)
        .not(":animated")
        .slideToggle("slow", "swing", function () {
          "function" == typeof i && i.call(a, { id: t });
        });
    });
  }),
  (function (l) {
    l.fn.unveil = function (e, t) {
      var a,
        n = l(window),
        o = e || 0,
        i = 1 < window.devicePixelRatio ? "data-src-retina" : "data-src",
        r = this;
      function s() {
        var e = r.filter(function () {
          var e,
            t,
            a,
            i = l(this);
          if (!i.is(":hidden"))
            return (
              (t = (e = n.scrollTop()) + n.height()),
              (i = (a = i.offset().top) + i.height()),
              e - o <= i && a <= t + o
            );
        });
        (a = e.trigger("unveil")), (r = r.not(a));
      }
      return (
        this.one("unveil", function () {
          var e;
          (e = this.getAttribute(i) || this.getAttribute("data-src")) &&
            (this.setAttribute("src", e), "function" == typeof t) &&
            t.call(this);
        }),
        n.on("scroll.unveil resize.unveil lookup.unveil", s),
        s(),
        this
      );
    };
  })(window.jQuery || window.Zepto),
  (show_more = function () {
    $(".show-more a").each(function () {
      var e = $(this),
        t = e.parent().prev("div.text-content");
      t[0].clientHeight < t[0].scrollHeight - 1 ? e.show() : e.hide();
    }),
      $(".show-more a").on("click", function () {
        var e = $(this),
          t = e.parent().prev("div.text-content"),
          a = e.text();
        return t.toggleClass("full-text"), e.html(getShowLinkText(a)), !1;
      }),
      $(".btn-show-more").on("click", function () {
        var e = $(this),
          t = e.parent().prev("div.text-content");
        e.text();
        return (
          t.toggleClass("full-text"),
          $(this).hasClass("icon") && $(this).toggleClass("icon-menu-up"),
          !1
        );
      });
  }),
  (init_carousel = function (e, t, a, i, n) {
    return (
      ("" != t && null != t) || (t = 1),
      ("" != i && null != i) || (i = 0),
      ("" != n && null != n) || (n = 0),
      ("" != a && null != a) || 0 == a || (a = !0),
      $(e).owlCarousel({
        video: !0,
        onInitialized: function () {
          reset_video_size(e);
        },
        onResized: function () {
          reset_video_size(e);
        },
        onLoadedLazy: function (e) {
          var t;
          0 < $(".owl-cruise").length &&
            ((t = e.item.index + 2),
            $(".owl-cruise .owl-item").each(function (e) {
              e == t &&
                ($(this).addClass("active"),
                (e = $(this).find("img.owl-lazy")).css("opacity", "1"),
                e.attr("src", e.attr("data-src")));
            }));
        },
        navText: ['<i class="ico-left"></i>', '<i class="ico-right"></i>'],
        responsiveClass: !0,
        responsive: {
          0: { items: 1, nav: !0 },
          768: { items: 2, nav: !0 },
          1e3: { items: t, nav: !0 },
        },
        dotsEach: 4,
        loop: a,
        margin: i,
        stagePadding: n,
        lazyLoad: !0,
      }),
      $(".owl-carousel .owl-nav button.owl-prev").attr({
        title: "prev",
        role: "button",
      }),
      $(".owl-carousel .owl-nav button.owl-next").attr({
        title: "next",
        role: "button",
      }),
      $(e)
    );
  }),
  (init_carousel_stage_padding = function (e, t) {
    ("" != t && null != t) || (t = 0),
      $(e).owlCarousel({
        stagePadding: t,
        loop: !1,
        margin: 0,
        nav: !1,
        responsive: { 0: { items: 1 }, 600: { items: 3 }, 1e3: { items: 5 } },
      });
  }),
  set_question_modal(),
  $(function () {
    init_ui();
  }),
  (function () {
    "use strict";
    window.addEventListener(
      "load",
      function () {
        var e = document.getElementsByClassName("needs-validation");
        Array.prototype.filter.call(e, function (t) {
          t.addEventListener(
            "submit",
            function (e) {
              !1 === t.checkValidity() &&
                (e.preventDefault(), e.stopPropagation()),
                t.classList.add("was-validated"),
                go_position(".was-validated .form-control:invalid"),
                $(".was-validated .form-control:invalid").each(function (e) {
                  0 === e && $(this).focus();
                });
            },
            !1
          );
        });
      },
      !1
    );
  })();
