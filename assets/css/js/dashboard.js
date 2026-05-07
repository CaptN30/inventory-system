
function getSales() {
    return getData("sales") || [];
}

// 📅 CREATE SIMPLE CALENDAR (CURRENT MONTH)
function generateCalendar() {

    const calendar = document.getElementById("calendar");

    let today = new Date();
    let year = today.getFullYear();
    let month = today.getMonth();

    let firstDay = new Date(year, month, 1).getDay();
    let daysInMonth = new Date(year, month + 1, 0).getDate();

    calendar.innerHTML = "";

    // empty boxes before month starts
    for (let i = 0; i < firstDay; i++) {
        calendar.innerHTML += `<div></div>`;
    }

    // days
    for (let day = 1; day <= daysInMonth; day++) {

        let fullDate = `${year}-${String(month + 1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;

        calendar.innerHTML += `
        <button 
            onclick="selectDate('${fullDate}')"
            class="p-2 bg-gray-100 hover:bg-blue-200 rounded"
        >
            ${day}
        </button>
        `;
    }
}

// 📊 WHEN USER CLICKS A DATE
function selectDate(date) {

    document.getElementById("selectedDate").innerText = date;

    let sales = getSales();

    let filtered = sales.filter(s => 
        s.timestamp && s.timestamp.startsWith(date)
    );

    let total = filtered.reduce((sum, s) => sum + Number(s.total), 0);

    document.getElementById("calendarTotal").innerText = "₱" + total;
}

// INIT
generateCalendar();