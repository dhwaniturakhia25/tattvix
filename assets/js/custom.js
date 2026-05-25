jQuery(document).ready(function ($) {

  // HEADER FIXED
  $(window).scroll(function () {
    if ($(this).scrollTop() > 200) {
      $("body").addClass("header-fixed");
    } else {
      $("body").removeClass("header-fixed");
    }
  });

  // MOBILE DROPDOWN
  $(".down-arrow").click(function (e) {
    e.stopPropagation();

    const parentLi = $(this).closest("li");

    if (parentLi.hasClass("active")) {
      parentLi.removeClass("active");
    } else {
      $(".navbar-menu li").removeClass("active");
      parentLi.addClass("active");
    }
  });

  // DESKTOP MENU HOVER
  $(".navbar-menu > li").mouseenter(function () {

    if ($(window).width() >= 992) {

      let megaWrapper = $(this).find(".mega-wrapper");

      // REMOVE ALL ACTIVE
      megaWrapper.find(".tab-btn").removeClass("active");
      megaWrapper.find(".tab-content").removeClass("active");

      // FIRST TAB ACTIVE
      let firstBtn = megaWrapper.find(".tab-btn").first();

      firstBtn.addClass("active");

      let firstTab = firstBtn.data("tab");

      megaWrapper.find("#" + firstTab).addClass("active");
    }
  });

  // WHEN CURSOR OUTSIDE MENU
  $(".navbar-menu > li").mouseleave(function () {

    if ($(window).width() >= 992) {

      let megaWrapper = $(this).find(".mega-wrapper");

      // RESET ALL
      megaWrapper.find(".tab-btn").removeClass("active");
      megaWrapper.find(".tab-content").removeClass("active");

      // AGAIN FIRST MENU ACTIVE
      let firstBtn = megaWrapper.find(".tab-btn").first();

      firstBtn.addClass("active");

      let firstTab = firstBtn.data("tab");

      megaWrapper.find("#" + firstTab).addClass("active");
    }
  });

  // TAB HOVER
  $(".tab-btn").hover(function () {

    if ($(window).width() >= 992) {

      let currentBtn = $(this);

      let megaWrapper = currentBtn.closest(".mega-wrapper");

      megaWrapper.find(".tab-btn").removeClass("active");
      megaWrapper.find(".tab-content").removeClass("active");

      currentBtn.addClass("active");

      let tabID = currentBtn.data("tab");

      megaWrapper.find("#" + tabID).addClass("active");
    }
  });

  // MOBILE MENU
  $(".mobile-toggle").click(function () {
    $("body").toggleClass("mobile-open");
  });

  // MOBILE LINK CLICK
  $(".nav-links").click(function (e) {

    if ($(window).width() <= 991) {

      e.preventDefault();

      const link = $(this).attr("href");

      $("body").removeClass("mobile-open");

      setTimeout(function () {
        window.location.href = link;
      }, 100);
    }
  });

  // MOBILE TAB
  // if ($(window).width() <= 991) {

  //   $(".mobile-tab-content").hide();
  //   $(".tab-content").hide();

  //   $(".tab-btn").click(function () {

  //     let currentBtn = $(this);
  //     let tabId = currentBtn.data("tab");
  //     let megaWrapper = currentBtn.closest(".mega-wrapper");

  //     megaWrapper.find(".tab-btn").removeClass("active");

  //     currentBtn.addClass("active");

  //     megaWrapper.find(".mobile-tab-content-clone").remove();

  //     let currentContent = megaWrapper.find("#" + tabId);

  //     let clone = currentContent.clone();

  //     clone
  //       .removeClass("tab-content")
  //       .addClass("mobile-tab-content-clone")
  //       .show();

  //     currentBtn.after(clone);

  //     clone.hide().slideDown();
  //   });
  // }
if ($(window).width() <= 991) {

  $('.mobile-tab-content').hide();
  $('.tab-content').hide();

  $('.tab-btn').click(function (e) {

    e.stopPropagation();

    let currentBtn = $(this);
    let tabId = currentBtn.data('tab');
    let megaWrapper = currentBtn.closest('.mega-wrapper');

    let existingClone = megaWrapper.find(
      '.mobile-tab-content-clone[data-tab="' + tabId + '"]'
    );

    // SAME TAB CLICK AGAIN
    if (existingClone.length) {

      existingClone.slideUp(function () {
        $(this).remove();
      });

      currentBtn.removeClass('active');

      return;
    }

    // REMOVE ACTIVE FROM ALL FIRST
    megaWrapper.find('.tab-btn').removeClass('active');

    // REMOVE OLD CONTENT
    megaWrapper.find('.mobile-tab-content-clone').slideUp(function () {
      $(this).remove();
    });

    // ADD ACTIVE TO CURRENT
    currentBtn.addClass('active');

    // CURRENT CONTENT
    let currentContent = megaWrapper.find('#' + tabId);

    let clone = currentContent.clone();

    clone
      .removeClass('tab-content')
      .removeClass('active')
      .addClass('mobile-tab-content-clone')
      .attr('data-tab', tabId)
      .show();

    currentBtn.after(clone);

    clone.hide().slideDown();
  });
}
});