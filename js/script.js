/* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */
/* Code Outline */
/* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */

/*
General:
    1. Theme switcher (option 3 🔥)
    2. MOBILE navigation menu (extra)

Contact Form:
    3. Form validation (option 6 🔥)
        3.1. Full name
        3.2. Email address
        3.3. Phone number
        3.4. Company name (no validation needed)
        3.5. Message box
        3.6. Submission
    4. Character counter (extra)

Show/Hide Content (option 1 🔥):
    5. MOBILE About/Projects page
    6. MOBILE Services page

Dynamic Content Update (option 4 🔥):
    7. About page image switcher
*/

/* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */
/* 1. Theme switcher (option 3) */
/* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */

const btnTheme = document.getElementById("btnTheme");

// localStorage saves user preferences to browser
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("darkMode");
  btnTheme.textContent = "Dark";
}

btnTheme.addEventListener("click", () => {
  document.body.classList.toggle("darkMode");

  // Create and update "theme" key in localStorage
  if (document.body.classList.contains("darkMode")) {
    btnTheme.textContent = "Dark";
    localStorage.setItem("theme", "dark");
  } else {
    btnTheme.textContent = "Light";
    localStorage.setItem("theme", "light");
  }
});

/* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */
/* 2. MOBILE navigation menu */
/* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */

const btnMenu = document.getElementById("btnMenu");
const sideMenu = document.getElementById("navbar");

btnMenu.addEventListener("click", () => {
  sideMenu.classList.toggle("menuOpen");
});

// Close menu when clicking outside
document.addEventListener("click", (event) => {
  // .target identifies the clicked HTML element
  // .contains checks if the HTML element is inside the variable
  // ! flips the bool from .contains
  // The click HTML element should also be outside the header's menu button
  if (!sideMenu.contains(event.target) && !btnMenu.contains(event.target)) {
    sideMenu.classList.remove("menuOpen");
  }
});

/* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */
/* 3. Contact form validation (option 6) */
/* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */

const form = document.getElementById("userInputs");

// form is null on other pages; check if it exists first
if (form) {
  const nameInput = document.getElementById("inputName");
  const emailInput = document.getElementById("inputEmail");
  const phoneInput = document.getElementById("inputPhone");
  // const companyInput = document.getElementById("inputCompany"); // No validation needed
  const msgInput = document.getElementById("inputMessage");
  const errorMsg = document.getElementById("validationMsg"); // One message box for all errors + successful submission

  /* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */
  /* 3.1. Full name cannot be blank */
  /* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */

  nameInput.addEventListener("blur", validateName);

  function validateName() {
    nameInput.setCustomValidity("");
    errorMsg.classList.remove("formSuccess");

    // .trim() removes white space from front and end of string
    if (nameInput.value.trim() === "") {
      nameInput.setCustomValidity("Enter your full name.");
    }

    errorMsg.textContent = nameInput.validationMessage;

    return nameInput.checkValidity();
  }

  /* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */
  /* 3.2. Email cannot be blank or an invalid address */
  /* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */

  emailInput.addEventListener("blur", validateEmail);

  function validateEmail() {
    emailInput.setCustomValidity("");
    errorMsg.classList.remove("formSuccess");

    if (emailInput.value.trim() === "") {
      emailInput.setCustomValidity("Enter your email.");
    } else if (emailInput.validity.typeMismatch) {
      emailInput.setCustomValidity("Invalid email address.");
    }

    errorMsg.textContent = emailInput.validationMessage;

    return emailInput.checkValidity();
  }

  /* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */
  /* 3.3. Phone number must be an integer */
  /* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */

  phoneInput.addEventListener("blur", validatePhone);

  function validatePhone() {
    phoneInput.setCustomValidity("");
    errorMsg.classList.remove("formSuccess");

    // isNaN (is Not a Number) still accepts decimals and negative numbers
    // Proper phone number validation would include several checks as well as the "pattern" HTML attribute
    if (phoneInput.value.trim() !== "" && isNaN(phoneInput.value)) {
      phoneInput.setCustomValidity("Invalid phone number.");
    }

    errorMsg.textContent = phoneInput.validationMessage;

    return phoneInput.checkValidity();
  }

  /* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */
  /* 3.4. Company name is not required and does not need validation */
  /* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */

  // Use textContent instead of innerHTML to prevent attacks

  /* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */
  /* 3.5. Message box must contain 5 to 100 characters */
  /* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */

  msgInput.addEventListener("blur", validateMsg);

  function validateMsg() {
    msgInput.setCustomValidity("");
    errorMsg.classList.remove("formSuccess");

    // required: use .trim()
    // .length counts characters in string
    // minlength = 5: use .trim() and .length together
    // max 100 character: don't use .trim()
    if (msgInput.value.trim() === "") {
      msgInput.setCustomValidity("Enter a message.");
    } else if (msgInput.value.trim().length < 5) {
      msgInput.setCustomValidity("Enter at least 5 characters.");
    } else if (msgInput.value.length > 100) {
      msgInput.setCustomValidity("Character limit exceeded.");
    }

    errorMsg.textContent = msgInput.validationMessage;

    return msgInput.checkValidity();
  }

  /* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */
  /* 3.6. Submission */
  /* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */

  form.addEventListener("submit", (e) => {
    // No back-end so submissions should not actually leave the page
    e.preventDefault();

    const nameValid = validateName();
    const emailValid = validateEmail();
    const phoneValid = validatePhone();
    const msgValid = validateMsg();

    if (nameValid && emailValid && phoneValid && msgValid) {
      console.log("Form submitted successfully.");
      errorMsg.classList.add("formSuccess");
      errorMsg.textContent = "Your form has been submitted!";
    } else {
      e.preventDefault();
      errorMsg.classList.remove("formSuccess");
      errorMsg.textContent = "Invalid submission.";
    }
  });

  /* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */
  /* 4. Character counter (message box) */
  /* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */

  const msgCounter = document.getElementById("charCount");

  msgInput.addEventListener("input", function () {
    // .trim() is not used because white space is included for the character limit
    const characterCount = msgInput.value.length;

    msgCounter.textContent = `${characterCount}/100`;

    if (characterCount > 100) {
      msgCounter.classList.add("msgCap");
    } else {
      msgCounter.classList.remove("msgCap");
    }
  });
}

/* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */
/* 5. MOBILE About/Projects page: show/hide content (option 1) */
/* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */

const btnDetails = document.querySelectorAll(".btnDetails");

// .forEach iterates through all instances of the btnDetail class detected by querySelectorAll
btnDetails.forEach(function (currentButton) {
  currentButton.addEventListener("click", function () {
    const card = currentButton.parentElement;
    const btnText = currentButton.querySelector(".btnText");
    const arrow = currentButton.querySelector(".cardArrowDown");
    arrow.classList.toggle("cardArrowUp");

    // Profile and project cards have different styling (display block vs flex)
    if (card.classList.contains("profileCards")) {
      const details = card.querySelector(".profileDetails");
      details.classList.toggle("expandProfile");

      if (details.classList.contains("expandProfile")) {
        btnText.textContent = "Collapse Details";
      } else {
        btnText.textContent = "Expand Details";
      }
    } else if (card.classList.contains("projectCards")) {
      const details = card.querySelector(".projectDetails");
      details.classList.toggle("expandProject");

      if (details.classList.contains("expandProject")) {
        btnText.textContent = "Collapse Details";
      } else {
        btnText.textContent = "Expand Details";
      }
    }
  });
});

/* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */
/* 6. MOBILE Services page: show/hide content (option 1) */
/* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */

const btnServices = document.querySelectorAll(".btnServices");

btnServices.forEach(function (button) {
  button.addEventListener("click", function () {
    // Each .serviceCards <section> contains 2 <div> children
    // The 1st <div> contains the .btnServices <button>
    // The 2nd <div> is assigned the .serviceDetails class
    // Therefore, chaining .parentElement is needed to step out to the parent's parent in the DOM tree
    const card = button.parentElement.parentElement;
    const details = card.querySelector(".serviceDetails");

    details.classList.toggle("expandService");
    button.classList.toggle("arrowDown");
  });
});

/* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */
/* 7. About page: dynamic content update (option 4) */
/* 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥 */

const btnCat = document.getElementById("btnCat");
let catMode = false;

// btnCat is null on other pages; check if it exists
if (btnCat) {
  btnCat.addEventListener("click", function () {
    const img1 = document.getElementById("pfp1");
    const img2 = document.getElementById("pfp2");
    const img3 = document.getElementById("pfp3");
    const img4 = document.getElementById("pfp4");

    // Toggle catMode bool
    catMode = !catMode;

    if (catMode) {
      img1.src = "images/cat1.png";
      img1.alt = "Cat in sunset.";

      img2.src = "images/cat2.png";
      img2.alt = "Cat laying in sun.";

      img3.src = "images/cat3.png";
      img3.alt = "Cat close-up.";

      img4.src = "images/cat4.png";
      img4.alt = "Cat close-up.";
    } else {
      img1.src = "images/profile1.png";
      img1.alt = "George Papazian profile picture.";

      img2.src = "images/profile2.png";
      img2.alt = "Gil Barros profile picture.";

      img3.src = "images/profile3.png";
      img3.alt = "Joanna Zander profile picture.";

      img4.src = "images/profile4.png";
      img4.alt = "Jimmy Choi profile picture.";
    }
  });
}
