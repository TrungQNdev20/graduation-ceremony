
        const canvas = document.getElementById('card'), ctx = canvas.getContext('2d'), guest = document.getElementById('guest');
        const logo = new Image(), photo = new Image(), project = new Image(), achievement = new Image(); logo.src = 'img/logo.png'; photo.src = 'img/portrait.png?v=ba-ngon-cu-2'; project.src = 'img/project.jpg'; achievement.src = 'img/achievement.png';
        function text(t, x, y, size, color, weight = 'normal', align = 'left', max = 950) { ctx.textAlign = align; ctx.fillStyle = color; ctx.font = weight + ' ' + size + 'px Arial'; ctx.fillText(t, x, y, max) }
        function round(x, y, w, h, r, fill) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill() }
        function sparkle(x, y, r, color) { ctx.save(); ctx.translate(x, y); ctx.strokeStyle = color; ctx.lineWidth = 3; for (let i = 0; i < 8; i++) { ctx.rotate(Math.PI / 4); ctx.beginPath(); ctx.moveTo(0, r * .4); ctx.lineTo(0, r); ctx.stroke() } ctx.restore() }
        function decorations() {
            const colors = ['#168ac4', '#43bad9', '#f0bc46', '#78cdea'];
            ctx.save();
            ctx.strokeStyle = '#75bbd8'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(-50, 165); ctx.quadraticCurveTo(60, 210, 180, 172); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(820, 172); ctx.quadraticCurveTo(940, 210, 1050, 165); ctx.stroke();
            for (let i = 0; i < 7; i++) {
                for (const start of [-45, 825]) {
                    const x = start + i * 32, y = 174 + Math.sin(i / 6 * Math.PI) * 19;
                    ctx.fillStyle = colors[i % colors.length]; ctx.beginPath(); ctx.moveTo(x, y);
                    ctx.lineTo(x + 23, y + 2); ctx.lineTo(x + 11, y + 25); ctx.closePath(); ctx.fill();
                }
            }
            function balloon(x, y, color) {
                ctx.strokeStyle = '#79afc3'; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.moveTo(x, y + 34); ctx.bezierCurveTo(x + 10, y + 52, x - 12, y + 65, x, y + 83); ctx.stroke();
                ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, 22, 29, -.18, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#ffffff99'; ctx.beginPath(); ctx.ellipse(x - 8, y - 9, 4, 9, .3, 0, Math.PI * 2); ctx.fill();
            }
            balloon(-20, 405, '#6bc7ee'); balloon(24, 422, '#ffce62');
            balloon(1020, 405, '#6bc7ee'); balloon(976, 422, '#ffce62');
            const confetti = [[-35,900],[8,930],[50,904],[-22,1010],[34,1050],[1035,900],[992,930],[950,904],[1022,1010],[966,1050],[-30,1320],[30,1370],[1030,1320],[970,1370]];
            confetti.forEach(([x,y], i) => {
                ctx.save(); ctx.translate(x,y); ctx.rotate(i * .8);
                ctx.fillStyle = colors[i % colors.length]; ctx.fillRect(-4,-9,8,18); ctx.restore();
            });
            ctx.restore();
        }
        function memoryCard(img, x, y, angle) {
            if (!img.complete || !img.naturalWidth) return;
            ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
            ctx.shadowColor = '#07558140'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 9;
            round(-170, -125, 340, 250, 12, '#ffffff');
            ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
            const scale = Math.min(320 / img.naturalWidth, 230 / img.naturalHeight);
            const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
            ctx.drawImage(img, -w / 2, -h / 2, w, h);
            ctx.restore();
        }
        function draw() {
            ctx.setTransform(1.5, 0, 0, 1.5, 0, 0); ctx.clearRect(0, 0, 1200, 1500);
            const bg = ctx.createLinearGradient(0, 0, 1200, 1500); bg.addColorStop(0, '#e3f5ff'); bg.addColorStop(.52, '#f8fdff'); bg.addColorStop(1, '#c5eaff'); ctx.fillStyle = bg; ctx.fillRect(0, 0, 1200, 1500);
            ctx.translate(100, 0);
            decorations();
            ctx.fillStyle = '#065ca6'; ctx.fillRect(-100, 0, 1200, 17); ctx.strokeStyle = '#55afd8'; ctx.lineWidth = 2; ctx.strokeRect(-75, 25, 1150, 1450); ctx.strokeStyle = '#b1dcec'; ctx.strokeRect(-65, 35, 1130, 1430);
            ctx.globalAlpha = .48; ctx.fillStyle = '#a8dff4'; ctx.beginPath(); ctx.arc(80, 520, 90, 0, Math.PI * 2); ctx.arc(930, 760, 120, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
            if (logo.complete && logo.naturalWidth) ctx.drawImage(logo, 50, 38, 120, 120);
            text('HUTECH UNIVERSITY', 177, 92, 23, '#075888', 'bold'); text('ĐẠI HỌC CÔNG NGHỆ TP. HỒ CHÍ MINH', 177, 124, 17, '#3e7594', 'bold'); text('CLASS OF 2027', 935, 102, 18, '#087cb4', 'bold', 'right');
            ctx.strokeStyle = '#9fd4ea'; ctx.beginPath(); ctx.moveTo(65, 166); ctx.lineTo(935, 166); ctx.stroke();
            round(360, 190, 280, 40, 20, '#c8eefa'); text('MỘT NGÀY ĐÁNG NHỚ', 500, 217, 17, '#056c9f', 'bold', 'center');
            text('LỄ TỐT NGHIỆP', 500, 296, 63, '#073f76', 'bold', 'center'); text('Trân trọng gửi lời mời đến bạn', 500, 339, 25, '#3180a3', 'normal', 'center');
            sparkle(143, 267, 28, '#efb837'); sparkle(861, 270, 35, '#0699c8'); sparkle(820, 480, 25, '#e4ae37'); sparkle(170, 747, 25, '#168fc5');
            if (photo.complete && photo.naturalWidth) { let h = 590, w = photo.naturalWidth * h / photo.naturalHeight, x = (1000 - w) / 2; round(x - 9, 368 - 9, w + 18, h + 18, 32, '#fff'); ctx.save(); ctx.beginPath(); ctx.roundRect(x, 368, w, h, 25); ctx.clip(); ctx.drawImage(photo, x, 368, w, h); ctx.restore() }
            memoryCard(project, 115, 650, -0.07); memoryCard(achievement, 885, 650, 0.07);
            round(104, 988, 792, 118, 24, '#ffffff'); text('THÂN MỜI', 500, 1022, 19, '#1686b8', 'bold', 'center');
            let name = guest.value.trim(), size = 42; ctx.font = 'bold ' + size + 'px Arial'; while (ctx.measureText(name).width > 700 && size > 20) { size--; ctx.font = 'bold ' + size + 'px Arial' } text(name, 500, 1078, size, '#063e70', 'bold', 'center', 700);
            text('đến chung vui cùng GnurT trong ngày đặc biệt này!', 500, 1150, 25, '#356f91', 'normal', 'center', 850);
            ctx.strokeStyle = '#a2d4eb'; ctx.beginPath(); ctx.moveTo(125, 1183); ctx.lineTo(875, 1183); ctx.stroke();
            text('THỜI GIAN', 130, 1224, 19, '#1381b5', 'bold'); text('07:30 · Thứ Sáu', 130, 1261, 29, '#073f70', 'bold'); text('15 tháng 01 năm 2027', 130, 1296, 24, '#356f91');
            text('ĐỊA ĐIỂM', 560, 1224, 19, '#1381b5', 'bold'); text('Hội trường E3.05-01', 560, 1261, 27, '#073f70', 'bold', 'left', 325); text('Thu Duc Campus', 560, 1296, 24, '#356f91');
            round(170, 1334, 660, 54, 27, '#d3eefb'); text('Liên hệ: 0933356215 (GnurT)', 500, 1369, 24, '#075581', 'bold', 'center');
            text('Rất mong được gặp bạn! ★', 500, 1438, 28, '#087eaf', 'bold', 'center');
        }
        logo.onload = photo.onload = project.onload = achievement.onload = draw; guest.addEventListener('input', draw); document.fonts.ready.then(draw); draw();
        document.getElementById('download').addEventListener('click', () => { draw(); const a = document.createElement('a'); a.download = 'thiep-moi-tot-nghiep.png'; a.href = canvas.toDataURL('image/png'); a.click() });
    