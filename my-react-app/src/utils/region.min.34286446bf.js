function init_region_switcher(e) {
  $("#ck_regions").val(e.current_country_code),
    $("#cb_regions").val(e.current_country_code),
    void 0 !== e.region_switcher &&
      "" != e.region_switcher &&
      ($("#body_main").append(e.region_switcher),
      0 < $(".form-change-country").length &&
        $("#btn_region_switcher").click(function () {
          (region_code = $(this).attr("data-value")),
            (id = "") != region_code &&
              ($("#cb_regions").val(region_code), (id = "cb_regions")),
            region_switcher(id);
        }),
      0 < $("#dismiss_button").length &&
        $("#dismiss_button").click(function (e) {
          region_switcher("", 1);
        }),
      0 < $(".btn-close-pop").length) &&
      $(".btn-close-pop").click(function (e) {
        region_switcher("", 1);
      });
}
function region_switcher(e = "", i = 0) {
  var n = "";
  "" != e &&
    ("cb_regions" == e
      ? (n = $("#cb_regions").find(":selected").val())
      : 0 < $(e).length && (n = $(e).attr("data-value"))),
    i && $(".form-change-country").addClass("hide"),
    $.ajax({
      url: "/region-switcher",
      type: "POST",
      cache: !1,
      data: { region: n, is_dismiss: i },
      dataType: "json",
      success: function (e) {
        void 0 !== e.url_redirect &&
          "" != e.url_redirect &&
          1 != i &&
          (window.location.href = e.url_redirect);
      },
    });
}
function setCookie(e, i, n) {
  var t,
    o = "";
  n &&
    ((t = new Date()).setTime(t.getTime() + 24 * n * 60 * 60 * 1e3),
    (o = "; expires=" + t.toUTCString())),
    (document.cookie = e + "=" + (i || "") + o + "; path=/");
}
function getCookie(e) {
  var n = e + "=",
    t = decodeURIComponent(document.cookie).split(";");
  for (let i = 0; i < t.length; i++) {
    let e = t[i];
    for (; " " == e.charAt(0); ) e = e.substring(1);
    if (0 == e.indexOf(n)) return e.substring(n.length, e.length);
  }
  return "";
}
