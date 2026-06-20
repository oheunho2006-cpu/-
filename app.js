// KU Table - Main Application Javascript Engine
document.addEventListener("DOMContentLoaded", () => {
    // ==========================================================================
    // 1. MOCK DATABASE (Korea University Anam Commercial Area)
    // ==========================================================================
    const RESTAURANTS = [
        {
            id: "youngchul",
            name: "영철버거 (Youngchul Burger)",
            category: "양식/패스트푸드",
            area: "chamsal",
            areaName: "참살이길",
            waitTimePerTeam: 3, // minutes per team
            waitingTeams: 2,
            distance: 3, // walking distance in minutes
            rating: 4.8,
            emoji: "🍔",
            description: "고려대 역사의 한 페이지이자 고대인들의 영혼을 달래는 갓성비 버거의 정석.",
            menu: [
                { name: "스트리트 버거 (Classic)", price: 4500 },
                { name: "치즈 스트리트 버거", price: 5200 },
                { name: "영철스페셜 플레이트", price: 7900 },
                { name: "감자튀김 + 탄산음료 세트", price: 3000 }
            ]
        },
        {
            id: "miso",
            name: "미소초밥 (Miso Sushi)",
            category: "일식",
            area: "gaeunsa",
            areaName: "개운사/이공대",
            waitTimePerTeam: 6,
            waitingTeams: 5,
            distance: 5,
            rating: 4.6,
            emoji: "🍣",
            description: "이공계 캠퍼스 정문 근처 최고의 가성비 스시 전문점. 두툼하고 싱싱한 네타가 특징입니다.",
            menu: [
                { name: "특선 모듬초밥 (12pcs)", price: 15000 },
                { name: "미소 점심 특선 (10pcs)", price: 11000 },
                { name: "연어+광어 반반초밥", price: 17000 },
                { name: "냉모밀 (계절메뉴)", price: 8000 }
            ]
        },
        {
            id: "gogibang",
            name: "고기굽는방 (Gogibang)",
            category: "한식/고기",
            area: "chamsal",
            areaName: "참살이길",
            waitTimePerTeam: 10,
            waitingTeams: 4,
            distance: 4,
            rating: 4.9,
            emoji: "🥩",
            description: "팀 프로젝트 뒤풀이와 동아리 회식의 성지. 직접 구워주는 두툼한 통삼겹살 맛집.",
            menu: [
                { name: "숙성 통삼겹살 (150g)", price: 14000 },
                { name: "숙성 목살 (150g)", price: 14000 },
                { name: "우삼겹 된장찌개", price: 6000 },
                { name: "물/비빔냉면", price: 6000 }
            ]
        },
        {
            id: "maingatenoodle",
            name: "정문 국수집",
            category: "한식/국수",
            area: "maingate",
            areaName: "안암역/정문",
            waitTimePerTeam: 4,
            waitingTeams: 3,
            distance: 6,
            rating: 4.5,
            emoji: "🍜",
            description: "인문캠퍼스 정문 건너편, 엄마 손맛 그대로 끓여내는 가성비 만점 잔치국수와 비빔국수.",
            menu: [
                { name: "잔치국수 (무한리필)", price: 5500 },
                { name: "매콤 새콤 비빔국수", price: 6000 },
                { name: "바삭 군만두 (6pcs)", price: 4000 },
                { name: "참치 주먹밥", price: 2500 }
            ]
        },
        {
            id: "heeyane",
            name: "희야네 식당 (Heeyane)",
            category: "한식/찌개",
            area: "jegidong",
            areaName: "제기동/법대",
            waitTimePerTeam: 5,
            waitingTeams: 3,
            distance: 8,
            rating: 4.7,
            emoji: "🥘",
            description: "법대 후문 골목길을 지켜온 전통 백반집. 매콤달콤한 제육 두루치기와 칼칼한 김치찌개가 메인.",
            menu: [
                { name: "제육 두루치기 (2인 이상)", price: 9000 },
                { name: "참치김치찌개", price: 8000 },
                { name: "돼지부대찌개", price: 8500 },
                { name: "계란말이 추가", price: 5000 }
            ]
        },
        {
            id: "thebake",
            name: "더베이크 카페",
            category: "카페/디저트",
            area: "chamsal",
            areaName: "참살이길",
            waitTimePerTeam: 1,
            waitingTeams: 1,
            distance: 2,
            rating: 4.4,
            emoji: "☕",
            description: "바쁜 공강 시간에 테이크아웃하기 좋은 갓 구운 소금빵과 커피 전문점.",
            menu: [
                { name: "아메리카노 (Ice/Hot)", price: 2000 },
                { name: "시그니처 바닐라 라떼", price: 3500 },
                { name: "바삭 고소 소금빵", price: 2800 },
                { name: "크로플 플레이트", price: 4500 }
            ]
        }
    ];

    // ==========================================================================
    // 2. STATE VARIABLES
    // ==========================================================================
    let state = {
        currentTab: "home",
        searchQuery: "",
        selectedLocation: "all",
        sortBy: "recommended",
        // Timetable representation: day index (0:Mon to 4:Fri), period index (0: 9am-10am to 8: 5pm-6pm)
        // False means free/break, True means class
        timetable: [
            [true, true, false, false, true, true, false, false, false], // Mon
            [false, true, true, false, false, true, true, false, false], // Tue
            [true, true, false, false, true, false, false, false, false], // Wed
            [false, true, true, false, false, true, true, false, false], // Thu
            [false, false, true, true, false, false, true, false, false]  // Fri (default start: class at 11am-1pm, 3pm-4pm)
        ],
        selectedBreak: null, // Current chosen break slot for matchmaking
        activeWaitings: [],  // User tickets
        activeReservations: [],
        simTime: { hour: 12, minute: 15, day: "금요일" }
    };

    const DAYS = ["월요일", "화요일", "수요일", "목요일", "금요일"];
    const PERIODS = [
        { label: "1교시", time: "09:00 - 10:00" },
        { label: "2교시", time: "10:00 - 11:00" },
        { label: "3교시", time: "11:00 - 12:00" },
        { label: "4교시", time: "12:00 - 13:00" },
        { label: "5교시", time: "13:00 - 14:00" },
        { label: "6교시", time: "14:00 - 15:00" },
        { label: "7교시", time: "15:00 - 16:00" },
        { label: "8교시", time: "16:00 - 17:00" },
        { label: "9교시", time: "17:00 - 18:00" }
    ];

    // ==========================================================================
    // 3. UI ELEMENT REFERENCES
    // ==========================================================================
    const tabs = document.querySelectorAll(".nav-item");
    const tabViews = document.querySelectorAll(".tab-view");
    const searchInput = document.getElementById("search-input");
    const locButtons = document.querySelectorAll(".loc-btn");
    const sortSelect = document.getElementById("sort-select");
    const restaurantGrid = document.getElementById("restaurant-grid");
    const restaurantCount = document.getElementById("restaurant-count");
    
    // Timetable elements
    const timetableBody = document.getElementById("timetable-body");
    const btnLoadMock = document.getElementById("btn-load-mock-timetable");
    const btnClearTimetable = document.getElementById("btn-clear-timetable");
    const breakSelect = document.getElementById("break-select");
    const currentBreakInfo = document.getElementById("current-break-info");
    const timetableRecList = document.getElementById("timetable-rec-list");

    // Queuing / Waiting elements
    const activeWaitingContainer = document.getElementById("active-waiting-container");
    const waitingBadge = document.getElementById("waiting-badge");
    const waitingBadgeMob = document.getElementById("waiting-badge-mob");
    const btnSimAdvance = document.getElementById("btn-sim-advance");
    const btnSimAddTeam = document.getElementById("btn-sim-add-team");
    const consoleLogs = document.getElementById("console-logs");

    // Reservation elements
    const reservationsListContainer = document.getElementById("reservations-list-container");
    const bookingBadge = document.getElementById("booking-badge");
    const bookingBadgeMob = document.getElementById("booking-badge-mob");
    const bookingForm = document.getElementById("booking-form");
    const formRestaurant = document.getElementById("form-restaurant");
    const preorderContainer = document.getElementById("preorder-menu-container");

    // Modals
    const modalDetail = document.getElementById("modal-detail");
    const detailModalContent = document.getElementById("detail-modal-content");
    const modalWaitingApply = document.getElementById("modal-waiting-apply");
    const waitingApplyForm = document.getElementById("waiting-apply-form");
    const waitingApplyRestName = document.getElementById("waiting-apply-rest-name");
    const waitingApplyCurrentQueue = document.getElementById("waiting-apply-current-queue");
    const waitingApplyRestId = document.getElementById("waiting-apply-rest-id");

    // Toast
    const toast = document.getElementById("toast-notification");

    // Clock
    const currentTimeEl = document.getElementById("current-time");
    const btnTimeMinus = document.getElementById("btn-time-minus");
    const btnTimePlus = document.getElementById("btn-time-plus");

    // ==========================================================================
    // 4. TIMETABLE INTEGRATION LOGIC
    // ==========================================================================
    // Populate Timetable visual structure
    function initTimetable() {
        timetableBody.innerHTML = "";
        PERIODS.forEach((period, pIdx) => {
            const tr = document.createElement("tr");
            
            // Time column
            const tdTime = document.createElement("td");
            tdTime.className = "time-col";
            tdTime.innerHTML = `<strong>${period.label}</strong><br><small>${period.time.split(" - ")[0]}</small>`;
            tr.appendChild(tdTime);

            // Day columns
            for (let dIdx = 0; dIdx < 5; dIdx++) {
                const tdSlot = document.createElement("td");
                tdSlot.className = "slot";
                tdSlot.dataset.day = dIdx;
                tdSlot.dataset.period = pIdx;
                
                // Set class if class is scheduled
                if (state.timetable[dIdx][pIdx]) {
                    tdSlot.classList.add("class-filled");
                }
                
                tdSlot.addEventListener("click", () => toggleTimetableSlot(dIdx, pIdx));
                tr.appendChild(tdSlot);
            }
            timetableBody.appendChild(tr);
        });
        
        analyzeBreaks();
    }

    function toggleTimetableSlot(day, period) {
        state.timetable[day][period] = !state.timetable[day][period];
        initTimetable();
        logConsole(`시간표 변경: ${DAYS[day]} ${period + 1}교시 수업 ${state.timetable[day][period] ? '등록' : '제거'}`);
    }

    // Load mock schedule from Everytime simulation
    btnLoadMock.addEventListener("click", () => {
        state.timetable = [
            [true, true, false, false, true, true, false, false, false], // Mon
            [false, true, true, false, false, true, true, false, false], // Tue
            [true, true, false, false, true, false, false, false, false], // Wed
            [false, true, true, false, false, true, true, false, false], // Thu
            [false, false, true, true, false, false, true, false, false]  // Fri (default mock)
        ];
        initTimetable();
        logConsole("고려대 표준시간표(12학점) 데이터를 성공적으로 연동했습니다.");
        showToast("🦁 시간표 연동 성공", "에브리타임 시간표를 성공적으로 가져왔습니다.");
    });

    btnClearTimetable.addEventListener("click", () => {
        state.timetable = Array(5).fill(null).map(() => Array(9).fill(false));
        initTimetable();
        logConsole("시간표의 모든 수업 데이터를 초기화했습니다. (전체 공강)");
    });

    // Detect break schedules
    function analyzeBreaks() {
        // Find breaks for current day. We use Friday as the default simulated day
        const currentDayIndex = DAYS.indexOf(state.simTime.day) !== -1 ? DAYS.indexOf(state.simTime.day) : 4;
        const daySchedule = state.timetable[currentDayIndex];
        
        // Find continuous false values (breaks)
        let breakSlots = [];
        let inBreak = false;
        let startPeriod = -1;

        for (let i = 0; i < daySchedule.length; i++) {
            if (!daySchedule[i]) { // Free
                if (!inBreak) {
                    inBreak = true;
                    startPeriod = i;
                }
            } else { // Class
                if (inBreak) {
                    inBreak = false;
                    breakSlots.push({ start: startPeriod, end: i - 1 });
                }
            }
        }
        if (inBreak) {
            breakSlots.push({ start: startPeriod, end: daySchedule.length - 1 });
        }

        // Fill break dropdown selector
        breakSelect.innerHTML = "";
        
        if (breakSlots.length === 0) {
            breakSelect.innerHTML = `<option value="">오늘 공강 없음</option>`;
            currentBreakInfo.textContent = "현재 공강 시간: 없음 (하루종일 수업)";
            renderTimetableRecs(null);
            return;
        }

        breakSlots.forEach((slot, index) => {
            const startHour = 9 + slot.start;
            const endHour = 10 + slot.end;
            const duration = (slot.end - slot.start + 1) * 60;
            const option = document.createElement("option");
            option.value = JSON.stringify({ start: slot.start, end: slot.end, duration });
            option.textContent = `${DAYS[currentDayIndex]} [${startHour}:00 - ${endHour}:00] (${duration}분 공강)`;
            breakSelect.appendChild(option);
        });

        // Trigger change to set default first break
        breakSelect.dispatchEvent(new Event("change"));
    }

    breakSelect.addEventListener("change", (e) => {
        if (!e.target.value) return;
        const breakData = JSON.parse(e.target.value);
        state.selectedBreak = breakData;
        
        const startHour = 9 + breakData.start;
        const endHour = 10 + breakData.end;
        currentBreakInfo.textContent = `현재 매칭 공강: ${startHour}:00 ~ ${endHour}:00 (${breakData.duration}분)`;

        // Highlight in visual table
        document.querySelectorAll(".timetable-grid td.slot").forEach(el => el.classList.remove("break-selected"));
        const currentDayIndex = DAYS.indexOf(state.simTime.day) !== -1 ? DAYS.indexOf(state.simTime.day) : 4;
        
        for (let pIdx = breakData.start; pIdx <= breakData.end; pIdx++) {
            const slotEl = document.querySelector(`.timetable-grid td.slot[data-day="${currentDayIndex}"][data-period="${pIdx}"]`);
            if (slotEl) slotEl.classList.add("break-selected");
        }

        renderTimetableRecs(breakData);
    });

    // Render the recommended restaurants based on selected break
    function renderTimetableRecs(breakData) {
        if (!breakData) {
            timetableRecList.innerHTML = `
                <div class="empty-state">
                    <p class="emoji">❌</p>
                    <p>오늘 매칭 가능한 공강 시간이 없습니다.</p>
                </div>`;
            return;
        }

        timetableRecList.innerHTML = "";
        
        // Calculate scores & feasibility for each restaurant
        const recList = RESTAURANTS.map(rest => {
            const totalWait = rest.waitingTeams * rest.waitTimePerTeam;
            const walkRoundTrip = rest.distance * 2;
            const eatTime = 30; // standard eating time in minutes
            const requiredTime = totalWait + walkRoundTrip + eatTime;
            const remainingMargin = breakData.duration - requiredTime;
            const feasible = remainingMargin >= 0;

            // Score calculation for sorting (lower required time & higher rating gets better score)
            const score = feasible ? (100 + remainingMargin - walkRoundTrip + (rest.rating * 10)) : (remainingMargin);

            return { ...rest, totalWait, walkRoundTrip, eatTime, requiredTime, remainingMargin, feasible, score };
        });

        // Sort: feasible first, then by score descending
        recList.sort((a, b) => b.score - a.score);

        recList.forEach(rest => {
            const div = document.createElement("div");
            div.className = `rec-item-card ${rest.feasible ? '' : 'time-deficient'}`;
            
            const badgeClass = rest.feasible ? 'feasible-badge' : 'deficient-badge';
            const badgeText = rest.feasible ? `여유 ${rest.remainingMargin}분` : `시간 부족 (${Math.abs(rest.remainingMargin)}분 초과)`;
            
            div.innerHTML = `
                <div class="rec-left">
                    <div class="rec-title">${rest.emoji} ${rest.name}</div>
                    <div class="rec-meta">
                        <span>도보 왕복 ${rest.walkRoundTrip}분</span>
                        <span>웨이팅 ${rest.totalWait}분 (${rest.waitingTeams}팀)</span>
                    </div>
                </div>
                <div class="rec-right">
                    <span class="rec-badge-score" style="background:${rest.feasible ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'}; color:${rest.feasible ? 'var(--success)' : '#ef4444'}; border:1px solid ${rest.feasible ? 'var(--success)' : '#ef4444'}">${badgeText}</span>
                    <button class="rec-btn-action" data-rest-id="${rest.id}">상세 보기</button>
                </div>
            `;

            div.querySelector(".rec-btn-action").addEventListener("click", () => openDetailModal(rest.id));
            timetableRecList.appendChild(div);
        });
    }

    // ==========================================================================
    // 5. RESTAURANT GRID & SEARCH FILTER
    // ==========================================================================
    // Check if a restaurant is recommended for the current break
    function isFitForBreak(rest) {
        if (!state.selectedBreak) return false;
        const totalWait = rest.waitingTeams * rest.waitTimePerTeam;
        const walkRoundTrip = rest.distance * 2;
        const eatTime = 30;
        const requiredTime = totalWait + walkRoundTrip + eatTime;
        return state.selectedBreak.duration >= requiredTime;
    }

    function renderRestaurantList() {
        restaurantGrid.innerHTML = "";
        
        // Filter
        let filtered = RESTAURANTS.filter(rest => {
            const matchesSearch = rest.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                                  rest.category.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                                  rest.description.toLowerCase().includes(state.searchQuery.toLowerCase());
            
            const matchesLoc = state.selectedLocation === "all" || rest.area === state.selectedLocation;
            
            return matchesSearch && matchesLoc;
        });

        // Sort
        filtered.sort((a, b) => {
            if (state.sortBy === "wait") {
                const waitA = a.waitingTeams * a.waitTimePerTeam;
                const waitB = b.waitingTeams * b.waitTimePerTeam;
                return waitA - waitB;
            } else if (state.sortBy === "distance") {
                return a.distance - b.distance;
            } else {
                // recommended: sort by fit for current break, then rating
                const fitA = isFitForBreak(a) ? 1 : 0;
                const fitB = isFitForBreak(b) ? 1 : 0;
                if (fitA !== fitB) return fitB - fitA;
                return b.rating - a.rating;
            }
        });

        restaurantCount.textContent = filtered.length;

        if (filtered.length === 0) {
            restaurantGrid.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <p class="emoji">📭</p>
                    <p>검색 조건에 맞는 안암 맛집이 없습니다.</p>
                </div>`;
            return;
        }

        // Render cards
        filtered.forEach(rest => {
            const card = document.createElement("div");
            card.className = "restaurant-card";
            
            const totalWait = rest.waitingTeams * rest.waitTimePerTeam;
            const fitsBreak = isFitForBreak(rest);
            const breakBadgeHTML = fitsBreak ? `<span class="card-recommend-badge">⏰ 공강 매칭 가능!</span>` : ``;

            card.innerHTML = `
                <div class="card-img-placeholder">
                    ${rest.emoji}
                    <div class="card-img-gradient"></div>
                    <span class="card-location-badge">${rest.areaName}</span>
                    ${breakBadgeHTML}
                </div>
                <div class="card-body">
                    <div class="card-header">
                        <div class="card-title">${rest.name}</div>
                        <span class="card-category">${rest.category}</span>
                    </div>
                    <p class="card-desc">${rest.description}</p>
                    <div class="card-stats">
                        <div class="card-stat">
                            <span class="card-stat-lbl">현재 대기</span>
                            <span class="card-stat-val wait-time">${totalWait}분 (${rest.waitingTeams}팀)</span>
                        </div>
                        <div class="card-stat">
                            <span class="card-stat-lbl">평균 평점</span>
                            <span class="card-stat-val">⭐ ${rest.rating}</span>
                        </div>
                        <div class="card-stat">
                            <span class="card-stat-lbl">도보 거리</span>
                            <span class="card-stat-val">${rest.distance}분</span>
                        </div>
                    </div>
                    <div class="card-actions">
                        <button class="btn-card-wait" data-id="${rest.id}">원격 줄서기</button>
                        <button class="btn-card-reserve" data-id="${rest.id}">예약 신청</button>
                    </div>
                </div>
            `;

            // Card click goes to detail, button clicks go directly to actions
            card.addEventListener("click", (e) => {
                if (e.target.closest("button")) return;
                openDetailModal(rest.id);
            });

            card.querySelector(".btn-card-wait").addEventListener("click", () => {
                openWaitingApplyModal(rest.id);
            });

            card.querySelector(".btn-card-reserve").addEventListener("click", () => {
                navigateToTab("reservations");
                // Select this restaurant in the reservation form dropdown
                formRestaurant.value = rest.id;
                formRestaurant.dispatchEvent(new Event("change"));
            });

            restaurantGrid.appendChild(card);
        });
    }

    // Input handlers
    searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderRestaurantList();
    });

    locButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            locButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            state.selectedLocation = btn.dataset.loc;
            renderRestaurantList();
        });
    });

    sortSelect.addEventListener("change", (e) => {
        state.sortBy = e.target.value;
        renderRestaurantList();
    });

    // ==========================================================================
    // 6. DETAIL MODAL DIALOG
    // ==========================================================================
    function openDetailModal(restId) {
        const rest = RESTAURANTS.find(r => r.id === restId);
        if (!rest) return;

        const totalWait = rest.waitingTeams * rest.waitTimePerTeam;
        
        detailModalContent.innerHTML = `
            <div class="modal-hero">
                ${rest.emoji}
            </div>
            <h2>${rest.name}</h2>
            <div style="color:var(--accent); font-weight:bold; margin-bottom:12px;">⭐ ${rest.rating} | ${rest.category} | ${rest.areaName} (도보 ${rest.distance}분)</div>
            <p style="color:var(--text-muted); font-size:14px; margin-bottom:24px;">${rest.description}</p>
            
            <div class="modal-section-title">🍽️ 대표 메뉴 리스트</div>
            <div class="menu-list">
                ${rest.menu.map(item => `
                    <div class="menu-item">
                        <span>${item.name}</span>
                        <span class="menu-item-price">${item.price.toLocaleString()}원</span>
                    </div>
                `).join('')}
            </div>
            
            <div class="waiting-preview-stats" style="margin-bottom:24px;">
                <div class="p-stat">
                    <div>
                        <span class="p-lbl">현재 대기 현황</span>
                        <h4 style="margin:4px 0 0 0; color:var(--text-main);">${rest.waitingTeams}팀 대기 중</h4>
                    </div>
                    <span class="p-val" style="font-size:24px;">예상 ${totalWait}분</span>
                </div>
            </div>

            <div style="display:flex; gap:12px;">
                <button id="modal-btn-wait" class="submit-booking-btn" style="flex:1; margin-top:0;">원격 줄서기 신청</button>
                <button id="modal-btn-reserve" class="secondary-btn" style="flex:1;">날짜 지정 예약하기</button>
            </div>
        `;

        // Setup detail modal CTA buttons
        document.getElementById("modal-btn-wait").addEventListener("click", () => {
            closeAllModals();
            openWaitingApplyModal(rest.id);
        });

        document.getElementById("modal-btn-reserve").addEventListener("click", () => {
            closeAllModals();
            navigateToTab("reservations");
            formRestaurant.value = rest.id;
            formRestaurant.dispatchEvent(new Event("change"));
        });

        modalDetail.classList.add("active");
    }

    // ==========================================================================
    // 7. WAITING QUEUE LOGIC & SIMULATION
    // ==========================================================================
    function openWaitingApplyModal(restId) {
        const rest = RESTAURANTS.find(r => r.id === restId);
        if (!rest) return;

        waitingApplyRestId.value = rest.id;
        waitingApplyRestName.textContent = rest.name;
        
        const totalWait = rest.waitingTeams * rest.waitTimePerTeam;
        waitingApplyCurrentQueue.textContent = `${rest.waitingTeams}팀 (약 ${totalWait}분)`;

        modalWaitingApply.classList.add("active");
    }

    // Submit waiting queue request
    waitingApplyForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const restId = waitingApplyRestId.value;
        const rest = RESTAURANTS.find(r => r.id === restId);
        const guests = document.getElementById("waiting-guests").value;
        const phone = document.getElementById("waiting-phone").value;

        // Generate mock ticket
        const ticketNumber = "A" + Math.floor(100 + Math.random() * 900);
        
        // Add to active waitings
        const newTicket = {
            id: Date.now().toString(),
            restId: rest.id,
            restName: rest.name,
            restEmoji: rest.emoji,
            ticketNumber: ticketNumber,
            guests: guests,
            initialWaitTeams: rest.waitingTeams,
            currentWaitTeams: rest.waitingTeams,
            initialWaitTime: rest.waitingTeams * rest.waitTimePerTeam,
            currentWaitTime: rest.waitingTeams * rest.waitTimePerTeam,
            registeredTime: `${state.simTime.hour}:${state.simTime.minute < 10 ? '0' + state.simTime.minute : state.simTime.minute}`,
            isCalled: false
        };

        state.activeWaitings.push(newTicket);
        
        // Increment queue count on restaurant in DB
        rest.waitingTeams++;
        
        closeAllModals();
        updateWaitingViews();
        renderRestaurantList();
        analyzeBreaks();

        logConsole(`원격 줄서기 등록 완료: ${rest.name} | 대기번호 [${ticketNumber}] | 인원: ${guests}명`);
        showToast("🎟️ 원격 웨이팅 신청 완료", `${rest.name}에 원격 줄서기가 등록되었습니다. 대기번호는 ${ticketNumber}번입니다.`);
        
        navigateToTab("waiting");
    });

    function updateWaitingViews() {
        // Update badges
        const count = state.activeWaitings.length;
        if (count > 0) {
            waitingBadge.textContent = count;
            waitingBadge.classList.remove("hidden");
            waitingBadgeMob.textContent = count;
            waitingBadgeMob.classList.remove("hidden");
        } else {
            waitingBadge.classList.add("hidden");
            waitingBadgeMob.classList.add("hidden");
        }

        // Render ticket items
        activeWaitingContainer.innerHTML = "";
        
        if (state.activeWaitings.length === 0) {
            activeWaitingContainer.innerHTML = `
                <div class="empty-state">
                    <p class="emoji">📭</p>
                    <p>현재 웨이팅 중인 식당이 없습니다.</p>
                    <p class="sub-text">홈화면의 식당 목록에서 원격 줄서기를 신청해 보세요.</p>
                </div>`;
            return;
        }

        state.activeWaitings.forEach(ticket => {
            const card = document.createElement("div");
            card.className = "waiting-ticket";

            // Progress bar ratio (teams left / initial teams)
            const initial = ticket.initialWaitTeams > 0 ? ticket.initialWaitTeams : 1;
            const current = ticket.currentWaitTeams;
            const progressPercent = Math.max(0, Math.min(100, ((initial - current) / initial) * 100));

            let statusHTML = ``;
            if (ticket.isCalled) {
                statusHTML = `<span class="ticket-status-msg calling">📢 호출 완료! 지금 입장해 주세요</span>`;
            } else if (ticket.currentWaitTeams === 0) {
                statusHTML = `<span class="ticket-status-msg calling">📢 대기완료! 식당 입구에 도달했습니다</span>`;
            } else {
                statusHTML = `<span class="ticket-status-msg">내 순서: 앞의 ${ticket.currentWaitTeams}팀 대기 중</span>`;
            }

            card.innerHTML = `
                <div class="ticket-header">
                    <div>
                        <div class="ticket-title">${ticket.restEmoji} ${ticket.restName}</div>
                        <span class="ticket-category">등록 시간: ${ticket.registeredTime}</span>
                    </div>
                </div>
                <div class="ticket-grid">
                    <div class="ticket-cell">
                        <span class="ticket-lbl">대기 번호</span>
                        <span class="ticket-val accent-val">${ticket.ticketNumber}</span>
                    </div>
                    <div class="ticket-cell">
                        <span class="ticket-lbl">대기 시간</span>
                        <span class="ticket-val">${ticket.isCalled ? '즉시입장' : ticket.currentWaitTime + '분'}</span>
                    </div>
                    <div class="ticket-cell">
                        <span class="ticket-lbl">예약 인원</span>
                        <span class="ticket-val">${ticket.guests}명</span>
                    </div>
                </div>
                <div class="ticket-progress-bar">
                    <div class="ticket-progress-fill" style="width: ${ticket.isCalled ? '100%' : progressPercent}%"></div>
                </div>
                <div class="ticket-footer">
                    ${statusHTML}
                    <button class="btn-cancel-waiting" data-ticket-id="${ticket.id}">대기 취소</button>
                </div>
            `;

            card.querySelector(".btn-cancel-waiting").addEventListener("click", () => {
                cancelWaiting(ticket.id);
            });

            activeWaitingContainer.appendChild(card);
        });
    }

    function cancelWaiting(ticketId) {
        const ticketIdx = state.activeWaitings.findIndex(t => t.id === ticketId);
        if (ticketIdx === -1) return;

        const ticket = state.activeWaitings[ticketIdx];
        
        // Decrement waiting team in restaurant
        const rest = RESTAURANTS.find(r => r.id === ticket.restId);
        if (rest && rest.waitingTeams > 0) {
            rest.waitingTeams--;
        }

        state.activeWaitings.splice(ticketIdx, 1);
        updateWaitingViews();
        renderRestaurantList();
        analyzeBreaks();

        logConsole(`대기 취소 완료: ${ticket.restName} | 대기번호 [${ticket.ticketNumber}]`);
        showToast("⚠️ 웨이팅 취소", `${ticket.restName} 대기 신청을 취소했습니다.`);
    }

    // ==========================================================================
    // 8. TEST SIMULATOR ACTION LOGS
    // ==========================================================================
    function logConsole(message, type = "system") {
        const line = document.createElement("div");
        line.className = `log-line ${type}`;
        
        const timestamp = `${state.simTime.hour < 10 ? '0' + state.simTime.hour : state.simTime.hour}:${state.simTime.minute < 10 ? '0' + state.simTime.minute : state.simTime.minute}`;
        line.innerHTML = `<span style="color:var(--text-muted); font-family:var(--font-outfit); margin-right:8px;">[${timestamp}]</span> ${message}`;
        
        consoleLogs.appendChild(line);
        consoleLogs.scrollTop = consoleLogs.scrollHeight;
    }

    // Simulator: Advance waitings by 1 team
    btnSimAdvance.addEventListener("click", () => {
        let changed = false;

        // Decrease waiting counts at all restaurants in DB (cannot go below 0)
        RESTAURANTS.forEach(rest => {
            if (rest.waitingTeams > 0) {
                rest.waitingTeams--;
                changed = true;
            }
        });

        // Decrease waiting counts on active user tickets
        state.activeWaitings.forEach(ticket => {
            if (ticket.currentWaitTeams > 0) {
                ticket.currentWaitTeams--;
                const rest = RESTAURANTS.find(r => r.id === ticket.restId);
                ticket.currentWaitTime = ticket.currentWaitTeams * (rest ? rest.waitTimePerTeam : 5);
                
                if (ticket.currentWaitTeams === 0) {
                    ticket.isCalled = true;
                    logConsole(`🚨 [알림] ${ticket.restName} 에서 손님을 호출합니다! 입장해 주세요!`, "waiting");
                    showToast("🐯 즉시 입장 안내", `${ticket.restName} 입장 순서가 되었습니다! 매장으로 즉시 방문해 주세요.`);
                } else {
                    logConsole(`${ticket.restName} 대기 순서 감소: 내 순서 앞의 ${ticket.currentWaitTeams}팀 남음.`, "waiting");
                }
                changed = true;
            }
        });

        if (changed) {
            updateWaitingViews();
            renderRestaurantList();
            analyzeBreaks();
            logConsole("시뮬레이터: 대기열을 1팀씩 진전시켰습니다.");
        } else {
            logConsole("진전시킬 대기열 팀이 모든 식당에 존재하지 않습니다.");
        }
    });

    // Simulator: Increase waitings by other teams (makes list more dynamic)
    btnSimAddTeam.addEventListener("click", () => {
        // Randomly pick a restaurant and add a team
        const randRest = RESTAURANTS[Math.floor(Math.random() * RESTAURANTS.length)];
        randRest.waitingTeams++;
        
        updateWaitingViews();
        renderRestaurantList();
        analyzeBreaks();

        logConsole(`시뮬레이터: 타인 웨이팅 1팀 유입 -> ${randRest.name} (현재 대기: ${randRest.waitingTeams}팀)`, "alert");
    });

    // ==========================================================================
    // 9. RESERVATIONS & BOOKING LOGIC
    // ==========================================================================
    // Populate restaurants select in booking form
    function initReservationForm() {
        formRestaurant.innerHTML = `<option value="" disabled selected>식당을 선택해 주세요</option>`;
        RESTAURANTS.forEach(rest => {
            const opt = document.createElement("option");
            opt.value = rest.id;
            opt.textContent = `${rest.emoji} ${rest.name} (${rest.areaName})`;
            formRestaurant.appendChild(opt);
        });

        // Set default date to today (simulated Friday)
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        document.getElementById("form-date").value = `${year}-${month}-${day}`;
    }

    // Update pre-order menu checkboxes when restaurant is selected
    formRestaurant.addEventListener("change", (e) => {
        const restId = e.target.value;
        const rest = RESTAURANTS.find(r => r.id === restId);
        if (!rest) return;

        preorderContainer.innerHTML = "";
        rest.menu.forEach((item, idx) => {
            const div = document.createElement("label");
            div.className = "preorder-item";
            div.innerHTML = `
                <input type="checkbox" name="preorder-menus" value="${item.name}">
                <span>${item.name} (${item.price.toLocaleString()}원)</span>
            `;
            preorderContainer.appendChild(div);
        });
    });

    // Create reservation booking
    bookingForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const restId = formRestaurant.value;
        const rest = RESTAURANTS.find(r => r.id === restId);
        const dateVal = document.getElementById("form-date").value;
        const timeVal = document.getElementById("form-time").value;
        const guestsVal = document.getElementById("form-guests").value;
        const purposeVal = document.getElementById("form-purpose").value;
        const notesVal = document.getElementById("form-notes").value;

        // Get preordered menus
        const checkboxes = document.querySelectorAll('input[name="preorder-menus"]:checked');
        const preordered = Array.from(checkboxes).map(cb => cb.value);

        // Generate Booking
        const newBooking = {
            id: Date.now().toString(),
            restName: rest.name,
            restEmoji: rest.emoji,
            date: dateVal,
            time: timeVal,
            guests: guestsVal,
            purpose: getPurposeKorean(purposeVal),
            preorders: preordered,
            notes: notesVal
        };

        state.activeReservations.push(newBooking);
        updateReservationsView();
        
        // Reset form
        bookingForm.reset();
        preorderContainer.innerHTML = `<p class="hint-text">식당을 먼저 선택해 주세요.</p>`;

        logConsole(`사전 테이블 예약 등록 완료: ${rest.name} | 일시: ${dateVal} ${timeVal} | 인원: ${guestsVal}명`);
        showToast("📅 예약 완료", `${rest.name}에 테이블 예약이 확정되었습니다.`);
    }
);

    function getPurposeKorean(val) {
        const mapping = {
            general: "일반 식사",
            teamproj: "교양/전공 팀 프로젝트 모임",
            club: "동아리/학회 뒤풀이",
            birthday: "생일/기념일 파티"
        };
        return mapping[val] || "일반 식사";
    }

    function updateReservationsView() {
        // Badges
        const count = state.activeReservations.length;
        if (count > 0) {
            bookingBadge.textContent = count;
            bookingBadge.classList.remove("hidden");
            bookingBadgeMob.textContent = count;
            bookingBadgeMob.classList.remove("hidden");
        } else {
            bookingBadge.classList.add("hidden");
            bookingBadgeMob.classList.add("hidden");
        }

        // Render list
        reservationsListContainer.innerHTML = "";

        if (state.activeReservations.length === 0) {
            reservationsListContainer.innerHTML = `
                <div class="empty-state">
                    <p class="emoji">📅</p>
                    <p>예정된 예약 내역이 없습니다.</p>
                    <p class="sub-text">우측 폼을 작성해 단체 또는 일반 식사 예약을 완료해 보세요.</p>
                </div>`;
            return;
        }

        state.activeReservations.forEach(res => {
            const card = document.createElement("div");
            card.className = "reservation-card";

            let preorderHTML = ``;
            if (res.preorders.length > 0) {
                preorderHTML = `
                    <div class="res-preorder-summary">
                        <strong>사전 주문메뉴:</strong> ${res.preorders.join(', ')}
                    </div>`;
            }

            let notesHTML = ``;
            if (res.notes.trim()) {
                notesHTML = `<div class="res-notes">요구사항: "${res.notes}"</div>`;
            }

            card.innerHTML = `
                <div class="res-header">
                    <span class="res-title">${res.restEmoji} ${res.restName}</span>
                    <span class="res-status-badge">예약 확정</span>
                </div>
                <div class="res-details">
                    <div>예약 일시: <strong>${res.date} ${res.time}</strong></div>
                    <div>방문 목적: <strong>${res.purpose}</strong></div>
                    <div>동행 인원: <strong>${res.guests}명</strong></div>
                </div>
                ${preorderHTML}
                ${notesHTML}
                <button class="btn-cancel-reservation" data-res-id="${res.id}">예약 취소</button>
            `;

            card.querySelector(".btn-cancel-reservation").addEventListener("click", () => {
                cancelReservation(res.id);
            });

            reservationsListContainer.appendChild(card);
        });
    }

    function cancelReservation(resId) {
        const idx = state.activeReservations.findIndex(r => r.id === resId);
        if (idx === -1) return;

        const res = state.activeReservations[idx];
        state.activeReservations.splice(idx, 1);
        updateReservationsView();
        logConsole(`예약 취소 완료: ${res.restName} | 일시: ${res.date} ${res.time}`);
        showToast("⚠️ 예약 취소 알림", `${res.restName} 예약을 취소했습니다.`);
    }

    // ==========================================================================
    // 10. SYSTEM CLOCK SIMULATION
    // ==========================================================================
    function updateClockDisplay() {
        let h = state.simTime.hour;
        const m = state.simTime.minute;
        const ampm = h >= 12 ? "PM" : "AM";
        h = h % 12;
        h = h ? h : 12; // 0 should be 12
        const mStr = m < 10 ? "0" + m : m;

        currentTimeEl.textContent = `${h}:${mStr} ${ampm}`;
        
        // Dynamically toggle warning widgets based on peak hours (11:30 - 13:30 or 17:30 - 19:30)
        const isPeak = (state.simTime.hour === 11 && state.simTime.minute >= 30) ||
                       (state.simTime.hour === 12) ||
                       (state.simTime.hour === 13 && state.simTime.minute <= 30) ||
                       (state.simTime.hour === 17 && state.simTime.minute >= 30) ||
                       (state.simTime.hour === 18) ||
                       (state.simTime.hour === 19 && state.simTime.minute <= 30);
        
        const widget = document.querySelector(".quick-status-widget");
        if (widget) {
            if (isPeak) {
                widget.innerHTML = `
                    <div class="widget-icon">🔥</div>
                    <div class="widget-text">
                        <strong>현재 식사 피크 타임입니다.</strong> 인기 식당의 평균 대기 시간이 20분을 넘어가고 있습니다. 원격 줄서기 사용을 적극 권장합니다!
                    </div>`;
                widget.style.background = "rgba(239, 68, 68, 0.08)";
                widget.style.borderColor = "rgba(239, 68, 68, 0.15)";
                widget.querySelector(".widget-text").style.color = "#f87171";
            } else {
                widget.innerHTML = `
                    <div class="widget-icon">⏰</div>
                    <div class="widget-text">
                        <strong>비혼잡 시간대입니다.</strong> 대부분의 식당에 즉시 입장 또는 5분 내 진입이 가능합니다. 지금 방문하시는 것을 추천합니다!
                    </div>`;
                widget.style.background = "rgba(16, 185, 129, 0.08)";
                widget.style.borderColor = "rgba(16, 185, 129, 0.15)";
                widget.querySelector(".widget-text").style.color = "#a7f3d0";
            }
        }
    }

    btnTimeMinus.addEventListener("click", () => {
        state.simTime.minute -= 10;
        if (state.simTime.minute < 0) {
            state.simTime.minute += 60;
            state.simTime.hour -= 1;
            if (state.simTime.hour < 9) {
                state.simTime.hour = 9;
                state.simTime.minute = 0;
            }
        }
        updateClockDisplay();
        analyzeBreaks();
        logConsole(`가상 시간 이동: 10분 뒤로 이동했습니다.`);
    });

    btnTimePlus.addEventListener("click", () => {
        state.simTime.minute += 10;
        if (state.simTime.minute >= 60) {
            state.simTime.minute -= 60;
            state.simTime.hour += 1;
            if (state.simTime.hour >= 18) {
                state.simTime.hour = 18;
                state.simTime.minute = 0;
            }
        }
        updateClockDisplay();
        analyzeBreaks();
        logConsole(`가상 시간 이동: 10분 앞으로 이동했습니다.`);
    });

    // ==========================================================================
    // 11. HELPER DIALOGS / TABS / ROUTER
    // ==========================================================================
    function navigateToTab(tabId) {
        state.currentTab = tabId;
        
        // Update nav UI active states (for both sidebar and bottom navigation)
        tabs.forEach(item => {
            if (item.dataset.tab === tabId) {
                item.classList.add("active");
            } else {
                item.classList.remove("active");
            }
        });

        // Toggle Views
        tabViews.forEach(view => {
            if (view.id === `view-${tabId}`) {
                view.classList.add("active");
            } else {
                view.classList.remove("active");
            }
        });
    }

    // Click handler for routing tabs
    tabs.forEach(item => {
        item.addEventListener("click", () => {
            navigateToTab(item.dataset.tab);
        });
    });

    function closeAllModals() {
        modalDetail.classList.remove("active");
        modalWaitingApply.classList.remove("active");
    }

    // Modal Close hooks
    document.querySelectorAll(".modal-close-btn, .modal-backdrop").forEach(btn => {
        btn.addEventListener("click", closeAllModals);
    });

    // Toast notification trigger
    function showToast(title, message) {
        toast.querySelector(".toast-title").textContent = title;
        toast.querySelector(".toast-desc").textContent = message;
        toast.classList.remove("hidden");
        
        // Play sound effect using AudioContext (synthetic sound to feel premium!)
        playAlertSound();

        setTimeout(() => {
            toast.classList.add("hidden");
        }, 4000);
    }

    // Synthesize a pleasant high-quality beep sound
    function playAlertSound() {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            // Nice double chime
            osc.type = "sine";
            osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
            gain.gain.setValueAtTime(0.05, ctx.currentTime);
            
            osc.start();
            osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1, 0.05); // E5
            gain.gain.setValueAtTime(0, ctx.currentTime + 0.25);
            
            osc.stop(ctx.currentTime + 0.3);
        } catch (e) {
            // AudioContext blocked or unsupported
        }
    }

    // ==========================================================================
    // 12. BOOTSTRAP INITIALIZATION
    // ==========================================================================
    function init() {
        initTimetable();
        initReservationForm();
        renderRestaurantList();
        updateWaitingViews();
        updateReservationsView();
        updateClockDisplay();
        logConsole("KU Table 클라이언트 엔진이 로딩 완료되었습니다. 상단에서 가상 시간 제어가 가능합니다.");
    }

    init();
});
