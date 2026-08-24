'use strict'; {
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

    // illustスライド
    document.addEventListener('DOMContentLoaded', function(){
        new Splide ('#illust' , {
            // pc
            type:'loop',
            autoplay: true,
            interval: 4000,
            pauseOnHover: false,
            perPage:3,
            arrows: true,
            pagination: false,
            padding: '5rem',
            focus: 'center',
            speed: 800,
            breakpoints: {
                // sp
                768: {
                    perPage:1,
                }
            }
        }).mount();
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

    // h3のフェードイン
    $(window).on('load scroll',function(){
        const fadeIn = $('.titlefadeIn');

        fadeIn.each(function() {
            const boxOffset = $(this).offset().top;
            const scrollPos = $(window).scrollTop();
            const wh = $(window).height();
            if(scrollPos > boxOffset - wh + 150){
                $(this).addClass('animated');
            }
        });
    });
};

