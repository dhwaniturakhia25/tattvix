jQuery(document).ready(function ($) {
  $(window).scroll(function () {
    if ($(this).scrollTop() > 200) {
      $("body").addClass("header-fixed");
    } else {
      $("body").removeClass("header-fixed");
    }
  });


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

  $(".mobile-toggle").click(function () {
    $("body").toggleClass("mobile-open");
  });

   $('.tab-btn').hover(function () {

    let currentBtn = $(this);

    // CURRENT MEGA MENU ONLY
    let megaWrapper = currentBtn.closest('.mega-wrapper');

    // REMOVE ACTIVE
    megaWrapper.find('.tab-btn').removeClass('active');
    megaWrapper.find('.tab-content').removeClass('active');

    // ADD ACTIVE BUTTON
    currentBtn.addClass('active');

    // GET TAB ID
    let tabID = currentBtn.data('tab');

    // SHOW CURRENT CONTENT
    megaWrapper.find('#' + tabID).addClass('active');

});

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

    if ($(window).width() <= 991) {

      $('.mobile-tab-content').hide();
      $('.tab-content').hide();

      $('.tab-btn').click(function () {
        let currentBtn = $(this);
        let tabId = currentBtn.data('tab');
        let megaWrapper = currentBtn.closest('.mega-wrapper');
        megaWrapper.find('.tab-btn').removeClass('active');
        currentBtn.addClass('active');
        megaWrapper.find('.mobile-tab-content-clone').remove();
        let currentContent = megaWrapper.find('#' + tabId);

        let clone = currentContent.clone();

        clone
          .removeClass('tab-content')
          .addClass('mobile-tab-content-clone')
          .show();

        currentBtn.after(clone);
        clone.hide().slideDown();

      });

    }
});
