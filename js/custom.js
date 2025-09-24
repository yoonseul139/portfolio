$(function () {
  let con01 = $("#con01").offset().top;
  let con02 = $("#con02").offset().top;
  let con03 = $("#con03").offset().top;
  let con04 = $("#con04").offset().top;
  let con05 = $("#con05").offset().top;
  console.log(con01, con02, con03, con04, con05);

  /*첫 화면*/
  $("#con01 ul li").animate(
    { transform: "translateY(0)" },
    1000,
    "easeOutBounce"
  );
  $("#con01 .bar_left,#con01 .bar_right").animate(
    { transform: "scaleX(1)" },
    1000
  );
  $("#con01 .bar_height").animate({ height: "80%" }, 1000);

  /*con2*/
  let total = $(".panel li").length;
  console.log(total);
  $(".navi li:nth-child(2) span:last-child").text(total);

  /*스크롤 움직이면 네비 색깔 바뀌기*/
  $(window).on("scroll", function () {
    let scroll = $(this).scrollTop();
    console.log(scroll);
    if (scroll >= con02) {
      $("header").addClass("on");
    }

    if (scroll >= con01 && scroll < con02) {
      // console.log("con01입니다");
      $("#navi li").removeClass("on");
      $("#navi li").eq(0).addClass("on");
    } else if (scroll >= con02 && scroll < con03) {
      // console.log("con02입니다");
      $("#navi li").removeClass("on");
      $("#navi li").eq(1).addClass("on");
      $(".self .one")
        .delay(0)
        .animate({ "margin-top": "0px", opacity: "1" }, 600);
      $(".self .two")
        .delay(500)
        .animate({ "margin-top": "0px", opacity: "1" }, 600);
      $(".self .three")
        .delay(1000)
        .animate({ "margin-top": "0px", opacity: "1" }, 600);
      $(".self .four")
        .delay(1500)
        .animate({ "margin-top": "0px", opacity: "1" }, 600);

      let i = 0;
      let stop;
      start();

      /*공통되는 내용 묶어서 함수 만들기*/
      function fade() {
        $(".panel li").stop().fadeOut(); /*패널의 li 전부 페이드아웃*/
        $(".panel li")
          .eq(i) /*패널 li 중 eq(i)자리에 해당하는 것만 페이드인*/
          .stop()
          .fadeIn();
        $(".navi li:nth-child(2) span:first-child").text(i + 1);

        let bar = 25 * (i + 1);
        $(".bar2 > div")
          .stop()
          .animate({ width: `${bar}%` });
      }

      /*함수 만든 것*/
      function start() {
        stop = setInterval(function () {
          if (i == total - 1) {
            i = 0;
          } else {
            i++;
          }
          fade();
        }, 2000);
      }

      $(".next").on("click", function () {
        clearInterval(stop);
        if (i == total - 1) {
          i = 0;
        } else {
          i++;
        }
        fade();
        start();
      });

      $(".prev").on("click", function () {
        clearInterval(stop);
        if (i == 0) {
          i = total - 1;
        } else {
          i--;
        }
        fade();
        start();
      });
    } else if (scroll >= con03 && scroll < con04) {
      // console.log("con03입니다");
      $("#navi li").removeClass("on");
      $("#navi li").eq(2).addClass("on");
      $("#con03").addClass("on");
    } else if (scroll >= con04 && scroll < con05) {
      // console.log("con04입니다");
      $("#navi li").removeClass("on");
      $("#navi li").eq(3).addClass("on");
      $("#con04").addClass("on");
    } else {
      // console.log("con05입니다");
      $("#navi li").removeClass("on");
      $("#navi li").eq(4).addClass("on");
      $("#con05 .box").addClass("on");
    }
  });

  $("header li").on("click", function () {
    let i = $(this).index();
    $("#navi li").removeClass("on");
    $("#navi li").eq(i).addClass("on");
    let target = $("section").eq(i).offset().top;
    $("html, body").animate({ scrollTop: target });
  }); /*스크롤 값을 타겟 값만큼 이동해라*/

  /*우측 네비 클릭하면 해당 페이지로 이동*/
  $("#navi li").on("click", function () {
    let i = $(this).index();
    $("#navi li").removeClass("on");
    $("#navi li").eq(i).addClass("on");
    let target = $("section").eq(i).offset().top;
    $("html, body").animate({ scrollTop: target });
  });

  $(".menu li").on("click", function () {
    let j = $(this).index();
    $(".pic li").hide();
    $(".pic li").eq(j).show();
  });
});
