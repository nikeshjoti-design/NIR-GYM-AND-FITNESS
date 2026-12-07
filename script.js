
// NIR GYM & FITNESS JAVASCRIPT

$(document).ready(function () {

    // Welcome message
    console.log("Welcome to NIR GYM & FITNESS!");

    // Smooth scrolling for links
    $('a[href^="#"]').on("click", function (event) {

        const target = $(this).attr("href");

        if (target.length > 1 && $(target).length) {
            event.preventDefault();

            $("html, body").animate({
                scrollTop: $(target).offset().top
            }, 600);
        }
    });

    // Update footer year
    $("#year").text(new Date().getFullYear());

});
