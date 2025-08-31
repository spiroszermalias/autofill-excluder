/**
 * @fileoverview This content script runs on web pages to disable autofill
 * if the page's URL matches one in the user's exclusion list.
 */

chrome.storage.sync.get({ excludedUrls: [] }, (data) => {
    const excludedUrls = data.excludedUrls;
    const currentUrl = window.location.href;

    // Check if the current URL starts with any of the excluded URLs.
    // Using startsWith allows a user to block an entire domain (e.g., https://www.example.com)
    // and have it apply to all sub-pages (e.g., https://www.example.com/login).
    const isExcluded = excludedUrls.some(excludedUrl => currentUrl.startsWith(excludedUrl));

    if (isExcluded) {
        console.log('Autofill Excluder: Disabling autofill for this page.');

        // Find all form and input elements and turn off autocomplete.
        const forms = document.querySelectorAll('form');
        const inputs = document.querySelectorAll('input');

        forms.forEach(form => {
            form.setAttribute('autocomplete', 'off');
        });

        inputs.forEach(input => {
            // Using 'new-password' is a common trick to prevent password managers
            // from autofilling, as 'off' is sometimes ignored by browsers.
            // For other fields, we use a random string.
            const autocompleteValue = (input.type === 'password') ? 'new-password' : 'chrome-extension-disabled-' + Math.random();
            input.setAttribute('autocomplete', autocompleteValue);
        });
    }
});
