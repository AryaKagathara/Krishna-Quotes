/**
 * Krishna Quotes Page Script
 * -------------------------
 * Fetches quotes from data.json and displays a random one on every load.
 */

document.addEventListener('DOMContentLoaded', async () => {
    const mainContainer = document.getElementById('mainContainer');
    const quoteTextElement = document.getElementById('quoteText');
    const titleElement = document.getElementById('title');
    const krishnaImage = document.getElementById('krishnaImage');

    // Smooth appearance animation
    setTimeout(() => {
        mainContainer.classList.add('loaded');
    }, 100);

    try {
        const response = await fetch('./data.json');
        if (!response.ok) {
            throw new Error('Failed to fetch data.json');
        }

        const data = await response.json();
        const quotes = data.quotes;

        if (quotes && quotes.length > 0) {
            // Pick a random quote
            const randomIndex = Math.floor(Math.random() * quotes.length);
            const selectedQuote = quotes[randomIndex];

            // Display the quote with a gentle fade-in effect
            displayQuote(selectedQuote);
        } else {
            quoteTextElement.textContent = "Wisdom is eternal, but I couldn't find the data.";
            quoteTextElement.classList.add('visible');
        }
    } catch (error) {
        console.error('Error fetching quotes:', error);
        quoteTextElement.textContent = "The truth is within, but there was an error loading the words.";
        quoteTextElement.classList.add('visible');
    }

    /**
     * Helper to display quote with animation
     */
    function displayQuote(text) {
        // Ensure the text is wrapped in quotes if it doesn't have them
        const formattedQuote = text.startsWith('"') ? text : `"${text}"`;

        quoteTextElement.textContent = formattedQuote;

        // Brief delay before showing for visual smoothness
        setTimeout(() => {
            quoteTextElement.classList.add('visible');
        }, 300);
    }
});
