const moviesData = [
    {
        id: 1,
        name: '十年一品温如言',
        image: 'images/mov.jpg',
        rating: 9.2,
        ratingCount: 125680,
        price: 38,
        description: '类型：爱情 | 时长：105分钟',
        isHot: true,
        dates: ['今天', '明天', '后天'],
        times: [
            { time: '10:30', hall: '2号厅', seats: 50 },
            { time: '13:45', hall: '1号厅', seats: 60 },
            { time: '16:20', hall: '3号厅', seats: 45 },
            { time: '19:00', hall: '2号厅', seats: 50 },
            { time: '21:30', hall: '1号厅', seats: 60 }
        ]
    },
    {
        id: 2,
        name: '好想爱你',
        image: 'images/mov2.jpg',
        rating: 8.8,
        ratingCount: 98650,
        price: 35,
        description: '类型：爱情 | 时长：98分钟',
        isHot: true,
        dates: ['今天', '明天', '后天'],
        times: [
            { time: '11:00', hall: '2号厅', seats: 50 },
            { time: '14:00', hall: '1号厅', seats: 60 },
            { time: '17:30', hall: '3号厅', seats: 45 },
            { time: '20:00', hall: '2号厅', seats: 50 }
        ]
    },
    {
        id: 3,
        name: '不要忘记我爱你',
        image: 'images/mov3.jpg',
        rating: 8.5,
        ratingCount: 87230,
        price: 36,
        description: '类型：剧情 | 时长：112分钟',
        isHot: true,
        dates: ['今天', '明天', '后天'],
        times: [
            { time: '09:45', hall: '3号厅', seats: 45 },
            { time: '12:30', hall: '2号厅', seats: 50 },
            { time: '15:00', hall: '1号厅', seats: 60 },
            { time: '18:00', hall: '3号厅', seats: 45 },
            { time: '20:45', hall: '2号厅', seats: 50 }
        ]
    },
    {
        id: 4,
        name: '长津湖',
        image: 'images/mov4.jpg',
        rating: 9.0,
        ratingCount: 156780,
        price: 42,
        description: '类型：战争 | 时长：185分钟',
        isHot: true,
        dates: ['今天', '明天', '后天'],
        times: [
            { time: '10:00', hall: '1号厅', seats: 60 },
            { time: '14:30', hall: '1号厅', seats: 60 },
            { time: '19:30', hall: '1号厅', seats: 60 }
        ]
    },
    {
        id: 5,
        name: '这个杀手',
        image: 'images/mov5.jpg',
        rating: 8.3,
        ratingCount: 72340,
        price: 33,
        description: '类型：动作 | 时长：95分钟',
        isHot: true,
        dates: ['今天', '明天', '后天'],
        times: [
            { time: '11:30', hall: '3号厅', seats: 45 },
            { time: '14:15', hall: '2号厅', seats: 50 },
            { time: '16:45', hall: '3号厅', seats: 45 },
            { time: '19:15', hall: '2号厅', seats: 50 },
            { time: '21:45', hall: '3号厅', seats: 45 }
        ]
    },
    {
        id: 6,
        name: '我和我的祖国',
        image: 'images/mov6.jpg',
        rating: 9.1,
        ratingCount: 198340,
        price: 40,
        description: '类型：剧情 | 时长：158分钟',
        isHot: false,
        dates: ['明天', '后天', '大后天'],
        times: [
            { time: '10:15', hall: '1号厅', seats: 60 },
            { time: '13:30', hall: '2号厅', seats: 50 },
            { time: '17:00', hall: '1号厅', seats: 60 },
            { time: '20:30', hall: '2号厅', seats: 50 }
        ]
    },
    {
        id: 7,
        name: '流浪地球',
        image: 'images/mov7.jpg',
        rating: 8.9,
        ratingCount: 145670,
        price: 38,
        description: '类型：科幻 | 时长：125分钟',
        isHot: false,
        dates: ['明天', '后天', '大后天'],
        times: [
            { time: '11:00', hall: '2号厅', seats: 50 },
            { time: '14:00', hall: '3号厅', seats: 45 },
            { time: '16:30', hall: '2号厅', seats: 50 },
            { time: '19:00', hall: '3号厅', seats: 45 }
        ]
    },
    {
        id: 8,
        name: '满城尽带黄金甲',
        image: 'images/mov8.jpg',
        rating: 8.4,
        ratingCount: 89230,
        price: 36,
        description: '类型：古装 | 时长：131分钟',
        isHot: false,
        dates: ['明天', '后天', '大后天'],
        times: [
            { time: '10:30', hall: '1号厅', seats: 60 },
            { time: '13:45', hall: '2号厅', seats: 50 },
            { time: '17:15', hall: '1号厅', seats: 60 },
            { time: '20:00', hall: '2号厅', seats: 50 }
        ]
    }
];

let currentUser = null;
let users = JSON.parse(localStorage.getItem('users') || '[]');
let selectedDate = null;
let selectedTimeSlot = null;
let selectedSeats = [];
let currentBookingMovie = null;
let soldSeats = {};

function init() {
    renderMovies();
    renderComingMovies();
    updateCurrentTime();
    checkLoginStatus();
    setupEventListeners();
}

function renderMovies() {
    const hotMovies = moviesData.filter(m => m.isHot);
    const grid = document.getElementById('moviesGrid');
    const movieCount = document.getElementById('movieCount');

    if (movieCount) {
        movieCount.textContent = `（${hotMovies.length}部）`;
    }

    grid.innerHTML = hotMovies.map(movie => `
        <div class="movieCard" data-id="${movie.id}">
            <img src="${movie.image}" alt="${movie.name}">
            <div class="movieInfo">
                <div class="movieTitle">${movie.name}</div>
                <div class="movieRating">
                    <span class="rating">${movie.rating}</span>
                    <span class="ratingCount">${(movie.ratingCount / 10000).toFixed(1)}万人评分</span>
                </div>
                <div class="moviePrice">${movie.price}<span>元</span></div>
                <button class="buyBtn" onclick="openBooking(${movie.id})">特惠购票</button>
            </div>
        </div>
    `).join('');
}

function renderComingMovies() {
    const comingMovies = moviesData.filter(m => !m.isHot);
    const grid = document.getElementById('comingMoviesGrid');

    grid.innerHTML = comingMovies.map(movie => `
        <div class="movieCard" data-id="${movie.id}">
            <img src="${movie.image}" alt="${movie.name}">
            <div class="movieInfo">
                <div class="movieTitle">${movie.name}</div>
                <div class="movieRating">
                    <span class="rating">${movie.rating}</span>
                    <span class="ratingCount">${(movie.ratingCount / 10000).toFixed(1)}万人评分</span>
                </div>
                <div class="moviePrice">${movie.price}<span>元</span></div>
                <button class="buyBtn" onclick="openBooking(${movie.id})">特惠购票</button>
            </div>
        </div>
    `).join('');
}

function setupEventListeners() {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const closeLogin = document.getElementById('closeLogin');
    const closeRegister = document.getElementById('closeRegister');
    const closeBooking = document.getElementById('closeBooking');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const logoutBtn = document.getElementById('logoutBtn');
    const searchInput = document.getElementById('search');
    const searchBtn = document.getElementById('searchBtn');
    const confirmBooking = document.getElementById('confirmBooking');

    if (loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('loginModal').classList.add('active');
        });
    }

    if (registerBtn) {
        registerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('registerModal').classList.add('active');
        });
    }

    if (closeLogin) {
        closeLogin.addEventListener('click', () => {
            document.getElementById('loginModal').classList.remove('active');
        });
    }

    if (closeRegister) {
        closeRegister.addEventListener('click', () => {
            document.getElementById('registerModal').classList.remove('active');
        });
    }

    if (closeBooking) {
        closeBooking.addEventListener('click', () => {
            document.getElementById('bookingModal').classList.remove('active');
            resetBooking();
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
        searchInput.addEventListener('focus', handleSearch);
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
    }

    if (confirmBooking) {
        confirmBooking.addEventListener('click', handleConfirmBooking);
    }

    document.addEventListener('click', (e) => {
        const loginModal = document.getElementById('loginModal');
        const registerModal = document.getElementById('registerModal');
        const bookingModal = document.getElementById('bookingModal');
        const searchResults = document.getElementById('searchResults');

        if (e.target === loginModal) {
            loginModal.classList.remove('active');
        }
        if (e.target === registerModal) {
            registerModal.classList.remove('active');
        }
        if (e.target === bookingModal) {
            bookingModal.classList.remove('active');
            resetBooking();
        }
        if (!searchResults.contains(e.target) && e.target !== searchInput) {
            searchResults.classList.remove('active');
        }
    });
}

function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;

    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        updateUserUI();
        document.getElementById('loginModal').classList.remove('active');
        document.getElementById('loginUsername').value = '';
        document.getElementById('loginPassword').value = '';
        showToast('登录成功！', 'success');
    } else {
        showToast('用户名或密码错误', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value;
    const passwordConfirm = document.getElementById('regPasswordConfirm').value;

    if (users.some(u => u.username === username)) {
        showToast('用户名已存在', 'error');
        return;
    }

    if (password !== passwordConfirm) {
        showToast('两次密码输入不一致', 'error');
        return;
    }

    if (password.length < 6) {
        showToast('密码长度至少6位', 'error');
        return;
    }

    const newUser = { username, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    updateUserUI();
    document.getElementById('registerModal').classList.remove('active');
    document.getElementById('regUsername').value = '';
    document.getElementById('regPassword').value = '';
    document.getElementById('regPasswordConfirm').value = '';
    showToast('注册成功！', 'success');
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserUI();
    showToast('已退出登录', 'success');
}

function checkLoginStatus() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserUI();
    }
}

function updateUserUI() {
    const loginRegister = document.getElementById('loginRegister');
    const userLoggedIn = document.getElementById('userLoggedIn');
    const username = document.getElementById('username');

    if (currentUser) {
        loginRegister.style.display = 'none';
        userLoggedIn.style.display = 'flex';
        username.textContent = currentUser.username;
    } else {
        loginRegister.style.display = 'flex';
        userLoggedIn.style.display = 'none';
    }
}

function handleSearch() {
    const query = document.getElementById('search').value.trim().toLowerCase();
    const resultsContainer = document.getElementById('searchResults');

    if (!query) {
        resultsContainer.classList.remove('active');
        return;
    }

    const results = moviesData.filter(m =>
        m.name.toLowerCase().includes(query) ||
        m.description.toLowerCase().includes(query)
    );

    if (results.length === 0) {
        resultsContainer.innerHTML = '<div class="noResults">暂无电影</div>';
    } else {
        resultsContainer.innerHTML = results.map(movie => `
            <div class="searchItem" onclick="openBooking(${movie.id}); document.getElementById('searchResults').classList.remove('active'); document.getElementById('search').value = '';">
                <img src="${movie.image}" alt="${movie.name}">
                <div class="movieInfo">
                    <h4>${movie.name}</h4>
                    <p>${movie.description}</p>
                </div>
            </div>
        `).join('');
    }

    resultsContainer.classList.add('active');
}

function openBooking(movieId) {
    if (!currentUser) {
        showToast('请先登录', 'error');
        document.getElementById('loginModal').classList.add('active');
        return;
    }

    const movie = moviesData.find(m => m.id === movieId);
    if (!movie) return;

    currentBookingMovie = movie;
    selectedDate = null;
    selectedTimeSlot = null;
    selectedSeats = [];

    document.getElementById('bookingMovieImg').src = movie.image;
    document.getElementById('bookingMovieName').textContent = movie.name;
    document.getElementById('bookingMovieDesc').textContent = movie.description;

    renderDateSelector(movie.dates);
    renderTimeSlots([]);
    renderSeatSelector();

    document.getElementById('selectedSeatsDisplay').textContent = '无';
    document.getElementById('totalPrice').textContent = '0';

    document.getElementById('bookingModal').classList.add('active');
}

function renderDateSelector(dates) {
    const container = document.getElementById('dateSelector');
    container.innerHTML = dates.map((date, index) => `
        <div class="dateItem ${index === 0 ? 'selected' : ''}" data-date="${date}" onclick="selectDate('${date}')">
            <div class="day">${date}</div>
            <div class="weekday">${getWeekday(index)}</div>
        </div>
    `).join('');

    if (dates.length > 0) {
        selectedDate = dates[0];
    }
}

function getWeekday(offset) {
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const today = new Date();
    const dayIndex = (today.getDay() + offset) % 7;
    return weekdays[dayIndex];
}

function selectDate(date) {
    selectedDate = date;
    document.querySelectorAll('.dateItem').forEach(item => {
        item.classList.toggle('selected', item.dataset.date === date);
    });
    if (currentBookingMovie) {
        renderTimeSlots(currentBookingMovie.times);
    }
}

function renderTimeSlots(times) {
    const container = document.getElementById('timeSlots');

    if (!currentBookingMovie || times.length === 0) {
        container.innerHTML = '<p style="color:#999;font-size:14px;">请先选择日期</p>';
        return;
    }

    container.innerHTML = times.map((slot, index) => `
        <div class="timeSlot" data-index="${index}" onclick="selectTimeSlot(${index})">
            <div class="time">${slot.time}</div>
            <div class="hall">${slot.hall}</div>
        </div>
    `).join('');
}

function selectTimeSlot(index) {
    if (!currentBookingMovie) return;

    selectedTimeSlot = currentBookingMovie.times[index];
    selectedSeats = [];

    document.querySelectorAll('.timeSlot').forEach((slot, i) => {
        slot.classList.toggle('selected', i === index);
    });

    const seatKey = `${currentBookingMovie.id}_${selectedDate}_${selectedTimeSlot.time}`;
    renderSeatSelector(seatKey);
    updateSelectedSeatsDisplay();
}

function renderSeatSelector(seatKey) {
    const container = document.getElementById('seatSelector');
    const rows = ['A', 'B', 'C', 'D', 'E'];
    const cols = 10;

    if (!seatKey) {
        container.innerHTML = '<p style="color:#999;font-size:14px;">请先选择场次</p>';
        return;
    }

    const sold = soldSeats[seatKey] || [];

    let html = '<div class="screen">银幕</div>';
    html += '<div class="seatGrid">';

    rows.forEach(row => {
        html += `<div class="seatRow">`;
        html += `<div class="rowLabel">${row}</div>`;
        for (let col = 1; col <= cols; col++) {
            const seatId = `${row}${col}`;
            const isSold = sold.includes(seatId);
            const clickHandler = isSold ? '' : `toggleSeat('${seatId}')`;
            html += `<div class="seat ${isSold ? 'sold' : ''}" data-seat="${seatId}" data-seatkey="${seatKey}" ${clickHandler ? `onclick="${clickHandler}"` : ''}>${col}</div>`;
        }
        html += `</div>`;
    });

    html += '</div>';
    container.innerHTML = html;
}

function toggleSeat(seatId) {
    if (!currentUser) {
        showToast('请先登录', 'error');
        return;
    }

    const index = selectedSeats.indexOf(seatId);
    if (index > -1) {
        selectedSeats.splice(index, 1);
    } else {
        if (selectedSeats.length >= 6) {
            showToast('最多选择6个座位', 'error');
            return;
        }
        selectedSeats.push(seatId);
    }

    document.querySelectorAll('.seat').forEach(seat => {
        if (seat.dataset.seat === seatId) {
            seat.classList.toggle('selected');
        }
    });

    updateSelectedSeatsDisplay();
}

function updateSelectedSeatsDisplay() {
    const display = document.getElementById('selectedSeatsDisplay');
    const priceDisplay = document.getElementById('totalPrice');

    if (selectedSeats.length === 0) {
        display.textContent = '无';
    } else {
        display.textContent = selectedSeats.join(', ');
    }

    priceDisplay.textContent = selectedSeats.length * (currentBookingMovie ? currentBookingMovie.price : 0);
}

function resetBooking() {
    currentBookingMovie = null;
    selectedDate = null;
    selectedTimeSlot = null;
    selectedSeats = [];
}

function handleConfirmBooking() {
    if (!currentUser) {
        showToast('请先登录', 'error');
        return;
    }

    if (!selectedDate) {
        showToast('请选择日期', 'error');
        return;
    }

    if (!selectedTimeSlot) {
        showToast('请选择场次', 'error');
        return;
    }

    if (selectedSeats.length === 0) {
        showToast('请选择座位', 'error');
        return;
    }

    const seatKey = `${currentBookingMovie.id}_${selectedDate}_${selectedTimeSlot.time}`;

    if (!soldSeats[seatKey]) {
        soldSeats[seatKey] = [];
    }
    soldSeats[seatKey] = [...soldSeats[seatKey], ...selectedSeats];
    localStorage.setItem('soldSeats', JSON.stringify(soldSeats));

    const bookingInfo = {
        movie: currentBookingMovie.name,
        date: selectedDate,
        time: selectedTimeSlot.time,
        hall: selectedTimeSlot.hall,
        seats: [...selectedSeats],
        price: selectedSeats.length * currentBookingMovie.price,
        user: currentUser.username,
        timestamp: new Date().toISOString()
    };

    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings.push(bookingInfo);
    localStorage.setItem('bookings', JSON.stringify(bookings));

    showToast(`购票成功！${selectedSeats.length}张票，共${bookingInfo.price}元`, 'success');

    document.getElementById('bookingModal').classList.remove('active');
    resetBooking();
}

function updateCurrentTime() {
    const timeSpan = document.getElementById('currentTime');
    if (timeSpan) {
        const update = () => {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            timeSpan.textContent = `${hours}:${minutes}:${seconds}`;
        };
        update();
        setInterval(update, 1000);
    }
}

function showToast(message, type = 'default') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast show';
    if (type === 'success') {
        toast.classList.add('success');
    } else if (type === 'error') {
        toast.classList.add('error');
    }

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

document.addEventListener('DOMContentLoaded', init);