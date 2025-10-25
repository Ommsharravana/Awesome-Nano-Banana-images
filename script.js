document.addEventListener('DOMContentLoaded', () => {
    const dashboardContainer = document.getElementById('dashboard-container');

    fetch('README_en.md')
        .then(response => response.text())
        .then(text => {
            const cases = text.split('### Case');
            cases.shift();

            cases.forEach(caseContent => {
                const caseCard = document.createElement('div');
                caseCard.classList.add('case-card');

                const titleMatch = caseContent.match(/\[(.*?)\]/);
                const title = titleMatch ? titleMatch[1] : 'Untitled';

                const h2 = document.createElement('h2');
                h2.textContent = title;
                caseCard.appendChild(h2);

                const images = caseContent.match(/<img src="(.*?)"/g);
                if (images) {
                    images.forEach(imgTag => {
                        const imgSrc = imgTag.match(/src="(.*?)"/)[1];
                        const img = document.createElement('img');
                        img.src = imgSrc;
                        caseCard.appendChild(img);
                    });
                }
                dashboardContainer.appendChild(caseCard);
            });
        });
});
