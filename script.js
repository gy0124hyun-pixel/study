// Initialize
document.addEventListener('DOMContentLoaded', () => {

    // Tab Interface Logic
    const navBtns = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.feature-section');

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            navBtns.forEach(b => b.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });

    // Feature 5: Save Observation to Local File
    const saveObsBtn = document.getElementById('saveObsBtn');
    if (saveObsBtn) {
        saveObsBtn.addEventListener('click', () => {
            const memo = document.getElementById('f5-memo').value;
            const domain = document.getElementById('f5-domain').value;
            const type = document.getElementById('f5-type').value;

            if (!memo) {
                alert('내용을 입력해주세요!');
                return;
            }

            const date = new Date().toLocaleDateString();
            const content = `[유아 관찰 기록]\n\n날짜: ${date}\n영역: ${domain}\n유형: ${type}\n\n[내용]\n${memo}`;

            const blob = new Blob([content], { type: 'text/plain' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `관찰기록_${date.replace(/\./g, '').replace(/ /g, '_')}.txt`;
            a.click();
            window.URL.revokeObjectURL(url);
        });
    }

    console.log("Teacher's Partner Loaded - AI Features Removed");
});
