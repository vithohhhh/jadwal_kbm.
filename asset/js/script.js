document.addEventListener('DOMContentLoaded', () => {

    const tabs = document.querySelectorAll('.day-tab');
    const indicator = document.getElementById('tab-indicator');
    const contents = document.querySelectorAll('.schedule-content');
    const dateDisplay = document.getElementById('current-date');
    const statsDisplay = document.getElementById('stats-display');

    function moveIndicator(tab) {
        indicator.style.width = `${tab.offsetWidth}px`;
        indicator.style.left = `${tab.offsetLeft}px`;
        tabs.forEach(t => t.classList.remove('text-white'));
        tab.classList.add('text-white');
    }

    const initialTab = document.querySelector('.day-tab[data-day="senin"]');
    moveIndicator(initialTab);

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const day = tab.getAttribute('data-day');
            moveIndicator(tab);

            contents.forEach(content => {
                content.classList.remove('active');
                content.style.display = 'none';
            });

            const activeContent = document.getElementById(`content-${day}`);
            activeContent.style.display = 'block';

            setTimeout(() => {
                activeContent.classList.add('active');
            }, 10);

            updateStats(day);
        });
    });

    document.body.addEventListener('click', (e) => {
        if (e.target.classList.contains('ripple-effect')) {
            const button = e.target;
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            ripple.classList.add('ripple');

            button.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        }
    });

    function updateDateTime() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const dateStr = now.toLocaleDateString('id-ID', options);
        const timeStr = now.toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        dateDisplay.innerText = `${dateStr} • ${timeStr}`;
    }

    setInterval(updateDateTime, 1000);
    updateDateTime();

    function updateStats(day) {
        const content = document.getElementById(`content-${day}`);
        const rows = content.querySelectorAll('tbody tr:not(.bg-\\[\\#f8fafc\\])');
        statsDisplay.innerText = `Total: ${rows.length} Mata Pelajaran`;
    }

    updateStats('senin');

    window.addEventListener('resize', () => {
        const activeTab = document.querySelector('.day-tab.text-white');
        if (activeTab) moveIndicator(activeTab);
    });
});