function init_tour_detail() {
  var t, e;
  get_tour_price_from(),
    new Loader().require(
      [
        "https://d13jio720g7qcs.cloudfront.net/assets/libs/jquery-ui-1.11.2.datepicker/jquery-datepicker-ui.min.css",
      ],
      function () {}
    ),
    "0" == $("#arrange_tour_rate").val() && get_cabin_arrangements(),
    $("#cb_tours").change(function () {
      $("form[name=frm_tour_check_rate]").attr(
        "action",
        $("#cb_tours option:selected").attr("data-url")
      );
    }),
    $(".sl-change-person").change(function () {
      get_cabin_arrangements(!0);
    }),
    0 < $("#is_check_rate").length &&
      (1 == $("#is_check_rate").val() &&
        $(window).load(function () {
          show_rate_table();
        }),
      set_show_hide(".show-more-rate")),
    0 < $(".tour-acc-info").length && set_show_hide(".tour-acc-info"),
    0 < $(".show-acc").length &&
      $(".show-acc").bpvToggle(function () {
        var t = $(".glyphicon", $(this));
        $(t).hasClass("glyphicon-triangle-bottom") &&
          $(t).toggleClass("glyphicon-triangle-top");
      }),
    init_check_rate_form(),
    0 < $(".fotorama-tour-detail").length &&
      (new Loader().require([
        "https://www.bestprice.vn/assets/libs/fotorama-4.6.4/fotorama.css",
        "https://www.bestprice.vn/assets/libs/fotorama-4.6.4/fotorama.min.231220221452.js",
      ]),
      (fotoramaDefaults = {
        nav: "false",
        thumbmargin: 0,
        width: is_mobile_screen() || is_ipad_screen() ? "auto" : 800,
        height: is_mobile_screen() || is_ipad_screen() ? "auto" : 450,
      })),
    0 < $("#fotorama-tour").length &&
      is_mobile_screen() &&
      $("#fotorama-tour").removeClass("fotorama"),
    slider_fotorama(
      ".count-img, .photo-slider-tour .item img",
      "#fotorama-tour"
    ),
    init_carousel(
      ".accommodation_room",
      3,
      !0,
      is_mobile_screen() ? 10 : 20,
      is_mobile_screen() ? 30 : 0
    ),
    $("#photo_detail_modal").on("shown.bs.modal", function () {
      $("#photo_detail_modal img").unveil();
    }),
    $(".btn-overview").click(function () {
      var t = $(this).attr("data-id");
      $("#" + t)
        .prev()
        .hasClass("collapsed") &&
        ($("#" + t)
          .prev()
          .click(),
        go_position("#" + t));
    }),
    $(".btn-show-all-accommodation").click(function () {
      var t = $(this).data("itinerary_id"),
        e = $(this).data("accommodation_id");
      $("#modal_accommodation_room").remove(),
        $.ajax({
          url: "/show-all-accommodation",
          type: "POST",
          dataType: "html",
          data: { itinerary_id: t, accommodation_id: e },
          success: function (t) {
            $("body").append(t), $("#modal_accommodation_room").modal();
          },
        });
    }),
    $(".review_link").click(function () {
      show_review_tab();
    }),
    $(".btn_book_tour").click(function () {
      is_mobile_screen() || $(".bpv-date-input").focus(), show_rate_form();
    }),
    0 < $(".btn-show-departure").length &&
      set_modal(".btn-show-departure", !1, !1),
    show_more(),
    $(".tab-details a").each(function () {
      var e = $(this).attr("href");
      $(this).click(function () {
        var t;
        $(e).length &&
          ((t = $(e).offset().top - $(e).height() - $(this).height() - 30),
          $("html, body").animate({ scrollTop: t }, "fast"));
      });
    }),
    is_mobile_screen()
      ? (sticky_menu(),
        (t = $(".skip-menu")),
        (e = $("#tab-details").offset().top),
        $(window).scroll(function () {
          0 < $(".tour-tab-detail").length &&
            ($(window).scrollTop() > e && !t.hasClass("fix-top")
              ? t.addClass("fix-top")
              : $(window).scrollTop() <= e && t.removeClass("fix-top"));
        }))
      : sticky_menu(),
    is_mobile_screen() &&
      ($(".bpv-collapse").each(function () {
        $(this).attr("data-toggle", "collapse"),
          $($(this).attr("data-target")).removeClass("active");
      }),
      collapse_tab(),
      $("#h_tour_itinerary").click(),
      $(window).resize(collapse_tab)),
    hover_promotion(".pro-offer-note"),
    hover_promotion(".deals-gift"),
    0 < $(".free-visa-popup").length && set_popover(".free-visa-popup"),
    init_tour_itinerary(),
    $(window).load(function () {
      equal_height(".similar-tours .item-content"),
        equal_height(
          ".container-v2 .tour_detail__header .tour_detail__header__right .tour_detail__header__right__info"
        );
    }),
    init_review_content(),
    init_recommendation(),
    load_tailor_make_tour(),
    $(document).on("click", ".expand_all", function () {
      0 < $(".itinerary-photos li a img").length &&
        $(".itinerary-photos li a img").each(function () {
          ($data_src = $(this).attr("data-src")),
            $(this).attr("src", $data_src);
        });
    }),
    $(".booking_condition .heading-h3").bpvToggle(function () {
      var t = $(this).attr("data-target");
      $(t).is(":visible")
        ? $(this).parent().addClass("active")
        : $(this).parent().removeClass("active");
    }),
    init_video(),
    0 < $(".tour-detail-review").length &&
      $(".tour-detail-review").click(function () {
        (is_mobile_screen()
          ? go_position_content_id_1
          : go_position)("#h_tab_reviews");
      }),
    0 < $(".btn-itinerary-print").length &&
      $(".btn-itinerary-print").click(function () {
        var t = $(this).attr("data-url"),
          t =
            "https://d122axpxm39woi.cloudfront.net/itinerary/" +
            $(this).attr("data-language_code") +
            "_" +
            t +
            ".pdf";
        ($(this).attr("data-id") ? printJS : open_url)(t);
      }),
    $(window).scroll(function () {
      $(this).scrollTop() > $("#h_tour_itinerary").offset().top &&
        new Loader().require([
          "https://d13jio720g7qcs.cloudfront.net/assets/dist/js/review.min.284dd492cf.js",
          "https://d13jio720g7qcs.cloudfront.net/assets/libs/print/print.min.js",
        ]);
    });
}
function filter_star(t) {
  $(".btn-star").removeClass("active"),
    $(".star_" + t).addClass("active"),
    ("all" == t
      ? $(".item_star")
      : ($(".item_star").addClass("hide"), $(".item_star_" + t))
    ).removeClass("hide");
}
function table_departure_year(t) {
  0 < $(".date-departure-detail").length &&
    ($(".date-departure-detail .table-departure__header__title").removeClass(
      "active-tbl"
    ),
    $(".date-departure-detail .table-departure").hide(),
    $(".date-departure-detail #" + t).addClass("active-tbl"),
    $(".date-departure-detail ." + t).show());
}
function init_video() {
  $(".btn-video").click(function () {
    var t = $(this).attr("data-video-url");
    $("#modalVideoSrc").attr("data-src", t),
      0 == $(".lazyframe").find("iframe").length
        ? new Loader().require(
            [
              "https://d13jio720g7qcs.cloudfront.net/assets/libs/lazyframe/lazyframe.css",
              "https://d13jio720g7qcs.cloudfront.net/assets/libs/lazyframe/lazyframe.min.js",
            ],
            function () {
              lazyframe(".lazyframe");
            }
          )
        : $(".lazyframe")
            .find("iframe")
            .attr("src", $(".lazyframe").attr("data-src")),
      $("#modalVideo").modal("show");
  }),
    $("#modalVideo").on("shown.bs.modal", function (t) {
      $(".lazyframe").trigger("click");
    }),
    $("#modalVideo").on("hide.bs.modal", function (t) {
      $(".lazyframe").find("iframe").attr("src", "");
    });
}
function sticky_menu() {
  var t, e;
  0 < $(".tour-tab-detail").length &&
    ((t = $("#tab-details")),
    (e = t.offset().top),
    $(window).scroll(function () {
      $(window).scrollTop() > e && !t.hasClass("affix-top")
        ? t.addClass("affix-top")
        : $(window).scrollTop() <= e && t.removeClass("affix-top"),
        $(".tab-details a").each(function () {
          var t = $(this).attr("href");
          "nofollow" !== $(this).attr("rel") &&
            0 !== $(t).length &&
            ((t = $(t).offset().top - $(t).height() - $(this).height() - 50),
            $(window).scrollTop() >= t) &&
            !$(this).parent().hasClass("active") &&
            ($(".tab-details li").removeClass("active"),
            $(this).parent().addClass("active"));
        });
    }));
}
function init_review_content(t) {
  $(function () {
    $(".pagination a").click(function (t) {
      t.preventDefault(),
        load_bpv_reviews("#review_list", $(this).attr("href"));
    }),
      $(".pagination span").click(function (t) {
        var e = $(this).attr("data-url");
        void 0 !== e &&
          !1 !== e &&
          (t.preventDefault(), load_bpv_reviews("#review_list", e));
      }),
      $(".review_filter").click(function (t) {
        $(".review_filter").removeClass("active"),
          $(this).addClass("active"),
          t.preventDefault(),
          load_bpv_reviews("#review_list", $(this).attr("data-url"));
      }),
      $(window).scroll(function () {
        !jQuery().Lightbox &&
          0 < $("#h_tab_reviews").length &&
          $(window).scrollTop() >= $("#h_tab_reviews").offset().top - 500 &&
          new Loader().require(
            [
              "https://d13jio720g7qcs.cloudfront.net/assets/libs/lightbox-2.8.1/js/lightbox.min.13072022.js",
              "https://d13jio720g7qcs.cloudfront.net/assets/libs/lightbox-2.8.1/css/lightbox.min.280820150901.css",
            ],
            function () {}
          );
      });
  });
}
function init_recommendation() {
  var t;
  0 < $("#recommendation_service").length &&
    ((t = $("#recommendation_service").attr("data-lang-code")),
    new Loader().require(
      [
        "/assets/js/recommend.min.200720171051.js",
        "/assets/css/recommend.min.110420171715.css",
        "/assets/libs/typeahead-0.10.5/typeahead.bundle.min.js",
        "/assets/libs/typeahead-0.10.5/handlebars.min.010820151722.js",
        "/assets/libs/jquery-ui-1.11.2.datepicker/jquery-ui.min.260720170904.css",
        "/assets/libs/jquery-ui-1.11.2.datepicker/jquery-ui." +
          t +
          ".min.24081130.js",
        "/assets/css/datepicker-ui.min.130320170917.css",
        "/assets/libs/jquery-ui-1.11.2.datepicker/jquery.event.move.min.050720160832.js",
      ],
      function () {}
    ),
    is_mobile_screen()) &&
    ($(".recommendation-service a").attr("show", "hide"),
    $(".recommendation-service-title").click(function () {
      var t = $(this).attr("data-target");
      $("#block_search_content_" + t).is(":visible")
        ? ($(this).find(".glyphicon").removeClass("glyphicon-triangle-bottom"),
          $(this).find(".glyphicon").addClass("glyphicon-triangle-top"))
        : ($(this).find(".glyphicon").removeClass("glyphicon-triangle-top"),
          $(this).find(".glyphicon").addClass("glyphicon-triangle-bottom"));
    }));
}
function init_check_rate_form() {
  var a,
    i,
    o,
    r,
    t = $("#form_ck_rate_tour_id").val(),
    s = $("#form_ck_rate_date_id").val();
  $(s).change(),
    init_datepicker_ui(),
    children_birthday_form(t),
    0 < $("#form_ck_rate_tour_available_dates").length &&
      ((a = $("#form_ck_rate_day_id").val()),
      (i = $("#form_ck_rate_month_id").val()),
      (o = $("#form_ck_rate_tour_selected_date").val()),
      (r = $("#form_ck_rate_tour_available_dates").val()),
      $("#cb_tours").change(function () {
        var e,
          t = $(this).val();
        "" != t &&
          ((e = r[t]),
          init_datepicker(a, i, s, e, o),
          $(a).datepicker("option", "beforeShowDay", function (t) {
            t = date_to_str(t);
            return "" == e || 0 == e.length ? [!0] : [-1 != e.indexOf(t)];
          }));
      }));
}
function tour_book_it(t) {
  var e = $("#form_ck_rate_date_id").val();
  return (
    !alert_travel_start_date(e) ||
    ($(e).change(function () {
      $(".btn-check-rate").click();
    }),
    !1)
  );
}
function tour_check_rate(t) {
  var e,
    a = $("#form_ck_rate_date_id").val(),
    i = $("#form_ck_rate_cabin_limit").val(),
    o = $("#form_ck_rate_is_cabin_arrangements").val();
  return (
    validate_chd_age(t) ||
      (o &&
        !check_error_check_rates(t, i) &&
        (alert_travel_start_date(a),
        (e = "#tour_rate_table"),
        (o = $("#frm_tour_check_rate_" + t).serialize()),
        $(e).html(""),
        show_loading_data(!0, e),
        $.ajax({
          url: "/tour-rate",
          type: "GET",
          data: o,
          success: function (t) {
            $(e).html(t), show_loading_data(!1), init_photo_slider();
          },
        }))),
    !1
  );
}
function closeCabinTour(t) {
  tour_check_rate(t), hideSelectCabin();
}
function validate_chd_age(t) {
  var e = !1,
    a = "",
    i = $("#children_" + t).val(),
    o = $("#infants_" + t).val();
  if (0 < i)
    for (var r = 1; r <= i; r++) {
      var s = $("#children_birthday_" + t + "_" + r).val(),
        s = parseInt(s);
      if (isNaN(s)) {
        (e = !0), $("#tourPersons").show(), (a = "Please enter child's age");
        break;
      }
    }
  if (0 < o)
    for (r = 1; r <= i; r++) {
      var n = $("#infants_birthday_" + t + "_" + r).val(),
        n = parseInt(n);
      if (isNaN(n)) {
        (e = !0), $("#tourPersons").show(), (a = "Please enter infant's age");
        break;
      }
    }
  return e && alert(a), e;
}
function show_rate_form() {
  is_mobile_screen()
    ? $("#tour_rate").collapse("show")
    : $('#tab_tours a[href="#tour_rate"]').tab("show"),
    $("html, body").animate(
      { scrollTop: $("#h_tour_rate").offset().top - 52 },
      "fast"
    );
}
function show_rate_table() {
  is_mobile_screen()
    ? ($("#tour_rate").collapse("show"),
      $("html, body").animate(
        { scrollTop: $(".bpt-table-check-rate").offset().top },
        "fast"
      ))
    : ($('#tab_tours a[href="#tour_rate"]').tab("show"),
      $("html, body").animate(
        { scrollTop: $(".bpt-table-check-rate").offset().top - 58 },
        "fast"
      ));
}
function init_tour_itinerary() {
  init_header_arrow(".itinerary-title"),
    $(".bpv-collapse .ex").click(function () {
      var t = $(this).attr("data-show"),
        e = $(this).attr("data-hide");
      $(this).html() == t
        ? ($(this).html(e),
          $(".itinerary-title").each(function (t) {
            var e = $(this).attr("data-target");
            $(e).show(), $(".itinerary-box").addClass("active");
          }))
        : ($(this).html(t),
          $(".itinerary-title").each(function (t) {
            var e = $(this).attr("data-target");
            $(e).hide(), $(".itinerary-box").removeClass("active");
          }));
    });
}
function init_header_arrow(t) {
  $(t).bpvToggle(function () {
    var t = $(this).attr("data-target");
    $(t).is(":visible")
      ? ($(this).parent().addClass("active"),
        $(this).attr("data-lazy-load") ||
          ($(t + " img").each(function () {
            $(this).attr("src", $(this).attr("data-src"));
          }),
          $(this).attr("data-lazy-load", 1)))
      : $(this).parent().removeClass("active");
  });
}
function show_route(a) {
  var t = $("#" + a + "_a").text();
  $("#" + a).text(t),
    $("#" + a).addClass("highlight"),
    $("#" + a + "_content").show(),
    0 < $(".itinerary-route").length &&
      $(".itinerary-route .route-name").each(function () {
        var t,
          e = $(this).attr("id");
        a != e &&
          ((t =
            (t =
              '<a id="' +
              e +
              '_a" href="javascript:void(0)" style="text-decoration:underline;" onclick="show_route(\'' +
              e +
              "')\">") +
            $("#" + e).text() +
            "</a>"),
          $("#" + e).html(t),
          $("#" + e + "_content").hide());
      }),
    go_position("#tour_itinerary");
}
function show_price_tab() {
  is_mobile_screen()
    ? $("#tour_rate").collapse("show")
    : $('#tab_tours a[href="#tour_rate"]').tab("show"),
    $("html, body").animate(
      { scrollTop: $("#tour_rate").offset().top },
      "fast"
    );
}
function load_tailor_make_tour() {
  var t, e;
  0 < $("#tailor_url_tour").length &&
    ((t = $("#tailor_url_tour").val()),
    (e = $("#tailor_page_curent").val()),
    $.ajax({
      url: "/load_tailor_make_tour",
      type: "POST",
      data: { url_tour: t, page_curent: e },
      success: function (t) {
        var e;
        "" != t &&
          ((e =
            (1 == (t = JSON.parse(t)).gender ? "Mr. " : "Ms. ") + t.sale_name),
          (t = t.avatar_full),
          $("#sale_name_support").html(e),
          $("#img_sale_support").attr("src", t));
      },
    }));
}
function submit_inquiry() {
  var t = $.trim($("#qi_full_name").val()),
    e = $.trim($("#qi_email").val()),
    a = $.trim($("#qi_msg").val()),
    i = $.trim($("#qi_t_id").val()),
    o = $.trim($("#qi_t_name").val()),
    r = $.trim($("#qi_group_type").val()),
    s = $.trim($("#qi_accommodation").val());
  "" != t && "" != e && "" != a && "" != r && "" != s
    ? $.ajax({
        url: "/submit-quick-inquiry",
        type: "POST",
        data: {
          full_name: t,
          email: e,
          message: a,
          tour_id: i,
          tour_name: o,
          group_type: r,
          accommodation: s,
        },
        success: function (t) {
          $("#quick_inquiry").html(t),
            $("#quick_inquiry").addClass("text-center");
        },
      })
    : (alert(i18n.please_fill_inquiry_form), $("#qi_full_name").focus());
}
function open_tab(t) {
  is_mobile_screen() && $(t).collapse("show"), go_position(t);
}
function init_tour_slide() {
  var e = $(".tour-slider .owl-carousel");
  e.on("changed.owl.carousel", function (t) {
    var e = t.relatedTarget.normalize(t.item.index, !0);
    $(".photo-details li").removeClass("active"),
      0 < e &&
        $(".photo-details li").each(function (t) {
          e - 1 == t && $(this).addClass("active");
        });
  }),
    init_carousel(".tour-slider .owl-carousel", 1),
    $(".photo-details .btn-img").click(function () {
      var t = $(this).attr("data-pos");
      e.trigger("to.owl.carousel", t),
        $(".photo-details li").removeClass("active"),
        $(this).parent().addClass("active");
    });
}
function show_more_review_tour() {
  $(".review-item-content-des").each(function () {
    88 < $(this).height() &&
      $(this).parent("div").addClass("display-webkit-box");
  }),
    $(".review-more").click(function () {
      var t = $(this).attr("id");
      $(".review-item-content-des." + t).toggleClass("show-text-review"),
        $("#" + t).text() == i18n.read_more
          ? $("#" + t).text(i18n.read_less)
          : $("#" + t).text(i18n.read_more);
    });
}
$(document).ready(function () {
  init_tour_detail(), init_tour_slide(), init_photo_slider();
  var t = $(location).attr("hash");
  "" != t &&
    "undefined" != t &&
    "#review" == t &&
    ($("html, body").animate(
      { scrollTop: $("#h_tab_reviews").offset().top },
      100
    ),
    $(window).scroll(function () {
      $(location).attr("hash", "");
    })),
    set_modal(".modal-quick-contact", !1),
    show_more_review_tour();
});
