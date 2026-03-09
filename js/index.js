$(document).ready(function () { // start of document window carrying all functions.
    $(`.navButton`).click(function () { //! hamburger to X function.
        $(`.navButton`).toggleClass(`change`);
    });
	
    $(window).scroll(function () { //! nav height to reduce while scrolling.
        let position = $(this).scrollTop();

        // to check vertical postion of the element.
        if (position >= 200) {
            $(`.navMenu`).addClass(`customNavbar`);
        } else {
            $(`.navMenu`).removeClass(`customNavbar`);
        }
    });
	
    $(window).scroll(function () { //! animation for image ".kator" and text ".missionText".
        let position = $(this).scrollTop();
        
        // to check vertical postion of the element.
        if (position >= 720) {
            $(`.kator`).addClass(`fromLeft`); // for image ".kator".
            $(`.missionText`).addClass(`fromRight`); // for text ".missionText".
        } else {
            $(`.kator`).removeClass(`fromLeft`);
            $(`.missionText`).removeClass(`fromRight`);
        }
    });

    $(`.gallery-list-item`).click(function () { //! attach click events to list items.
        let value = $(this).attr(`data-filter`);
        if (value === "all") {
            $(`.filter`).show(300);
        } else { // if the user clicks on another gallery category that isn't ".all".
            $(`.filter`).not("." + value).hide(300);
            $(`.filter`).filter("." + value).show(300); // to enable each category images when user clicks.
        }
    });
    $(`.gallery-list-item`).click(function () { // for active gallery category. 
        $(this).addClass(`activeItem`).siblings().removeClass(`activeItem`);
    });

    $(window).scroll(function () { //! animation for price cards.
        let position = $(this).scrollTop();
        
        // to check position of the cards.
        if (position >= 5650) {
            $(`.card1`).addClass(`moveFromleft`);
            $(`.card2`).addClass(`moveFrombottom`);
            $(`.card3`).addClass(`moveFromright`);
        } else {
            $(`.card1`).removeClass(`moveFromleft`);
            $(`.card2`).removeClass(`moveFrombottom`);
            $(`.card3`).removeClass(`moveFromright`);
        }
    });
    
    $("body").scrollspy({target: "#nav", offset: 70}); //! Scrollspy
    $("#nav a").on("click", function(event) { // Smooth scrolling
        if(this.hash !== "") { // Check for a hash (#) value.
            event.preventDefault(); // Prevent default scrolling behaviour.
            const hash = this.hash; // Store hash

    		$("html, body").animate({scrollTop: $(hash).offset().top}, 900, function() { // Activate the smooth scrolling
                window.location.hash = hash; // Add hash to URL after the scroll
            } );
        }
    } );
} ); // end of document window carrying all functions.