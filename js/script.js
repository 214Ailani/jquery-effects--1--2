
$(document).ready(function() {

    // Hide form on load
    $("#newsSignup").hide();

    // Animate rose into view on page load
    $("#rose").css({
        right: "-100px",
        opacity: 0
    }).animate({
        right: "100px",
        opacity: 1
    }, "slow");

    // Toggle signup form
    $("#signuplink").click(function(e) {
        e.preventDefault();

        $("#newsSignup").slideToggle();

        var text = $("#openclose").text();

        if (text === "+") {
            $("#openclose").text("-");
        } else {
            $("#openclose").text("+");
        }
    });

    // Slogan hover effect (with required easing + callback)
    $("#slogan").hover(
        function() {
            $(this).fadeOut("normal", "linear", function() {
                $(this)
                    .text("Hand Picked Just for You")
                    .fadeIn("slow", "swing");
            });
        },
        function() {
            $(this).fadeOut("fast", "swing", function() {
                $(this)
                    .text("The Power of Flowers")
                    .fadeIn("slow", "linear");
            });
        }
    );

    // Form submit event
    $("#newsSignup").submit(function(e) {
        e.preventDefault();

        alert("Thank you for registering");

        $("#newsSignup").slideUp();
        $("#signuplink").fadeTo("slow", 0.3);
    });

});