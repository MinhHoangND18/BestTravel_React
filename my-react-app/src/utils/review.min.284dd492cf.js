function load_bpv_reviews(i, e, t) {
  var o, a;
  show_loading_data(),
    (null != t && "" != t) ||
      ((t = "#h_tab_reviews"),
      $(t).length || (t = "#h_tab_reviews"),
      $(t).length) ||
      (t = ".destination-review-details"),
    $(".review_filter").hasClass("active") ||
      ((o = e.split(/[&,]/)),
      (a = o[0]),
      o.forEach(function (e, i) {
        0 < i &&
          e.includes("review_score_types=") &&
          (e = "review_score_types=0"),
          (a += "&" + e);
      })),
    $.ajax({
      url: a || e,
      type: "GET",
      success: function (e) {
        show_loading_data(!1),
          $(i).html(e),
          $("#title_review").click(),
          0 < $(t).length &&
            $("html, body").animate({ scrollTop: $(t).offset().top }, "fast"),
          $("#btn_more_review").click(function () {
            $("#comments_list .item-more").removeClass("hide"),
              $(".review-paging").removeClass("hide"),
              $(this).hide();
          }),
          "#tripadvisor_review_list" == i
            ? $(".tripadvisor-review-paging .pagination span").click(function (
                e
              ) {
                load_bpv_reviews(
                  "#tripadvisor_review_list",
                  $(this).attr("data-url")
                );
              })
            : ($(".review-paging .pagination a").click(function (e) {
                e.preventDefault(),
                  load_bpv_reviews("#review_list", $(this).attr("href"));
              }),
              $(".review-paging .pagination span").click(function (e) {
                load_bpv_reviews("#review_list", $(this).attr("data-url"));
              }));
      },
      error: function (e, i, t) {
        show_loading_data(!1);
      },
    });
}
function load_bpv_more_reviews(i, e) {
  show_loading_data(),
    $.ajax({
      url: e,
      type: "GET",
      success: function (e) {
        show_loading_data(!1), $(i).html(e), $("#title_review").click();
      },
      error: function (e, i, t) {
        show_loading_data(!1);
      },
    });
}
function show_more_reviews(i, e, t) {
  show_loading_data(),
    (null != t && "" != t) || (t = ".reviews-panel"),
    $.ajax({
      url: e,
      type: "GET",
      success: function (e) {
        alert(e),
          show_loading_data(!1),
          $(i).html(e),
          $("html, body").animate({ scrollTop: $(t).offset().top }, "fast");
      },
      error: function (e, i, t) {
        show_loading_data(!1);
      },
    });
}
function read_more(e) {
  $("#" + e + "_short").hide(), $("#" + e + "_full").show();
}
function read_less(e) {
  $("#" + e + "_short").show(), $("#" + e + "_full").hide();
}
function show_image_review() {
  $("[name=photo_review]").trigger("click");
}
function handleInputUpload() {
  0 < $("#photoUpload").length &&
    $("#photoUpload").change(function () {
      var e = $(this)[0].files;
      $("#filename").html(e.length + " files selected");
    });
}
function show_more_tripadvisor_review(e) {
  $("#tripadvisor_comments_list .item-more").removeClass("hide"),
    $(".tripadvisor-review-paging").removeClass("hide"),
    $(e).hide();
}
function init_destination_review() {
  var e = is_mobile_screen(),
    i =
      (e &&
        $("#reviewPhotos .item").each(function () {
          var e = $(this).css("width");
          $(this).css("width", Math.round(parseInt(e) / 2));
        }),
      "#reviewPhotos"),
    t = $(i + " .owl-carousel"),
    e = e ? 2 : 4;
  0 < $(i + " .owl-carousel").length &&
    $(i + " .owl-carousel").owlCarousel({
      margin: 4,
      loop: !0,
      items: e,
      dots: !1,
      nav: !1,
      autoWidth: !0,
    }),
    $(i + " .btnNext").click(function () {
      t.trigger("next.owl.carousel", [300]);
    }),
    $(i + " .btnPrev").click(function () {
      t.trigger("prev.owl.carousel", [300]);
    });
}
$(document).ready(function () {
  $(".review-cruise i").click(function () {
    var e = $(this).attr("data-name"),
      t = $(this).attr("data-value");
    $('input[name="' + e + '"]').val(t),
      $(".review-cruise i[data-name=" + e + "]").each(function (e, i) {
        $(i).removeClass("ico-star"),
          $(i).addClass("ico-star-s"),
          $(i).attr("data-value") <= t &&
            ($(i).removeClass("ico-star-s"), $(i).addClass("ico-star"));
      });
  }),
    $("#photoUpload").change(function () {
      $("#uploadPreview").html(""),
        $("#uploadPreview").hide(),
        (input = $(this)),
        (files = input[0].files);
      const t = ["image/gif", "image/jpeg", "image/png"],
        o = ["video/mp4", "video/avi", "video/mov"];
      if (0 < files.length) {
        if (
          ((img_cnt = 0),
          (video_cnt = 0),
          (over_size = !1),
          Object.values(files).forEach((e) => {
            var i;
            t.includes(e.type) &&
              (img_cnt++,
              2097152 < e.size && (over_size = !0),
              ((i = new FileReader()).onload = function (e) {
                (img =
                  '<img class="preview-img" id="img_preview_1" src="' +
                  e.target.result +
                  '"/>'),
                  $("#uploadPreview").append(img);
              }),
              i.readAsDataURL(e)),
              o.includes(e.type) &&
                (209715200 < e.size && (over_size = !0),
                video_cnt++,
                ((i = new FileReader()).onload = function (e) {
                  (img =
                    '<video class="preview-video" id="video_preview_1" controls width="150px" height="150px"><source src="' +
                    e.target.result +
                    '" type="video/mp4">Your browser does not support the video tag.</video>'),
                    $("#uploadPreview").append(img),
                    $("#video_preview_1").load();
                }),
                i.readAsDataURL(e));
          }),
          10 < img_cnt || 1 < video_cnt)
        )
          return (
            alert(
              "Maximum number of images to upload is 10 files and video is 1 file!"
            ),
            $("#photoUpload").replaceWith($("#photoUpload").val("").clone(!0)),
            $("#uploadPreview").html(""),
            !1
          );
        if (over_size)
          return (
            alert("Maximum image file size is 2 MB and video is 200 MB"),
            $("#photoUpload").replaceWith($("#photoUpload").val("").clone(!0)),
            $("#uploadPreview").html(""),
            !1
          );
        $("#is_selected_file").html($("#filename").html("")),
          $("#uploadPreview").show();
      }
    }),
    $("#btn_more_review").click(function () {
      $("#comments_list .item-more").removeClass("hide"),
        $(".review-paging").removeClass("hide"),
        $(this).hide();
    }),
    $("#btn_reset").click(function () {
      $("#photoUpload").replaceWith($("#photoUpload").val("").clone(!0)),
        $("#filename").html(""),
        $("#uploadPreview").hide();
    });
}),
  $(document).ready(function () {
    $(".review-paging .pagination a").click(function (e) {
      e.preventDefault(),
        load_bpv_reviews("#review_list", $(this).attr("href"));
    }),
      $(".review-paging .pagination span").click(function (e) {
        var i = $(this).attr("data-url");
        void 0 !== i &&
          !1 !== i &&
          (e.preventDefault(), load_bpv_reviews("#review_list", i));
      }),
      $(".tripadvisor-review-paging .pagination span").click(function (e) {
        var i = $(this).attr("data-url");
        void 0 !== i &&
          !1 !== i &&
          (e.preventDefault(), load_bpv_reviews("#tripadvisor_review_list", i));
      }),
      $(".review_filter").click(function (e) {
        $(".review_filter").not(this).removeClass("active"),
          $(this).toggleClass("active"),
          e.preventDefault(),
          load_bpv_reviews("#review_list", $(this).attr("data-url"), null);
      }),
      $("a.tripadvisor_review_filter").click(function (e) {
        $("a.tripadvisor_review_filter").removeClass("active"),
          $(this).addClass("active"),
          e.preventDefault(),
          load_bpv_reviews(
            "#tripadvisor_review_list",
            $(this).attr("data-url")
          );
      }),
      $(window).scroll(function () {
        0 < $("#h_tab_reviews").length &&
          !jQuery().Lightbox &&
          $(window).scrollTop() >= $("#h_tab_reviews").offset().top - 500 &&
          new Loader().require(
            [
              "https://d13jio720g7qcs.cloudfront.net/assets/libs/lightbox-2.8.1/js/lightbox.min.13072022.js",
              "https://d13jio720g7qcs.cloudfront.net/assets/libs/lightbox-2.8.1/css/lightbox.min.280820150901.css",
            ],
            function () {}
          );
      }),
      init_destination_review(),
      0 < $(".review_filter").length &&
        $(window).load(function () {
          $(".review_filter").removeClass("active"),
            $(".review_filter input").prop("checked", !1);
        });
  });
