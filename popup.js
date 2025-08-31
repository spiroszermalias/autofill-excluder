document.addEventListener('DOMContentLoaded', () => {
    const urlInput = document.getElementById('url-input');
    const addButton = document.getElementById('add-button');
    const excludedList = document.getElementById('excluded-list');
    const emptyMessage = document.getElementById('empty-message');

    // Load and display the list of excluded URLs
    const loadUrls = () => {
        chrome.storage.sync.get({ excludedUrls: [] }, (data) => {
            excludedList.innerHTML = ''; // Clear the list first
            if (data.excludedUrls.length === 0) {
                excludedList.appendChild(emptyMessage);
            } else {
                data.excludedUrls.forEach((url, index) => {
                    const listItem = createListItem(url, index);
                    excludedList.appendChild(listItem);
                });
            }
        });
    };

    // Creates a list item for a URL
    const createListItem = (url, index) => {
        const li = document.createElement('li');
        li.className = 'p-3 flex justify-between items-center text-gray-700 text-sm';

        const urlSpan = document.createElement('span');
        urlSpan.textContent = url;
        urlSpan.className = 'truncate';

        const removeButton = document.createElement('button');
        removeButton.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-red-500 hover:text-red-700">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>`;
        removeButton.className = 'ml-2';
        removeButton.title = 'Remove URL';
        removeButton.addEventListener('click', () => removeUrl(index));
        
        li.appendChild(urlSpan);
        li.appendChild(removeButton);
        return li;
    };


    // Add a new URL to the exclusion list
    const addUrl = () => {
        const newUrl = urlInput.value.trim();
        if (newUrl) {
            chrome.storage.sync.get({ excludedUrls: [] }, (data) => {
                const urls = data.excludedUrls;
                if (!urls.includes(newUrl)) {
                    urls.push(newUrl);
                    chrome.storage.sync.set({ excludedUrls: urls }, () => {
                        urlInput.value = '';
                        loadUrls();
                    });
                } else {
                    // Maybe show a small error message later
                    console.log('URL already exists.');
                }
            });
        }
    };

    // Remove a URL from the exclusion list by its index
    const removeUrl = (indexToRemove) => {
        chrome.storage.sync.get({ excludedUrls: [] }, (data) => {
            const urls = data.excludedUrls;
            urls.splice(indexToRemove, 1);
            chrome.storage.sync.set({ excludedUrls: urls }, loadUrls);
        });
    };

    // Event Listeners
    addButton.addEventListener('click', addUrl);
    urlInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addUrl();
        }
    });

    // Initial load
    loadUrls();
});
