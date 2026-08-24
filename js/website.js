'use strict';  {
    // メニュー表示非表示
    $(function(){
        $('.menu__btn').on('click',function(){
            $('.nav').toggleClass('active');
            $('.main').toggleClass('is-dim');
        });

        $('.close__btn, .nav__item a').on('click',function(){
            $('.nav').removeClass('active');
            $('.main').removeClass('is-dim');
        });
    });

    // fadeIn
    $(window).on('load scroll',function(){
        const fadeIn = $('.fadeIn');

        fadeIn.each(function() {
            const boxOffset = $(this).offset().top;
            const scrollPos = $(window).scrollTop();
            const wh = $(window).height();
            if(scrollPos > boxOffset - wh + 180){
                $(this).addClass('animated');
            }
        });
    });

}