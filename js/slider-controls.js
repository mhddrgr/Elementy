/* ==========================================================================
   SLIDER CONTROLS  |  file: slider-controls.js        (OPTIONAL)
   ==========================================================================

   WHAT THIS ADDS
   1. Mouse wheel: scroll up or down to move to the previous or next slide.
   2. Mouse drag: hold the left mouse button and drag the slides sideways.
   3. Smooth dots: clicking a dot glides to its slide instead of jumping.
   4. Calm movement: while the slides move, the hover effects pause, so the
      photos and buttons do not reset as the slides pass under the mouse.

   WHAT YOU DO NOT NEED IT FOR
   Touch screens (swipe), trackpads (sideways swipe) and the dots themselves
   all work without this script. To keep a page pure HTML and CSS, delete the
   <script> line in index.html. This script never changes how a finger taps or
   swipes, so buttons respond to touch in every case.

   HOW TO USE IT
   Put this line just before </body> on your page:
        <script src="js/slider-controls.js" defer></script>
   "defer" means "run this after the page has loaded".
   ========================================================================== */

(function () {
  // Find the row of slides. If the page has no slider, there is nothing to do.
  var track = document.querySelector('.hero__track');
  if (!track) {
    return;
  }

  // ---------- Helper functions ----------

  // How wide one slide is, in pixels. Each slide is exactly as wide as the screen.
  function slideWidth() {
    return track.clientWidth;
  }

  // The number of the slide we are on: 0 is the first, 1 the second, and so on.
  function currentSlide() {
    return Math.round(track.scrollLeft / slideWidth());
  }

  // Glide to a slide by its number. Numbers before the first slide or after the
  // last one are limited, so the slider stops at the ends.
  function goToSlide(number) {
    var last = track.children.length - 1;
    var target = Math.max(0, Math.min(number, last));
    track.scrollTo({ left: target * slideWidth(), behavior: 'smooth' });
  }

  // ---------- 1. Mouse wheel ----------

  var wheelBusy = false; // true while a glide is running: one flick moves one slide

  track.addEventListener('wheel', function (event) {
    // Sideways movement (from a trackpad) is already handled by the browser.
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.deltaY === 0) {
      return;
    }
    event.preventDefault(); // stop the page itself from scrolling as well

    if (wheelBusy) {
      return;
    }
    wheelBusy = true;
    goToSlide(currentSlide() + (event.deltaY > 0 ? 1 : -1));
    setTimeout(function () {
      wheelBusy = false;
    }, 800);
  }, { passive: false });

  // ---------- 2. Mouse drag ----------

  var dragging = false; // true while the left mouse button is held down on the slides
  var pressX = 0;       // where the button went down, in pixels
  var pressScroll = 0;  // the track's scroll position at that moment
  var lastX = 0;        // where the mouse is now
  var movedBy = 0;      // how far the mouse has moved: tells a drag apart from a click

  track.addEventListener('pointerdown', function (event) {
    // Every press starts from a clean state, touch included. This way a finger
    // tap is never mistaken for the end of an earlier mouse drag.
    movedBy = 0;

    // Only the left mouse button starts a drag. Touch is left to the browser.
    if (event.pointerType !== 'mouse' || event.button !== 0) {
      return;
    }
    dragging = true;
    pressX = event.clientX;
    lastX = event.clientX;
    pressScroll = track.scrollLeft;
    track.classList.add('is-dragging'); // CSS switches snapping off while dragging
  });

  // Listen on the whole window, so the drag keeps working if the mouse leaves the slider.
  window.addEventListener('pointermove', function (event) {
    // Only the mouse drags the slides. Finger movement is ignored here,
    // so swipes stay smooth and native.
    if (!dragging || event.pointerType !== 'mouse') {
      return;
    }
    lastX = event.clientX;
    movedBy = Math.max(movedBy, Math.abs(lastX - pressX));
    track.scrollLeft = pressScroll - (lastX - pressX); // the slides follow the mouse
  });

  function stopDragging() {
    if (!dragging) {
      return;
    }
    dragging = false;
    track.classList.remove('is-dragging'); // snapping is back on

    if (movedBy <= 5) {
      return; // it was a click, not a drag, so stay on the current slide
    }

    // On release: move one slide if the drag was longer than 15% of the screen.
    var distance = lastX - pressX;
    var startSlide = Math.round(pressScroll / slideWidth());
    var target = startSlide;
    if (distance < -slideWidth() * 0.15) {
      target = startSlide + 1;
    } else if (distance > slideWidth() * 0.15) {
      target = startSlide - 1;
    }
    goToSlide(target);
  }

  window.addEventListener('pointerup', stopDragging);
  window.addEventListener('pointercancel', stopDragging);

  // A drag must not also count as a click on a slide, which would open its page.
  track.addEventListener('click', function (event) {
    if (movedBy > 5) {
      event.preventDefault();
      event.stopPropagation();
    }
    movedBy = 0; // reset, so the next click works normally
  }, true);

  // Stop the browser's own "drag this link or picture" behaviour.
  track.addEventListener('dragstart', function (event) {
    event.preventDefault();
  });

  // ---------- 3. Smooth dots ----------

  // The dots are ordinary links, so they work even without this script. Here we
  // switch smooth scrolling on for a moment, so the jump to the slide glides.
  var glideTimer = null;
  var dots = document.querySelectorAll('.hero__dot');

  for (var i = 0; i < dots.length; i++) {
    dots[i].addEventListener('click', function () {
      track.classList.add('is-gliding');
      clearTimeout(glideTimer);
      glideTimer = setTimeout(function () {
        track.classList.remove('is-gliding');
      }, 1000);
    });
  }

  // ---------- 4. Calm movement ----------

  // Every scroll (a swipe, a wheel turn, a drag or a dot glide) fires a "scroll"
  // event. While the scrolling lasts, the track gets the class "is-scrolling".
  // hero.css reads that class and pauses the hover effects, so nothing resets as
  // the slides move under the mouse. The class is removed 200 milliseconds after
  // the last scroll, and the hover effects come back.
  var scrollTimer = null;

  track.addEventListener('scroll', function () {
    track.classList.add('is-scrolling');
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(function () {
      track.classList.remove('is-scrolling');
    }, 200);
  }, { passive: true });
})();
