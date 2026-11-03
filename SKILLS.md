---
name: mobile-first-css
description: Enforce a mobile-first CSS workflow using relative units, reusable color and font variables, normal-flow layout patterns, and no forced overrides with !important.
---

# CSS Mobile-First Styling Skill

Apply the following rules to all styling work:

- Always design and implement styles using a mobile-first approach.
- Start with the smallest viewport and add enhancements for larger screens using media queries.
- Prefer relative units such as `rem`, `em`, `%`, `vh`, and `vw` over fixed pixel values.
- Use `clamp()` for fluid typography and spacing when values need to scale smoothly across breakpoints.
- Define reusable color and font variables at the root level and use them throughout the stylesheet.
- Keep color and typography tokens centralized in CSS variables so styles stay consistent and easy to maintain.
- Use semantic, readable class names and keep styles organized by component or section.
- Prefer `display: inline`, `display: block`, and layout patterns that work with normal flow instead of relying on `left`/`right` positioning.
- Avoid `float`-based layouts and do not force behavior with `!important`.
- Use `inline-block` when a small set of elements needs to sit side by side without using absolute positioning.
- Keep spacing, sizing, and typography proportional and responsive rather than fixed to a single device width.
- Prefer maintainable, scalable styling over one-off hacks or overrides.

Example of starter css styling:

```css

*,
*::after,
*::before {
  box-sizing: border-box;
}


:root {
  --color-primary: #1f2937;
  --color-surface: #ffffff;
  --color-text: #111827;
  --font-body: "Inter", sans-serif;
  --font-heading: "Poppins", sans-serif;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
}

body {
  margin: 0;
  background: var(--darkblue);
  font-family: "Manrope", sans-serif;
  color: var(--lightcyan);
}

```

- Always use html blocks like `main`, `section`, `aside`, `blockquote`, and `footer`.
- Use classes like `container`, `main`, `main--title`, `attribution`(in the footer), as such:-

```css

.container {
  width: 95%;
  max-width: 550px;
  margin: 25vh auto 60px;
  text-align: center;
  border-radius: 15px;
  background: var(--dkgrayblue);
}

/* use rem or em or clamp() as needed for the above px values

```

- Use rem or em or clamp() as needed for the above px values


- Handle buttons and inputs like this:-

```css
.main_section input {
  outline: none;
  padding: 1rem 1.5rem;
  border-radius: 5rem;
  width: 100%;
  border: 1px solid var(--prm_des_red);
}

/* input[type=text]:focus {
  background-color:
} */
.main_section button {
  background: var(--grd_second);
  border: none;
  border-radius: 5rem;
  padding: .9rem 1.8rem;
  position: absolute;
  right: 0;
  transition: all 200ms;
  box-shadow: 0px 15px 20px 0px var(--prm_des_red);
  cursor: pointer;
}

.main_section button:hover {
  background: var(--grd_second);
  transform: scale(0.9);
}

```

- @media should always be a mobile first approach as that is easier to handle and makes us write less css code.
- See below for examples of how to handle @media:-

```css 

@media (min-width: 48rem) {
  .card {
    display: inline-block;
    width: 48%;
  }
}
```

- For complex @media that do mobile, tablet and desktop/wider screens do something like this but prefer you change the image `src` dynamically using html or js; rarely css as I do below, remember never use `!important` if there is another way:-

```css

@media (min-width: 412px) {
  header, main {
    max-width: 412px;
    margin: 0 auto;
    background-color: var(--grd_third);
  }
}

@media (min-width: 830px) {
  header, main {
    max-width: none;
    margin-left: 5rem;
  }

  header {
    margin-top: 2rem;
  }

  body {
    background-image: url("../images/bg-pattern-desktop.svg") !important;
    background-repeat: no-repeat;
    background-size: cover;
    background-color: var(--grd_second);
  }

  main {
    display: flex;
    flex-direction: row-reverse;
  }

  .main_section {
    text-align: left;
    width: 100%;
  }

  .main_section p {
    padding: 2rem 0;
    width: 50%;
    line-height: 2;
  }

  .main_section input {
    width: 385px;
  }

  .form__icon-err {
    left: 18rem;
  }

  .main_section button {
    left: 20rem;
  }

  .hero_img {
    background-image: url("../images/hero-desktop.jpg");
    background-size: cover;
    position: absolute;
    margin: 0;
    inset: 0 0 0 auto;
    height: 100vh;
    width: 40%;
  }


}

```

- How to style cards, remember if you can ..set all colors and paddings as variables:-

```css
.card {
  background-color: var(--cardbgdarkblue);
  margin: 4.5rem auto;
  width: 90%;
  max-width: 383.4px;
  padding: 1.2rem;
  border-radius: 1.5rem;
  box-shadow: 0px 30px 0 15px #0c1729, 0px 24px 0 45px #0c192c;
}

```


