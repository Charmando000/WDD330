// wrapper for querySelector...returns matching element
export function qs(selector, parent = document) {
  return parent.querySelector(selector);
}

// retrieve data from localstorage
export function getLocalStorage(key) {
  return JSON.parse(localStorage.getItem(key));
}

// save data to local storage
export function setLocalStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// set a listener for both touchend and click
export function setClick(selector, callback) {
  qs(selector).addEventListener("touchend", (event) => {
    event.preventDefault();
    callback();
  });

  qs(selector).addEventListener("click", callback);
}

// NEW FUNCTION
export function renderWithTemplate(
  template,
  parentElement,
  data,
  callback
) {
  parentElement.innerHTML = template;

  if (callback) {
    callback(data);
  }
}

// NEW FUNCTION
export async function loadTemplate(path) {
  const response = await fetch(path);

  const template = await response.text();

  return template;
}

// NEW FUNCTION
export async function loadHeaderFooter() {

  const header = await loadTemplate("/partials/header.html");

  const footer = await loadTemplate("/partials/footer.html");

  const headerElement = document.querySelector("#main-header");

  const footerElement = document.querySelector("#main-footer");

  renderWithTemplate(header, headerElement);

  renderWithTemplate(footer, footerElement);
}

export function getParam(param) {

  const params =
    new URLSearchParams(
      window.location.search
    );

  return params.get(param);
}