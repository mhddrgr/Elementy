# Elementy

A minimal, full-screen hero slider built with plain HTML and CSS. Each slide is a photo that opens its own detail page. The main slider page has dots at the bottom centre that jump between slides, with the current slide highlighted. It is designed to be copied: the core is one stylesheet and one block of markup.

**Live demo:** https://mhddrgr.github.io/Elementy/

## Features

- One full-screen slide per screen, with snapping, covering the whole width and height of the screen
- Dots at the bottom centre of the main slider page: tap or click one to jump to its slide, and the current slide is highlighted
- Touch-friendly: dots and links are large enough to tap with a finger, and taps respond at once
- Touch swipe and trackpad scrolling, with no script
- Optional mouse wheel, mouse drag and smooth dot clicks (one small script)
- Each slide links to its own detail page
- Calm motion: the text rises in once when the page opens, and photos zoom slightly on hover with a mouse or trackpad. Hover effects pause while the slides move, so nothing resets as you scroll
- Commented code and BEM class names, so it is easy to read and change
- No frameworks. The core is HTML and CSS only

## Files

| File | What it is |
| --- | --- |
| `index.html` | The main slider page, with the slider and its dots. The slider sits between the `HERO SLIDER` comments |
| `css/hero.css` | The slider's styles, including the dots. It needs no other stylesheet |
| `css/detail.css` | The styles for the detail pages. The detail pages have no dots |
| `js/slider-controls.js` | Optional. Adds mouse wheel, mouse drag, smooth dot clicks and the pause of hover effects while the slides move |
| `slides/slide-1.html` to `slide-4.html` | One detail page per slide |

## Use the slider in your project

1. Copy `css/hero.css` into your project.
2. Copy the slider markup from `index.html`, from the `HERO SLIDER: START` comment down to the `HERO SLIDER: END` comment. The dots are inside that block.
3. In your page's `<head>`, add the font and the stylesheet:

   ```html
   <link rel="preconnect" href="https://fonts.googleapis.com">
   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
   <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500&display=swap">
   <link rel="stylesheet" href="css/hero.css">
   ```

4. Optional: for mouse wheel, mouse drag, smooth dot clicks and the pause of hover effects while the slides move, copy `js/slider-controls.js` and add this just before `</body>`:

   ```html
   <script src="js/slider-controls.js" defer></script>
   ```

Change the paths if your files live in other folders.

To place the slider inside a normal section of a page instead of covering the whole screen, change `position: fixed` in the `.hero` block of `css/hero.css` to `position: relative`, and give `.hero` a height such as `height: 100dvh;`.

## Customise

- Colours, spacing, font, speed and dot sizes are the variables at the top of `css/hero.css`, in the `.hero` block.
- If you add or remove a slide, also change `--hero-slides` in `css/hero.css` to the new number, and add or remove the matching dot.
- To add a slide, copy one `.hero__slide` block, give it a new unique `id`, change its photo, text and link, add a matching dot, and add a page in `slides/`.
- The photos come from [Unsplash](https://unsplash.com) under the [Unsplash License](https://unsplash.com/license). Replace them with your own.

## Browser support

The slider works in modern browsers. The highlighted dot follows the scroll position using scroll-driven animations, which current Chromium-based browsers support. Elsewhere, the highlight moves to the dot you click. Touch screens get no hover effects, so a tap never leaves a zoom switched on.

## License

MIT. See [LICENSE](LICENSE).
