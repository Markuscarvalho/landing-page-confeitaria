$(document).ready(function() {
    $('#mobile-btn').on('click', function () {
        $('#mobile-menu').toggleClass('active');
        $('#mobile-btn').find('i').toggleClass('fa-x');
    });

    const sections = $('section');
    const navItems = $('.nav-item');

    $(window).on('scroll', function () {
        const header = $('header'); 
        const scrollPosition = $(window).scrollTop();

        if (scrollPosition <= 0) {
            header.css('box-shadow', 'none');
        } else {
           
            header.css('box-shadow', '5px 1px 5px rgba(0,0,0,0.1)');
        }

        let activeSectionIndex = 0;
        const headerHeight = header.outerHeight();

        sections.each(function(i) {
            const section = $(this);
            const sectionTop = section.offset().top - headerHeight - 96; 
            const sectionBottom = sectionTop + section.outerHeight();

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                activeSectionIndex = i;
                return false; 
            }
        });

        navItems.removeClass('active');
        navItems.eq(activeSectionIndex).addClass('active');
    });

    ScrollReveal().reveal('#cta', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

   ScrollReveal().reveal('.dish', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

      ScrollReveal().reveal('#testimonial-cheff', {
        origin: 'left',
        duration: 1000,
        distance: '20%'
    });

      ScrollReveal().reveal('.feedback', {
        origin: 'right',
        duration: 1000,
        distance: '20%'
    });

    
});