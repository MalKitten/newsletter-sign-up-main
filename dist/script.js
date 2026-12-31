const signupCard = document.querySelector('.signup');
const picture = document.querySelector('.picture');
const form = document.querySelector('form');
const emailErr = document.querySelector('#email-err');
const emailInput = document.querySelector('input');
const submitBtn = document.querySelector('button');
const elementArr = [
    [signupCard, 'DIV', 'signupCard'],
    [picture, 'IMG', 'picture'],
    [form, 'FORM', 'form'],
    [emailErr, 'SPAN', 'emailErr'],
    [emailInput, 'INPUT', 'emailInput'],
    [submitBtn, 'BUTTON', 'submitBtn']
];
elementArr.forEach(([el, nodeName, name]) => {
    if (!el) {
        throw new Error(`Calling ${name} does not return an element!`);
    }
    else if (el.nodeName !== nodeName) {
        throw new Error(`Calling ${name} returns the wrong element!`);
    }
});
const checkedBefore = { email: false };
submitBtn?.addEventListener('click', () => {
    if (!emailInput?.reportValidity()) {
        checkedBefore.email ||= true;
    }
});
emailInput?.addEventListener('keyup', () => {
    if (emailInput.classList.contains('err') && emailInput.matches(':valid')) {
        emailErr?.classList.remove('vis');
        emailInput.classList.remove('err');
    }
    else if (checkedBefore.email) {
        emailInput.reportValidity();
    }
});
emailInput?.addEventListener('invalid', e => {
    emailErr?.classList.add('vis');
    emailInput?.classList.add('err');
    e.preventDefault();
});
