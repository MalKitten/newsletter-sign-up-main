# Frontend Mentor - Newsletter sign-up form with success message solution

This is a solution to the [Newsletter sign-up form with success message challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)


## Overview

### The challenge

Users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting the form
- See form validation messages if:
  - The field is left empty
  - The email address is not formatted correctly
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./screenshot.png)

### Links

- Solution URL: [https://github.com/MalKitten/newsletter-sign-up-main/]
- Live Site URL: [https://malkitten.github.io/newsletter-sign-up-main/]

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- TypeScript ( Just to practice TS )

### What I learned

I've decided to practice writing TS starting with this simple project to practice what I know.

The script file checks the elements called from the DOM at the start of the file to insure none returns null or the wrong element, or the scripts thows the appropaite error, in case of typos or any later changes:

```ts
elementArr.forEach(([el, nodeName, name]) => {
  if (!el) {
    throw new Error(`Calling ${name} does not return an element!`);
  } else if (el.nodeName !== nodeName) {
    throw new Error(`Calling ${name} returns the wrong element!`);
  } 
});
```

### Continued development

I will focus on writing better TypeScript code in future projects.

## Author

- Frontend Mentor - [https://www.frontendmentor.io/profile/MalKitten]