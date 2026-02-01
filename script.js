// script.js: 실시간 KST 시간 업데이트 로직

function updateClock() {
    // 1. KST (한국 표준시)를 기준으로 현재 시간 객체 생성
    const now = new Date();
    
    // Date 객체에서 한국 표준시 포맷을 적용
    const dateOptions = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        weekday: 'long', 
        timeZone: 'Asia/Seoul' 
    };
    const timeOptions = { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit', 
        hour12: false, // 24시간 표기
        timeZone: 'Asia/Seoul' 
    };

    // 2. 시간과 날짜 문자열 생성
    const dateString = now.toLocaleDateString('ko-KR', dateOptions);
    const timeString = now.toLocaleTimeString('ko-KR', timeOptions);
    
    // 3. HTML 요소 업데이트
    document.getElementById('date-display').textContent = dateString;
    document.getElementById('time-display').textContent = timeString;
}

// 4. 최초 실행 및 1초마다 반복 실행
updateClock();
setInterval(updateClock, 1000); // 1000ms = 1초마다 업데이트
