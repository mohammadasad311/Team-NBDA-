// ১. ডোনার ও ভলান্টিয়ার ডাটা (এখানে আপনি আরও নাম যোগ করতে পারবেন)
const donors = [
    { name: "মো: তানভীর রহমান", role: "কো-অর্ডিনেটর", group: "O+", location: "নলডাঙ্গা", phone: "01700000001", status: "সক্রিয়" },
    { name: "আরিফ হোসেন", role: "প্রচার সম্পাদক", group: "B+", location: "নলডাঙ্গা", phone: "01700000002", status: "মাঠে আছেন" },
    { name: "মো: জাহিদ হাসান", role: "রক্তদাতা", group: "O+", location: "নলডাঙ্গা বাজার", phone: "01700000003", status: "প্রস্তুত (৯২ দিন)" },
    { name: "সাকিব আল হাসান", role: "রক্তদাতা", group: "A+", location: "সাদুল্লাপুর", phone: "01700000004", status: "প্রস্তুত" }
];

// ডোনার লিস্ট রেন্ডার করা
function renderDonors(list) {
    const container = document.getElementById('donor-list');
    container.innerHTML = list.map(d => `
        <div class="list-item">
            <div>
                <strong>${d.name}</strong> <span style="color:var(--accent); font-weight:800;">(${d.group})</span>
                <p class="sub-text">${d.role} • ${d.location} • ${d.status}</p>
            </div>
            <a href="tel:${d.phone}" class="call-btn"><i class="fas fa-phone"></i> কল</a>
        </div>
    `).join('');
}

// ২. ডার্ক ও লাইট থিম পরিবর্তন
function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    document.getElementById('theme-btn').innerHTML = next === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

// ৩. বাংলা ও ইংরেজি ভাষা পরিবর্তন
let isBangla = true;
function toggleLanguage() {
    isBangla = !isBangla;
    document.getElementById('welcome-msg').innerText = isBangla ? "আসসালামু আলাইকুম, ভলান্টিয়ার!" : "Assalamu Alaikum, Volunteer!";
    document.querySelectorAll('[data-bn]').forEach(el => {
        el.innerText = isBangla ? el.getAttribute('data-bn') : el.getAttribute('data-en');
    });
}

// ৪. রক্তের গ্রুপ ও সার্চ ফিল্টার
function filterBlood(group) {
    const filtered = donors.filter(d => d.group === group);
    renderDonors(filtered.length ? filtered : donors);
}

function searchDonor() {
    const q = document.getElementById('search-input').value.toLowerCase();
    const filtered = donors.filter(d => d.name.toLowerCase().includes(q) || d.group.toLowerCase().includes(q) || d.location.toLowerCase().includes(q));
    renderDonors(filtered);
}

// ৫. অটোমেটিক তারিখ (ইংরেজি, বাংলা ও আরবি)
function loadCalendar() {
    const today = new Date();
    const enDate = today.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' });
    const arDate = new Intl.DateTimeFormat('bn-BD-u-ca-islamic', { day: 'numeric', month: 'long', year: 'numeric' }).format(today);
    document.getElementById('multi-calendar').innerHTML = `<strong>ইংরেজি:</strong> ${enDate} | <strong>হিজরি:</strong> ${arDate}`;
}

// ৬. লাইভ ট্রেন ট্র্যাকার ও RSVP
function openTrainTracker() {
    // বাংলাদেশ রেলওয়ের লাইভ ট্র্যাকিং বা গুগল ম্যাপ লিংক ওপেন করবে
    window.open("https://www.google.com/maps/search/Naldanga+Railway+Station", "_blank");
}

function voteRSVP(status) {
    alert(`ধন্যবাদ! আপনার মতামত "${status}" হিসেবে রেকর্ড করা হয়েছে।`);
}

// অ্যাপ চালু হলে ফাংশনগুলো রান হবে
loadCalendar();
renderDonors(donors);