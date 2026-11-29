
async function includeHTML() {
    const elements = document.querySelectorAll('[data-include]');

    for (const element of elements) {
        const file = element.getAttribute('data-include');

        try {
            const response = await fetch(file);

            if (!response.ok) {
                throw new Error(`Erreur HTTP : ${response.status}`);
            }

            const html = await response.text();
            element.innerHTML = html;

        } catch (error) {
            console.error(`Impossible de charger ${file} :`, error);
        }
    }
}

document.addEventListener('DOMContentLoaded', includeHTML);
