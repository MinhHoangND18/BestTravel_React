function re_arrange_cabin(e) {
  $("#re_arrange_cabin_" + e).show(),
    $("#re_arrange_cabin_text_" + e).hide(),
    $("#re_arrange_cabin_guide_" + e).hide();
}
function hide_re_arrange_cabin(e) {
  $("#re_arrange_cabin_" + e).hide(),
    $("#re_arrange_cabin_text_" + e).show(),
    $("#re_arrange_cabin_guide_" + e).show();
}
function change_cabin(e, a) {
  for (
    var n = $("#num_cabin_" + e + " option:selected").val(), i = 1;
    i <= a;
    i++
  ) {
    var r = "#" + e + "_cabin_" + i;
    i <= n ? $(r).show() : $(r).hide();
  }
  object_change_info("change_cabin", e);
}
function check_error_check_rates(e, a) {
  var n = !1;
  if ("change_cabin" == $("#object_change_" + e).val()) {
    for (
      var i = $("#num_cabin_" + e + " option:selected").val(), r = 0;
      r <= a;
      r++
    )
      $("#" + e + "_type_" + r).prop("name", ""),
        $("#" + e + "_adults_" + r).prop("name", ""),
        $("#" + e + "_children_" + r).prop("name", ""),
        $("#" + e + "_infants_" + r).prop("name", "");
    for (r = 1; r <= i; r++) {
      $("#" + e + "_type_" + r).prop("name", e + "_type_" + r),
        $("#" + e + "_adults_" + r).prop("name", e + "_adults_" + r),
        $("#" + e + "_children_" + r).prop("name", e + "_children_" + r),
        $("#" + e + "_infants_" + r).prop("name", e + "_infants_" + r);
      var t = parseInt($("#" + e + "_type_" + r + " option:selected").val()),
        _ = parseInt($("#" + e + "_adults_" + r + " option:selected").val()),
        l = parseInt($("#" + e + "_children_" + r + " option:selected").val()),
        c = parseInt($("#" + e + "_infants_" + r + " option:selected").val());
      $("#" + e + "_errors_" + r).hide(),
        $("#" + e + "_errors_" + r + "_1").hide(),
        $("#" + e + "_errors_" + r + "_2").hide(),
        $("#" + e + "_errors_" + r + "_3").hide(),
        3 < _ + l + c
          ? ($("#" + e + "_errors_" + r).show(),
            $("#" + e + "_errors_" + r + "_1").show(),
            (n = !0))
          : _ + l == 0
          ? ($("#" + e + "_errors_" + r).show(),
            $("#" + e + "_errors_" + r + "_2").show(),
            (n = !0))
          : _ + l != 1 &&
            3 == t &&
            ($("#" + e + "_errors_" + r).show(),
            $("#" + e + "_errors_" + r + "_3").show(),
            (n = !0));
    }
  }
  return n;
}
function select_radio(e = "", a = "") {
  e &&
    ($("#" + e).is(":checked")
      ? $(".label-input[for='" + e + "']").addClass("check-radio")
      : $("." + a).removeClass("check-radio"));
}
function object_change_info(e, a) {
  $("#object_change_" + a).val(e);
  var e = $("#object_change_" + a).val(),
    n = 4;
  if (
    (0 < $("#form_ck_rate_child_age_policy").length &&
      ((v = $("#form_ck_rate_child_age_policy").val()), !isNaN(v)) &&
      0 < v &&
      (n = $("#form_ck_rate_child_age_policy").val()),
    "change_cabin" == e)
  ) {
    var i = $("#num_cabin_" + a + " option:selected").val(),
      r = 0,
      t = 0,
      _ = 0,
      l = " option:selected";
    null == i && ((i = $("#num_cabin_" + a).val()), (l = ""));
    for (var c = 1; c <= i; c++)
      (r += parseInt($("#" + a + "_adults_" + c + l).val())),
        (t += parseInt($("#" + a + "_children_" + c + l).val())),
        0 < $("#" + a + "_infants_" + c + l).length &&
          (_ += parseInt($("#" + a + "_infants_" + c + l).val()));
    if (0 < $("#travellerContent").length)
      for (var t = 0, _ = 0, o = 1, s = 1; s <= 6; s++) {
        for (var h = 0, d = 0, c = 1; c <= 3; c++) {
          var b = $("#" + a + "_chdinf_" + s).val();
          c <= b &&
            0 < b &&
            ((b = $("#children_birthday_" + a + "_" + o).val()),
            parseInt(b) > n ? (t++, h++) : (_++, d++)),
            o++;
        }
        $("#" + a + "_children_" + s).val(h),
          $("#" + a + "_infants_" + s).val(d);
      }
    $("#adults_" + a).val(r),
      $("#children_" + a).val(t),
      $("#infants_" + a).val(_);
    var v = 1 < r ? r + " " + i18n.label_adults : r + " " + i18n.label_adult,
      e = "",
      u = t + _;
    0 < u &&
      (e =
        ", " +
        (e =
          1 < u ? u + " " + i18n.label_children : u + " " + i18n.label_child)),
      $("#btnCabinSelect").html(v + e);
  }
  children_birthday_form(a), height_cabin_mobile();
}
function check_number_cabin(e) {
  $("input[name='" + e + "']:checked").val()
    ? $(".label-input").addClass("check-radio")
    : $(".label-input").removeClass("check-radio");
}
function change_tour_person(e, a) {
  if (null == e) return !1;
  var n = $("#" + e),
    i = $(n).val(),
    r = 5,
    t = 0,
    r =
      (null != $(n).attr("data-max") &&
        0 < parseInt($(n).attr("data-max")) &&
        (r = parseInt($(n).attr("data-max"))),
      null != $(n).attr("data-min") &&
        0 < parseInt($(n).attr("data-min")) &&
        (t = parseInt($(n).attr("data-min"))),
      "plus" == (a = null == a ? "minus" : a) && i < r && (i = parseInt(i) + 1),
      "minus" == a && t < i && (i = parseInt(i) - 1),
      $(n).val(i),
      e.split("_")),
    a = $("#adults_" + r[1]).val(),
    t = $("#children_" + r[1]).val(),
    n = $("#infants_" + r[1]).val(),
    i = 1 < a ? a + " " + i18n.label_adults : a + " " + i18n.label_adult,
    e = "",
    a =
      (0 < t &&
        (e =
          ", " +
          (e =
            1 < t
              ? t + " " + i18n.label_children
              : t + " " + i18n.label_child)),
      "");
  0 < n &&
    (a =
      ", " +
      (a = 1 < n ? n + " " + i18n.label_infants : n + " " + i18n.label_infant)),
    $("#btnCabinSelect").html(i + e + a),
    children_birthday_form(r[1]),
    height_cabin_mobile();
}
function change_person(e, a) {
  if (null == e) return !1;
  var n,
    i = $("#" + e),
    r = $(i).val(),
    t = 2,
    a =
      (0 < $("#maxPerson").length &&
        0 < parseInt($("#maxPerson").val()) &&
        (t = $("#maxPerson").val()),
      "plus" == (a = null == a ? "minus" : a) &&
        r < t &&
        -1 != e.indexOf("adults") &&
        (r = parseInt(r) + 1),
      "plus" == a &&
        r < 3 &&
        -1 != e.indexOf("chdinf") &&
        (r = parseInt(r) + 1),
      "minus" == a && 0 < r && (r = parseInt(r) - 1),
      e.split("_"));
  3 == a.length &&
    ((e = $("#" + a[0] + "_adults_" + a[2]).val()),
    (n = $("#" + a[0] + "_children_" + a[2]).val()),
    "adults" == a[1] ? (e = r) : (n = r),
    0 < (e = parseInt(e) + parseInt(n)) && e < t + 3 && $(i).val(r),
    object_change_info("change_cabin", a[0])),
    height_cabin_mobile();
}
function add_more_cabin(e, a) {
  $("#num_cabin_" + a).val();
  var n = e;
  $("#num_cabin_" + a).val(n);
  for (var i = 1; i <= 6; i++)
    i <= n
      ? $("#" + a + "_cabin_" + i).show()
      : $("#" + a + "_cabin_" + i).hide();
  height_cabin_mobile();
}
function hideSelectCabin() {
  $(".travellerContent").hide(),
    $("body").removeClass("body-hide-scroll"),
    $(".bgr-color-mobile").remove(),
    $(".list-select-cabin").css("bottom", ""),
    0 < $("#tourPersons").length && $("#tourPersons").hide();
}
function call_check_rate() {
  0 < $("#btn_check_rate").length && $("#btn_check_rate").click();
}
function remove_cabin() {
  $("#travellerContent .icon-remove").click(function (e) {
    e.preventDefault();
    var l = $(this).attr("data-target"),
      e = $("#arrange_tour_id").val(),
      a = l.replace("cabin", "adults"),
      a = ($(a).val(0), l.replace("cabin", "children")),
      a = ($(a).val(0), l.replace("cabin", "infants")),
      a = ($(a).val(0), l.replace("cabin", "chdinf")),
      c = ($(a).val(0), !1),
      a =
        ($(".cabin-arm").each(function (e) {
          var a,
            n,
            i,
            r,
            t,
            _ = "#" + $(this).attr("id");
          (c = _ == l ? !0 : c) &&
            e < 5 &&
            ((e = "#" + $(this).next().attr("id")),
            (a = []),
            $(e + " .cb-child").each(function (e) {
              a.push($(this).val());
            }),
            $(_ + " .cb-child").each(function (e) {
              $(this).val(a[e]);
            }),
            (n = _.replace("cabin", "adults")),
            (i = _.replace("cabin", "children")),
            (_ = _.replace("cabin", "type")),
            (r = e.replace("cabin", "adults")),
            (t = e.replace("cabin", "children")),
            (e = e.replace("cabin", "type")),
            $(n).val($(r).val()),
            $(i).val($(t).val()),
            $(_).val($(e).val()));
        }),
        object_change_info("change_cabin", e),
        $("#num_cabin_" + e).val()),
      a = parseInt(a) - 1;
    $("#num_cabin_" + e).val(a),
      $("#" + e + "_cabin_" + (1 + a)).hide(),
      height_cabin_mobile();
  });
}
function show_cabin_arrange() {
  $("#btnCabinSelect").click(function (e) {
    e.preventDefault();
    e = $(this).attr("data-target");
    if (0 == $(e).length) return !1;
    $(e).is(":visible") ? $(e).hide() : $(e).show(),
      $("body").addClass("body-hide-scroll"),
      $(".check_rate_form__content__person__input").append(
        $("<div class='bgr-color-mobile' onclick='bgr_show()'></div>")
      ),
      height_cabin_mobile();
  });
}
function bgr_show() {
  is_mobile_screen() &&
    0 < $(".bgr-color-mobile").length &&
    $(".bgr-color-mobile").click(function () {
      $("#travellerContent").hide(),
        $(".bgr-color-mobile").remove(),
        $("body").removeClass("body-hide-scroll");
    });
}
$(document).ready(function () {
  $(document).mouseup(function (e) {
    var a = $(".travellerContent");
    a.is(e.target) ||
      0 !== a.has(e.target).length ||
      (a.hide(), hideSelectCabin());
  }),
    0 < $("#btnCabinSelect").length && (show_cabin_arrange(), remove_cabin()),
    0 < $("#select_cabin_number").length &&
      $("#select_cabin_number").on("change", function () {
        var e = $(this).attr("data-id");
        add_more_cabin(document.getElementById("select_cabin_number").value, e);
      }),
    $(".icon-remove-cabins").click(function (e) {
      hideSelectCabin();
    });
});
