var DEFAULT_TAB_TOUR_VALUE = "";
function init_tour_destinations() {
  $("#recommendForYou").length || get_tour_price_from(),
    get_recommend_for_you(),
    is_mobile_screen()
      ? ($("#btn-core-value").bpvToggle(),
        set_popover(".core-value .policy-1"),
        set_popover(".core-value .policy-2"))
      : set_popover(".core-value .policy", "hover"),
    0 < $(".travel-styles").length && $(".travel-styles img").unveil(200),
    0 < $(".top-cruise-line").length && $(".top-cruise-line img").unveil(200),
    hover_promotion(".pro-offer-note"),
    hover_promotion(".deals-gift"),
    0 < $(".deal-campain-md").length && set_modal(".deal-campain-md", !1),
    is_mobile_screen()
      ? set_popover(".item-route")
      : set_popover(".item-route", "hover"),
    is_mobile_screen() ||
      (equal_height(".top-deals .item-name"),
      equal_height(".top-deals .item-review"),
      0 < $(".top-deals .item-content .item-promotion").length &&
      0 < $(".top-deals .item-content .item-group-tour").length
        ? equal_height(".top-deals .item-content", 35)
        : equal_height(".top-deals .item-content", 25)),
    equal_height(".guide-item .article-name"),
    equal_height(".guide-item .article-content"),
    is_mobile_screen() &&
      ($(".recommended-cruises .tab-pane").removeClass("active"),
      $(".dots").click(function (e) {
        var t = $(this).attr("data-target");
        0 < $(t).length &&
          ("60px" == $(t).css("height")
            ? ($(t).css("height", "auto"),
              $(this).html("<a>" + i18n.read_less + "</a>"))
            : ($(t).css("height", "60px"),
              $(this).html("... <a>" + i18n.read_more + "</a>")));
      }),
      0 < $(".travel-guide .owl-carousel").length) &&
      init_carousel_stage_padding(".travel-guide .owl-carousel", 30),
    collapse_tab(),
    $(window).resize(collapse_tab),
    0 < $(".tour-slider .owl-carousel").length &&
      !is_mobile_screen() &&
      init_carousel(".tour-slider .owl-carousel", 3, !1);
  var e =
    null == (e = $(".choose-your-travel-style").data("count")) || "" == e
      ? 6
      : e;
  0 < $(".choose-your-travel-style-list").length &&
    5 < e &&
    !is_mobile_screen() &&
    init_carousel(".choose-your-travel-style-list", 6, !1, 20, 50),
    init_landing_page_video(),
    0 < $(".btn-more-style").length &&
      ($(".btn-more-style").click(function () {
        $(".block-styles img").each(function (e, t) {
          $(this).attr("src", $(this).attr("data-src"));
        }),
          $(".block-styles").show(),
          $(this).hide();
      }),
      $(".block-styles .btn-show-less").click(function () {
        $(".block-styles").hide(), $(".btn-more-style").show();
      })),
    (DEFAULT_TAB_TOUR_VALUE = $("#cruise_search_results").html()),
    init_filter(),
    init_filter_modal(),
    0 < $("#bpv_filter_tour").length &&
      $("#is_lanhabay_duration").val() &&
      $(".bpv-filter-sub_des #sub_des_212").parent().parent().hide(),
    0 < $(".list-tour-style .list-tour-style-port").length &&
      !is_mobile_screen() &&
      ($(".list-tour-style .list-tour-style-port").owlCarousel({
        loop: !1,
        margin: 20,
        nav: !0,
        dots: !1,
        navText: ['<i class="ico-left"></i>', '<i class="ico-right"></i>'],
        responsive: { 0: { items: 1 }, 600: { items: 3 }, 1e3: { items: 4 } },
      }),
      $(".list-tour-style .list-tour-style-port .owl-nav button").attr({
        title: "button click",
        role: "button",
      })),
    0 < $(".at-a-glance-list .fotorama-cruise").length &&
      $(window).scroll(function () {
        $("#cruise_search_results").offset().top +
          $("#cruise_search_results").outerHeight() -
          $(window).height() <
          $(this).scrollTop() &&
          (new Loader().require([
            "https://d13jio720g7qcs.cloudfront.net/assets/libs/fotorama-4.6.4/fotorama.css",
            "https://d13jio720g7qcs.cloudfront.net/assets/libs/fotorama-4.6.4/fotorama.js",
          ]),
          (fotoramaDefaults = {
            nav: "thumbs",
            thumbwidth: 170,
            thumbheight: is_mobile_screen() ? 50 : 75,
            thumbmargin: 15,
            width: 800,
          }));
      }),
    0 < $(".list-panel-content").length &&
      $(".item-title").click(function () {
        var e = $(this).attr("id");
        $("." + e).toggleClass("show-active"),
          $("#" + e).toggleClass("show-icon");
      }),
    init_map_view(),
    scroll_form_tour(),
    0 < $(".departure-month-list").length &&
      ($(".departure-month-list li").click(function (e) {
        var t = $(this).attr("id"),
          o = $(this).attr("data-month"),
          i = $(".tab-year .btn-active").attr("data-id"),
          t =
            ($(".departure-month-list li").removeClass("active-m"),
            $("#" + t).addClass("active-m"),
            $('.table-deals-top-item[data-ym="' + i + "-" + o + '"]').data(
              "count"
            ));
        $(".table-deals-top-item").addClass("hide"),
          $('.table-deals-top-item[data-ym="' + i + "-" + o + '"]').removeClass(
            "hide"
          ),
          is_mobile_screen() &&
            $(".departure-month-list").removeClass("active-mb"),
          $(".table_deal__item .lazy-images").each(function () {
            var e = $(this).data("src");
            $(this).attr("src", e);
          }),
          $(".btn-table-deal-top").hide(),
          3 < t &&
            ($(".btn-table-deal-top .count").text(t - 3),
            $(".btn-table-deal-top").show()),
          $(".btn-table-deal-top").attr("show", "0"),
          $(".btn-table-deal-top").removeClass("show"),
          $(".btn-table-deal-top .text").text(i18n.show_more),
          $(".more.table-deals-top-item").addClass("hide-more");
      }),
      $(".btn-table-deal-top").click(function () {
        var e = $(".departure-month-list .active-m").attr("data-month"),
          t = $(".tab-year .btn-active").attr("data-id"),
          o = $(this).attr("show");
        "0" == o || null == o
          ? ($(".table_deal__item .lazy-images").each(function () {
              var e = $(this).data("src");
              $(this).attr("src", e);
            }),
            $(this).attr("show", "1"),
            $(".btn-table-deal-top").addClass("show"),
            $(".btn-table-deal-top .text").text(i18n.show_less),
            $(
              '.table-deals-top-item[data-ym="' + t + "-" + e + '"]'
            ).removeClass("hide-more"))
          : ($(this).attr("show", "0"),
            $(".btn-table-deal-top").removeClass("show"),
            $(".btn-table-deal-top .text").text(i18n.show_more),
            $(
              '.more.table-deals-top-item[data-ym="' + t + "-" + e + '"]'
            ).addClass("hide-more"));
      })),
    is_mobile_screen() &&
      $(".departure-month-lbl").click(function (e) {
        $(".departure-month-list").toggleClass("active-mb");
      }),
    0 < $(".tab-year").length &&
      $(".tab-year .btn").click(function () {
        $(".tab-year .btn").removeClass("btn-active"),
          $(this).addClass("btn-active");
        var i = 0,
          r = !1;
        $(".departure-month-list li").each(function (e) {
          var t = $(this).attr("data-month"),
            o = $(".tab-year .btn-active").attr("data-id");
          $(this).removeClass("active-m"),
            $(this).addClass("disable"),
            $(".table-deals-top-item").addClass("hide"),
            $(this).addClass("hide"),
            0 <
              $('.table-deals-top-item[data-ym="' + o + "-" + t + '"]')
                .length &&
              ((Number(o) == new Date().getFullYear() &&
                Number(t) >= new Date().getMonth() + 1) ||
                Number(o) > new Date().getFullYear()) &&
              ($(this).removeClass("disable"),
              $(this).removeClass("hide"),
              r ||
                (setTimeout(() => {
                  $(this).addClass("active-m"),
                    $(
                      '.table-deals-top-item[data-ym="' + o + "-" + t + '"]'
                    ).removeClass("hide"),
                    is_mobile_screen() &&
                      $(".departure-month-list").removeClass("active-mb");
                  var e = $(
                    '.table-deals-top-item[data-ym="' + o + "-" + t + '"]'
                  ).data("count");
                  $(".btn-table-deal-top").hide(),
                    3 < e &&
                      ($(".btn-table-deal-top").attr("show", "0"),
                      $(".btn-table-deal-top").removeClass("show"),
                      $(
                        '.more.table-deals-top-item[data-ym="' +
                          o +
                          "-" +
                          t +
                          '"]'
                      ).addClass("hide-more"),
                      $(".btn-table-deal-top .text").text(i18n.show_more),
                      $(".btn-table-deal-top .count").text(e - 3),
                      $(".btn-table-deal-top").show());
                }, 50),
                (r = r || !0))),
            (i += $(
              '.table-deals-top-item[data-ym="' + o + "-" + t + '"]'
            ).length);
        }),
          (0 == i
            ? ($(".table-deals-top-title").addClass("hide"), $(".no-result"))
            : ($(".no-result").addClass("hide"), $(".table-deals-top-title"))
          ).removeClass("hide");
      }),
    show_more_tour(
      ".btn-show-more-tour",
      ".the-most-popular-tour-item",
      (number_tour = is_mobile_screen() ? 5 : 7)
    ),
    is_mobile_screen() &&
      (show_more_tour(".btn-show-more-style", ".travel-style-item", 5),
      show_more_tour(".btn-show-more-tour-style", ".item", 5)),
    show_more_review_tour();
}
function show_more_review_tour() {
  $(".review-item-content-des").each(function () {
    88 < $(this).height() &&
      $(this).parent("div").addClass("display-webkit-box");
  }),
    $(".review-more").click(function () {
      var e = $(this).attr("id");
      $(".review-item-content-des." + e).toggleClass("show-text-review"),
        $("#" + e).text() == i18n.read_more
          ? $("#" + e).text(i18n.read_less)
          : $("#" + e).text(i18n.read_more);
    });
}
function table_departure_year(e) {
  0 < $(".table-responsive").length &&
    ($(".table-departure__header__title").removeClass("active-tbl"),
    $(".table-departure").hide(),
    $("#" + e).addClass("active-tbl"),
    $("." + e).show());
}
function show_more_tour(e, t, o) {
  is_mobile_screen() &&
    $(t).each(function (e, t) {
      5 < e && $(this).hide();
    }),
    $(e).click(function () {
      $(t).each(function (e, t) {
        o < e && $(this).toggle();
      }),
        $(this).toggleClass("btn-show-less"),
        0 < $(".btn-show-less").length
          ? $(".btn-show-less").html(
              i18n.show_less +
                ' <span class="glyphicon glyphicon-menu-up margin-left-10"></span>'
            )
          : $(e).html(
              i18n.show_more +
                ' <span class="glyphicon glyphicon-menu-down margin-left-10"></span>'
            ),
        $(".lazy-images").unveil(200);
    });
}
function scroll_form_tour() {
  $(window).scroll(function () {
    0 < $(".core-value").length &&
    $(window).scrollTop() > $(".core-value").offset().top
      ? is_mobile_screen()
        ? $(".check_rate_overview").addClass("fixed")
        : $(".search-form").addClass("scroll-form-tour")
      : is_mobile_screen()
      ? $(".check_rate_overview").removeClass("fixed")
      : $(".search-form").removeClass("scroll-form-tour");
  }),
    $(".check_rate_overview").click(function () {
      $("html, body").animate(
        { scrollTop: $(".search-form__content").offset().top - 20 },
        100
      );
    });
}
function init_map_view() {
  $("#modal_tour_departure").on("show.bs.modal", function (e) {
    e = $(e.relatedTarget).data("id");
    $.ajax({
      url: "/get-tour-departure",
      type: "POST",
      data: { id: e },
      success: function (e, t, o) {
        $("#modal_tour_departure_content").html(e);
      },
    });
  }),
    $("#modal_tour_map").on("show.bs.modal", function (e) {
      e = $(e.relatedTarget).data("id");
      $.ajax({
        url: "/get-tour-map",
        type: "POST",
        data: { id: e },
        success: function (e, t, o) {
          $("#modal_tour_map_content").html(e);
        },
      });
    });
}
function init_filter() {
  $(".btn-filter").click(function () {
    var e = $(this).attr("data-target"),
      t = $(this).attr("data-name"),
      o =
        ($(".bpv-filter-star").hide(),
        $(".bpv-filter-cabin").hide(),
        $(".bpv-filter-properties").hide(),
        $(".bpv-filter-des_styles").hide(),
        $(".bpv-filter-cruise_styles").hide(),
        $(".bpv-filter-cruise_route").hide(),
        $(".bpv-filter-sub_des").hide(),
        $(".bpv-filter-duration").hide(),
        $(".bpv-filter-destination").hide(),
        $(".bpv-filter-price").hide(),
        $(".bpv-filter-theme").hide(),
        $(".bpv-filter-suitable_for").hide(),
        $("#filterModal .modal-footer").show(),
        '<div class="bpv_filter_tour">' +
          $("#bpv_filter_tour").html() +
          "</div>"),
      i = '<div class="bpv_sort_tour">' + $("#bpv_sort_tour").html() + "</div>",
      r = $("input[name='star\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      a = $("input[name='durations\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      s = $("input[name='tour_price\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      l = $("input[name='tour_destination\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      n = $("input[name='theme\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      c = $("input[name='suitable_for\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      d = $("input[name='facilities\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      h = $("input[name='travel_styles\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      u = $("input[name='cruise_port\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      m = $("input[name='des_styles\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      _ = $("input[name='f_cruise_route\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      p = $("input[name='f_cruise_location\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get();
    "#bpv_filter_tour" == e &&
      ($("#filterModalBody").html(o),
      $(".bpv-filter-des_styles").show(),
      $(".bpv-filter-duration").show(),
      $(".bpv-filter-duration h4").show(),
      $(".bpv-filter-theme").show(),
      $(".bpv-filter-theme h4").show(),
      $(".bpv-filter-suitable_for").show(),
      $(".bpv-filter-destination").show(),
      $(".bpv-filter-price").show(),
      $(".bpv-filter-cabin").show(),
      $(".bpv-filter-properties").show(),
      $(".bpv-filter-sub_des").show(),
      $(".bpv-filter-cruise_route").show(),
      $(".bpv-filter-theme .separation").show(),
      $(".bpv-filter-duration .separation").show(),
      $("#bpv_filter_tour").html("")),
      "#bpv_price_rating_tour" == e &&
        ($("#filterModalBody").html(o),
        $(".bpv-filter-star").show(),
        $(".bpv-filter-price").show(),
        $(".bpv-filter-price .separation").hide(),
        $("#bpv_filter_tour").html("")),
      "#bpv_duration_tour" == e &&
        ($("#filterModalBody").html(o),
        $(".bpv-filter-duration").show(),
        $("#bpv_filter_tour").html("")),
      "#bpv_sort_tour" == e &&
        ($("#filterModalBody").html(i),
        $("#bpv_sort_tour").html(""),
        $("#filterModal .modal-footer").hide());
    for (var f = 0; f < a.length; f++)
      $(".durations_" + a[f]).prop("checked", !0);
    for (f = 0; f < n.length; f++)
      $(".theme_" + n[f].replace(/ /g, "")).prop("checked", !0);
    for (f = 0; f < c.length; f++)
      $(".suitable_for_" + c[f].replace(/ /g, "")).prop("checked", !0);
    for (f = 0; f < l.length; f++)
      $(".tour_destination_" + l[f]).prop("checked", !0);
    for (f = 0; f < m.length; f++) $(".des_styles_" + m[f]).prop("checked", !0);
    for (f = 0; f < r.length; f++) $(".star_" + r[f]).prop("checked", !0);
    for (f = 0; f < s.length; f++) $(".tour_price_" + s[f]).prop("checked", !0);
    for (f = 0; f < d.length; f++) $(".facilities_" + d[f]).prop("checked", !0);
    for (f = 0; f < h.length; f++)
      $(".travel_styles_" + h[f]).prop("checked", !0);
    for (f = 0; f < u.length; f++)
      $(".cruise_port_" + u[f]).prop("checked", !0);
    for (f = 0; f < _.length; f++)
      $(".f_cruise_route" + _[f]).prop("checked", !0);
    for (f = 0; f < p.length; f++)
      $(".f_cruise_location" + p[f]).prop("checked", !0);
    $("#filterModal").attr("data-id", e),
      $("#filterModal .modal-title").text(t),
      $("#filterModal").modal("show"),
      init_load_more();
  }),
    is_mobile_screen() ||
      $(".chk_filters").click(function () {
        filter_results();
      });
}
function init_filter_modal() {
  $("#filterModal").on("hidden.bs.modal", function (e) {
    var t = $(this).attr("data-id"),
      o = $("input[name='star\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      i = $("input[name='theme\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      r = $("input[name='suitable_for\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      a = $("input[name='durations\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      s = $("input[name='tour_price\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      l = $("input[name='tour_destination\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      n = $("input[name='facilities\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      c = $("input[name='travel_styles\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      d = $("input[name='cruise_port\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      h = $("input[name='des_styles\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      u = $("input[name='f_cruise_route\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get(),
      m = $("input[name='f_cruise_location\\[\\]']:checked")
        .map(function () {
          return $(this).val();
        })
        .get();
    $("#bpv_filter_tour").html($("#filterModalBody .bpv_filter_tour").html());
    for (var _ = 0; _ < o.length; _++) $(".star_" + o[_]).prop("checked", !0);
    for (_ = 0; _ < h.length; _++) $(".des_styles_" + h[_]).prop("checked", !0);
    for (_ = 0; _ < a.length; _++) $(".durations_" + a[_]).prop("checked", !0);
    for (_ = 0; _ < l.length; _++)
      $(".tour_destination_" + l[_]).prop("checked", !0);
    for (_ = 0; _ < i.length; _++)
      $(".theme_" + i[_].replace(/ /g, "")).prop("checked", !0);
    for (_ = 0; _ < r.length; _++)
      $(".suitable_for_" + r[_].replace(/ /g, "")).prop("checked", !0);
    for (_ = 0; _ < s.length; _++) $(".tour_price_" + s[_]).prop("checked", !0);
    for (_ = 0; _ < n.length; _++) $(".facilities_" + n[_]).prop("checked", !0);
    for (_ = 0; _ < c.length; _++)
      $(".travel_styles_" + c[_]).prop("checked", !0);
    for (_ = 0; _ < d.length; _++)
      $(".cruise_port_" + d[_]).prop("checked", !0);
    for (_ = 0; _ < u.length; _++)
      $(".f_cruise_route" + u[_]).prop("checked", !0);
    for (_ = 0; _ < m.length; _++)
      $(".f_cruise_location" + m[_]).prop("checked", !0);
    "#bpv_sort_tour" == t &&
      ($("#bpv_sort_tour").html($("#filterModalBody .bpv_sort_tour").html()),
      (t = $('#filterModalBody input[name="sort_by"]').val()),
      $('#bpv_sort_tour input[name="sort_by"]').val(t),
      $("#bpv_sort_tour .li-sort").removeClass("active"),
      $("#bpv_sort_tour .li-sort-" + t).addClass("active")),
      $("#filterModalBody").html("");
  });
}
function init_load_more() {
  $(".attr-show-more-travel-style").click(function () {
    var e = $(this).attr("data-target");
    $(e).is(":visible")
      ? ($(this).text(i18n.show_more),
        $(e).hide(),
        $(this).parent().find(".glyphicon").removeClass("glyphicon-minus-sign"))
      : ($(this).text(i18n.show_less),
        $(e).show(),
        $(this).parent().find(".glyphicon").addClass("glyphicon-minus-sign"));
  });
}
function init_landing_page_video() {
  $(".btn-video").click(function () {
    var e = $(this).attr("data-video-url");
    $("#modalVideoSrc").attr("data-src", e),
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
    $("#modalVideo").on("shown.bs.modal", function (e) {
      $(".lazyframe").trigger("click");
    }),
    $("#modalVideo").on("hide.bs.modal", function (e) {
      $(".lazyframe").find("iframe").attr("src", "");
    });
}
function get_recommend_for_you() {
  var e = new Array();
  $(".top-tour-deal .item").each(function () {
    e.push($(this).attr("data-id"));
  }),
    $("#recommendForYou").length &&
      $.ajax({
        url: "/recommend-tour-for-you",
        type: "POST",
        data: { tour_ids: e },
        success: function (e) {
          "" != e &&
            ($("#recommendForYou").html(e),
            $(".recommend-for-you").show(),
            0 < $(".recommend-for-you .item-content .item-promotion").length &&
            0 < $(".recommend-for-you .item-content .item-group-tour").length
              ? equal_height(".recommend-for-you .item-content", 35)
              : equal_height(".recommend-for-you .item-content"),
            $(".recommend-for-you .item-name").each(function (e) {
              40 < $(this).outerHeight(!0) &&
                $(this)
                  .find(".icon-new")
                  .css({ position: "absolute", bottom: "2px", right: "-5px" });
            })),
            get_tour_price_from();
        },
      });
}
function reset_filters() {
  $("#filterModal .chk_filters").removeAttr("checked");
}
function filter_results(e) {
  var t =
      $("#frm_tour_search").find("input[name!=duration]").serialize() +
      "&" +
      $("#frm_search_filters").serialize(),
    e =
      (null != e && "" != e && (t = t + "&page=" + e),
      $("#is_best_tour").val());
  null != e && "" != e && (t = t + "&is_best_tour=" + e),
    (t =
      "tour-ajax-search.html?" +
      (t =
        0 < $("#cruise_search_results").find(".bpv-sort").length
          ? t + "&is_show_sort=" + !0
          : t)),
    $("#filterModal").modal("hide"),
    show_loading_data(),
    $.ajax({
      cache: !0,
      url: t,
      success: function (e, t, o) {
        $("#cruise_search_results").html(e),
          0 < $(".tab-list").length
            ? go_position(".tab-list", 500)
            : go_position("#cruise_search_results", 500);
      },
      complete: function () {
        get_tour_price_from(),
          $(".lazy-images").unveil(200),
          show_loading_data(!1),
          hover_promotion(".pro-offer-note"),
          hover_promotion(".deals-gift"),
          init_map_view(),
          init_adv_slide(),
          lazyload();
      },
    });
}
function sort_by(e) {
  $("#tour_sort_by").val(e), filter_results();
}
function show_more_list() {
  var e =
      $("#frm_tour_search").serialize() +
      "&" +
      $("#frm_search_filters").serialize(),
    t = parseInt($(".btn-more-cruise").attr("data-offset")),
    t =
      (null != t && "" != t && (e = e + "&page=" + t),
      $("#is_best_tour").val());
  null != t && "" != t && (e = e + "&is_best_tour=" + t),
    (e =
      "tour-ajax-search.html?" +
      (e =
        0 < $("#cruise_search_results").find(".bpv-sort").length
          ? e + "&is_show_sort=" + !0
          : e)),
    $("#filterModal").modal("hide"),
    show_loading_data(),
    $.ajax({
      cache: !0,
      url: e,
      success: function (e, t, o) {
        $("#dShowMore").remove(),
          $("#cruise_search_results").append(e),
          init_filter_block();
      },
      complete: function () {
        get_tour_price_from(),
          hover_promotion(".pro-offer-note"),
          hover_promotion(".deals-gift"),
          show_loading_data(!1),
          $(".lazy-images").unveil(200);
      },
    });
}
function tab_filter(e, t) {
  $(".tab-list li").removeClass("selected"), $(e).addClass("selected");
  e = $(e).attr("data-id");
  if ((null == t && (t = ""), "-1" == e))
    return (
      $("#cruise_search_results").html(DEFAULT_TAB_TOUR_VALUE),
      $(".lazy-images").unveil(200),
      !1
    );
  0 < $("#des_styles_" + e).length &&
    ($(".bpv-filter-des_styles input:checkbox").removeAttr("checked"),
    $("#des_styles_" + e).click(),
    is_mobile_screen()) &&
    filter_results(),
    0 < $(".bpv-filter-cruise_location").length &&
      (console.log("#f_cruise_location" + e),
      $(".bpv-filter-cruise_location input:checkbox").removeAttr("checked"),
      $("#f_cruise_location" + e).click(),
      is_mobile_screen()) &&
      filter_results(),
    0 < $(".bpv-filter-destination").length &&
      "destination" == t &&
      ($(".bpv-filter-destination input:checkbox").removeAttr("checked"),
      $("#tour_destination_" + e).click(),
      is_mobile_screen()) &&
      filter_results();
}
function lazyload() {
  var e = document.querySelectorAll("img.img-lazy");
  setTimeout(function () {
    var t = window.pageYOffset;
    e.forEach(function (e) {
      (e.offsetTop < window.innerHeight + t ||
        $(window).scrollTop() <= $(window).height()) &&
        e.dataset &&
        ((e.src = e.dataset.src), e.classList.remove("img-lazy"));
    }),
      0 == e.length &&
        (document.removeEventListener("scroll", lazyload),
        window.removeEventListener("resize", lazyload),
        window.removeEventListener("orientationChange", lazyload));
  }, 20);
}
$(function () {
  init_tour_destinations();
}),
  document.addEventListener("DOMContentLoaded", function () {
    $(".img_first").each(function () {
      var e,
        t = $(this).attr("data-class");
      ("" == t && null == t) ||
        !is_mobile_screen() ||
        ((e = (t = $("." + t)).attr("src")),
        t.attr("data-src", e),
        t.removeAttr("src"),
        t.addClass("img-lazy"));
    }),
      document.addEventListener("scroll", lazyload),
      window.addEventListener("resize", lazyload),
      window.addEventListener("orientationChange", lazyload);
  });
