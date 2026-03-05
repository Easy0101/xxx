// ==========================================
// OF Tracker - Dashboard JavaScript
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

    // --- Platform Config ---
    const PLATFORMS = {
        instagram: { name: 'Instagram', emoji: '📸', color: '#e1306c' },
        twitter:   { name: 'Twitter / X', emoji: '🐦', color: '#1da1f2' },
        tiktok:    { name: 'TikTok', emoji: '🎵', color: '#00f2ea' },
        reddit:    { name: 'Reddit', emoji: '🔴', color: '#ff4500' },
        telegram:  { name: 'Telegram', emoji: '✈️', color: '#0088cc' },
        youtube:   { name: 'YouTube', emoji: '▶️', color: '#ff0000' },
        snapchat:  { name: 'Snapchat', emoji: '👻', color: '#fffc00' },
        threads:   { name: 'Threads', emoji: '🔗', color: '#ffffff' },
        other:     { name: 'Otra', emoji: '🌐', color: '#a0a0b8' }
    };

    // --- Sample Data ---
    let trackingLinks = [
        { id: 1,  name: 'Bio Principal IG',     platform: 'instagram', campaign: 'bio-permanente', clicks: 12840, subs: 342, earnings: 5130.00, created: '2025-12-01' },
        { id: 2,  name: 'Story Link Promo',      platform: 'instagram', campaign: 'promo-feb',     clicks: 8920,  subs: 198, earnings: 2970.00, created: '2026-02-01' },
        { id: 3,  name: 'Pinned Tweet',          platform: 'twitter',   campaign: 'bio-permanente', clicks: 9650,  subs: 287, earnings: 4305.00, created: '2025-11-15' },
        { id: 4,  name: 'Tweet Viral Feb',       platform: 'twitter',   campaign: 'viral-feb',     clicks: 15200, subs: 410, earnings: 6150.00, created: '2026-02-14' },
        { id: 5,  name: 'Bio TikTok',            platform: 'tiktok',    campaign: 'bio-permanente', clicks: 22100, subs: 520, earnings: 7800.00, created: '2025-10-01' },
        { id: 6,  name: 'Video Viral TikTok',    platform: 'tiktok',    campaign: 'viral-marzo',   clicks: 31500, subs: 680, earnings: 10200.00, created: '2026-03-01' },
        { id: 7,  name: 'Subreddit NSFW Post',   platform: 'reddit',    campaign: 'reddit-push',   clicks: 18700, subs: 490, earnings: 7350.00, created: '2026-01-10' },
        { id: 8,  name: 'Reddit Profile',        platform: 'reddit',    campaign: 'bio-permanente', clicks: 7200,  subs: 165, earnings: 2475.00, created: '2025-12-20' },
        { id: 9,  name: 'Canal Telegram',         platform: 'telegram',  campaign: 'telegram-vip',  clicks: 4500,  subs: 210, earnings: 4200.00, created: '2026-01-05' },
        { id: 10, name: 'Grupo Telegram Free',    platform: 'telegram',  campaign: 'telegram-free', clicks: 3200,  subs: 88,  earnings: 1320.00, created: '2026-02-10' },
        { id: 11, name: 'YouTube Descripcion',    platform: 'youtube',   campaign: 'yt-links',      clicks: 5800,  subs: 145, earnings: 2175.00, created: '2026-01-20' },
        { id: 12, name: 'Snap Story Link',        platform: 'snapchat',  campaign: 'snap-stories',  clicks: 2100,  subs: 52,  earnings: 780.00, created: '2026-02-28' },
    ];

    // --- Generate daily data for charts ---
    function generateDailyData(days) {
        const data = [];
        const now = new Date();
        for (let i = days - 1; i >= 0; i--) {
            const date = new Date(now);
            date.setDate(date.getDate() - i);
            const dayOfWeek = date.getDay();
            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
            const baseClicks = isWeekend ? 1800 : 1200;
            const clicks = baseClicks + Math.floor(Math.random() * 800);
            const convRate = 0.02 + Math.random() * 0.03;
            const subs = Math.floor(clicks * convRate);
            const avgEarning = 12 + Math.random() * 8;
            data.push({
                date: date.toISOString().split('T')[0],
                label: date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }),
                clicks,
                subs,
                earnings: Math.round(subs * avgEarning * 100) / 100
            });
        }
        return data;
    }

    let dailyData = generateDailyData(30);

    // --- DOM References ---
    const sidebar = document.getElementById('sidebar');
    const menuBtn = document.getElementById('menuBtn');
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    const dateRange = document.getElementById('dateRange');
    const addLinkBtn = document.getElementById('addLinkBtn');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const cancelBtn = document.getElementById('cancelBtn');
    const newLinkForm = document.getElementById('newLinkForm');
    const pageTitle = document.getElementById('pageTitle');

    // --- Set Current Date ---
    document.getElementById('currentDate').textContent =
        new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    // --- Navigation ---
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.dataset.section;
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(`section-${section}`).classList.add('active');

            const titles = { dashboard: 'Dashboard', links: 'Tracking Links', platforms: 'Plataformas', earnings: 'Ganancias' };
            pageTitle.textContent = titles[section] || 'Dashboard';

            // Close mobile sidebar
            sidebar.classList.remove('open');
        });
    });

    // --- Mobile Menu ---
    menuBtn.addEventListener('click', () => sidebar.classList.toggle('open'));

    // --- Date Range Change ---
    dateRange.addEventListener('change', () => {
        dailyData = generateDailyData(parseInt(dateRange.value));
        renderDashboard();
    });

    // --- Modal ---
    addLinkBtn.addEventListener('click', () => modalOverlay.classList.add('active'));
    modalClose.addEventListener('click', () => modalOverlay.classList.remove('active'));
    cancelBtn.addEventListener('click', () => modalOverlay.classList.remove('active'));
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) modalOverlay.classList.remove('active');
    });

    newLinkForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('linkName').value;
        const platform = document.getElementById('linkPlatform').value;
        const campaign = document.getElementById('linkCampaign').value || 'general';

        const newLink = {
            id: Date.now(),
            name,
            platform,
            campaign,
            clicks: 0,
            subs: 0,
            earnings: 0,
            created: new Date().toISOString().split('T')[0]
        };
        trackingLinks.push(newLink);
        modalOverlay.classList.remove('active');
        newLinkForm.reset();
        renderAll();
        showToast('Link de tracking creado correctamente');
    });

    // --- Toast ---
    function showToast(message) {
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:18px;height:18px"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> ${message}`;
        document.body.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // --- Copy to clipboard ---
    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('Link copiado al portapapeles');
        }).catch(() => {
            showToast('No se pudo copiar');
        });
    }

    // --- Compute Aggregates ---
    function getAggregates() {
        const totalClicks = trackingLinks.reduce((s, l) => s + l.clicks, 0);
        const totalSubs = trackingLinks.reduce((s, l) => s + l.subs, 0);
        const totalEarnings = trackingLinks.reduce((s, l) => s + l.earnings, 0);
        const convRate = totalClicks > 0 ? (totalSubs / totalClicks * 100) : 0;

        // Platform aggregates
        const byPlatform = {};
        trackingLinks.forEach(link => {
            if (!byPlatform[link.platform]) {
                byPlatform[link.platform] = { clicks: 0, subs: 0, earnings: 0, links: 0 };
            }
            byPlatform[link.platform].clicks += link.clicks;
            byPlatform[link.platform].subs += link.subs;
            byPlatform[link.platform].earnings += link.earnings;
            byPlatform[link.platform].links++;
        });

        return { totalClicks, totalSubs, totalEarnings, convRate, byPlatform };
    }

    // --- Format Numbers ---
    function formatNumber(n) {
        if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
        if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
        return n.toString();
    }

    function formatMoney(n) {
        return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    // --- Render KPIs ---
    function renderKPIs(agg) {
        document.getElementById('totalClicks').textContent = formatNumber(agg.totalClicks);
        document.getElementById('totalSubs').textContent = formatNumber(agg.totalSubs);
        document.getElementById('totalEarnings').textContent = formatMoney(agg.totalEarnings);
        document.getElementById('convRate').textContent = agg.convRate.toFixed(1) + '%';

        document.getElementById('clicksChange').textContent = '+24.5%';
        document.getElementById('subsChange').textContent = '+18.2%';
        document.getElementById('earningsChange').textContent = '+31.7%';
        document.getElementById('convChange').textContent = '+2.1%';
    }

    // --- Canvas Chart: Line/Bar ---
    function drawMainChart() {
        const canvas = document.getElementById('mainChart');
        const ctx = canvas.getContext('2d');
        const rect = canvas.parentElement.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        canvas.style.width = rect.width + 'px';
        canvas.style.height = rect.height + 'px';
        ctx.scale(dpr, dpr);

        const w = rect.width;
        const h = rect.height;
        const padding = { top: 20, right: 60, bottom: 40, left: 50 };
        const chartW = w - padding.left - padding.right;
        const chartH = h - padding.top - padding.bottom;

        ctx.clearRect(0, 0, w, h);

        const maxClicks = Math.max(...dailyData.map(d => d.clicks)) * 1.1;
        const maxEarnings = Math.max(...dailyData.map(d => d.earnings)) * 1.1;
        const numPoints = dailyData.length;

        // Grid lines
        ctx.strokeStyle = '#2a2a3a';
        ctx.lineWidth = 0.5;
        for (let i = 0; i <= 4; i++) {
            const y = padding.top + (chartH / 4) * i;
            ctx.beginPath();
            ctx.moveTo(padding.left, y);
            ctx.lineTo(w - padding.right, y);
            ctx.stroke();
        }

        // Y-axis labels (clicks)
        ctx.fillStyle = '#6b6b82';
        ctx.font = '11px Inter, sans-serif';
        ctx.textAlign = 'right';
        for (let i = 0; i <= 4; i++) {
            const y = padding.top + (chartH / 4) * i;
            const val = Math.round(maxClicks - (maxClicks / 4) * i);
            ctx.fillText(formatNumber(val), padding.left - 8, y + 4);
        }

        // Y-axis labels (earnings - right)
        ctx.textAlign = 'left';
        for (let i = 0; i <= 4; i++) {
            const y = padding.top + (chartH / 4) * i;
            const val = Math.round(maxEarnings - (maxEarnings / 4) * i);
            ctx.fillText('$' + formatNumber(val), w - padding.right + 8, y + 4);
        }

        // X-axis labels
        ctx.textAlign = 'center';
        const labelStep = Math.ceil(numPoints / 8);
        dailyData.forEach((d, i) => {
            if (i % labelStep === 0) {
                const x = padding.left + (chartW / (numPoints - 1)) * i;
                ctx.fillText(d.label, x, h - 8);
            }
        });

        // Bar chart (earnings)
        const barWidth = Math.max(4, (chartW / numPoints) * 0.5);
        dailyData.forEach((d, i) => {
            const x = padding.left + (chartW / (numPoints - 1)) * i;
            const barH = (d.earnings / maxEarnings) * chartH;
            const gradient = ctx.createLinearGradient(0, padding.top + chartH - barH, 0, padding.top + chartH);
            gradient.addColorStop(0, 'rgba(16, 185, 129, 0.6)');
            gradient.addColorStop(1, 'rgba(16, 185, 129, 0.1)');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.roundRect(x - barWidth / 2, padding.top + chartH - barH, barWidth, barH, [3, 3, 0, 0]);
            ctx.fill();
        });

        // Line chart (clicks)
        ctx.beginPath();
        ctx.strokeStyle = '#00b4d8';
        ctx.lineWidth = 2.5;
        ctx.lineJoin = 'round';
        dailyData.forEach((d, i) => {
            const x = padding.left + (chartW / (numPoints - 1)) * i;
            const y = padding.top + chartH - (d.clicks / maxClicks) * chartH;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Area fill under line
        const lastX = padding.left + chartW;
        const lastY = padding.top + chartH - (dailyData[numPoints - 1].clicks / maxClicks) * chartH;
        ctx.lineTo(lastX, padding.top + chartH);
        ctx.lineTo(padding.left, padding.top + chartH);
        ctx.closePath();
        const areaGrad = ctx.createLinearGradient(0, padding.top, 0, padding.top + chartH);
        areaGrad.addColorStop(0, 'rgba(0, 180, 216, 0.15)');
        areaGrad.addColorStop(1, 'rgba(0, 180, 216, 0.01)');
        ctx.fillStyle = areaGrad;
        ctx.fill();

        // Dots on line
        dailyData.forEach((d, i) => {
            const x = padding.left + (chartW / (numPoints - 1)) * i;
            const y = padding.top + chartH - (d.clicks / maxClicks) * chartH;
            ctx.beginPath();
            ctx.arc(x, y, 3, 0, Math.PI * 2);
            ctx.fillStyle = '#00b4d8';
            ctx.fill();
        });
    }

    // --- Canvas Chart: Doughnut ---
    function drawPlatformChart(agg) {
        const canvas = document.getElementById('platformChart');
        const ctx = canvas.getContext('2d');
        const rect = canvas.parentElement.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        canvas.style.width = rect.width + 'px';
        canvas.style.height = rect.height + 'px';
        ctx.scale(dpr, dpr);

        const w = rect.width;
        const h = rect.height;
        const cx = w / 2;
        const cy = h / 2;
        const radius = Math.min(w, h) / 2 - 20;
        const innerRadius = radius * 0.6;

        ctx.clearRect(0, 0, w, h);

        const platforms = Object.entries(agg.byPlatform)
            .sort((a, b) => b[1].clicks - a[1].clicks);
        const total = platforms.reduce((s, [, p]) => s + p.clicks, 0);

        let startAngle = -Math.PI / 2;
        const legendContainer = document.getElementById('platformLegend');
        legendContainer.innerHTML = '';

        platforms.forEach(([key, data]) => {
            const pct = data.clicks / total;
            const endAngle = startAngle + pct * Math.PI * 2;
            const color = PLATFORMS[key]?.color || '#a0a0b8';

            ctx.beginPath();
            ctx.arc(cx, cy, radius, startAngle, endAngle);
            ctx.arc(cx, cy, innerRadius, endAngle, startAngle, true);
            ctx.closePath();
            ctx.fillStyle = color;
            ctx.fill();

            // Gap between segments
            ctx.beginPath();
            ctx.arc(cx, cy, radius, endAngle - 0.02, endAngle + 0.02);
            ctx.arc(cx, cy, innerRadius, endAngle + 0.02, endAngle - 0.02, true);
            ctx.closePath();
            ctx.fillStyle = '#1a1a26';
            ctx.fill();

            startAngle = endAngle;

            // Legend item
            const legendItem = document.createElement('span');
            legendItem.className = 'platform-legend-item';
            legendItem.innerHTML = `<span class="dot" style="background:${color}"></span> ${PLATFORMS[key]?.name || key} (${(pct * 100).toFixed(1)}%)`;
            legendContainer.appendChild(legendItem);
        });

        // Center text
        ctx.fillStyle = '#f0f0f5';
        ctx.font = 'bold 22px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(formatNumber(total), cx, cy - 8);
        ctx.fillStyle = '#6b6b82';
        ctx.font = '12px Inter, sans-serif';
        ctx.fillText('Total Clicks', cx, cy + 14);
    }

    // --- Render Top Links Table ---
    function renderTopLinks() {
        const sorted = [...trackingLinks].sort((a, b) => b.earnings - a.earnings);
        const tbody = document.getElementById('topLinksBody');
        tbody.innerHTML = '';

        sorted.forEach(link => {
            const conv = link.clicks > 0 ? (link.subs / link.clicks * 100).toFixed(1) : '0.0';
            const p = PLATFORMS[link.platform] || PLATFORMS.other;
            const trendBars = generateTrendBars();

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>
                    <div class="link-name">${link.name}</div>
                    <div class="link-url">of.com/track/${link.campaign}-${link.id}</div>
                </td>
                <td><span class="platform-badge ${link.platform}">${p.emoji} ${p.name}</span></td>
                <td><strong>${formatNumber(link.clicks)}</strong></td>
                <td><strong>${formatNumber(link.subs)}</strong></td>
                <td style="color:var(--accent-green);font-weight:700">${formatMoney(link.earnings)}</td>
                <td>${conv}%</td>
                <td><div class="trend-bar">${trendBars}</div></td>
            `;
            tbody.appendChild(tr);
        });
    }

    function generateTrendBars() {
        let bars = '';
        for (let i = 0; i < 7; i++) {
            const h = 6 + Math.floor(Math.random() * 18);
            bars += `<span class="bar" style="height:${h}px"></span>`;
        }
        return bars;
    }

    // --- Render Links Section ---
    function renderLinksSection() {
        const container = document.getElementById('linksList');
        container.innerHTML = '';

        trackingLinks.forEach(link => {
            const p = PLATFORMS[link.platform] || PLATFORMS.other;
            const conv = link.clicks > 0 ? (link.subs / link.clicks * 100).toFixed(1) : '0.0';
            const url = `https://of.com/track/${link.campaign}-${link.id}`;

            const card = document.createElement('div');
            card.className = 'link-card';
            card.innerHTML = `
                <div class="link-card-left">
                    <div class="link-platform-icon" style="background:${p.color}20;color:${p.color}">
                        ${p.emoji}
                    </div>
                    <div class="link-card-info">
                        <div class="link-card-name">${link.name}</div>
                        <div class="link-card-url">${url}</div>
                    </div>
                </div>
                <div class="link-card-stats">
                    <div class="link-stat">
                        <span class="link-stat-value">${formatNumber(link.clicks)}</span>
                        <span class="link-stat-label">Clicks</span>
                    </div>
                    <div class="link-stat">
                        <span class="link-stat-value">${formatNumber(link.subs)}</span>
                        <span class="link-stat-label">Subs</span>
                    </div>
                    <div class="link-stat">
                        <span class="link-stat-value" style="color:var(--accent-green)">${formatMoney(link.earnings)}</span>
                        <span class="link-stat-label">Ganancias</span>
                    </div>
                    <div class="link-stat">
                        <span class="link-stat-value">${conv}%</span>
                        <span class="link-stat-label">Conv</span>
                    </div>
                </div>
                <div class="link-card-actions">
                    <button class="btn-icon copy-btn" data-url="${url}" title="Copiar link">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                    </button>
                    <button class="btn-icon delete-btn" data-id="${link.id}" title="Eliminar">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                </div>
            `;
            container.appendChild(card);
        });

        // Event listeners
        container.querySelectorAll('.copy-btn').forEach(btn => {
            btn.addEventListener('click', () => copyToClipboard(btn.dataset.url));
        });

        container.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.dataset.id);
                trackingLinks = trackingLinks.filter(l => l.id !== id);
                renderAll();
                showToast('Link eliminado');
            });
        });
    }

    // --- Render Platforms Section ---
    function renderPlatformsSection(agg) {
        const container = document.getElementById('platformsGrid');
        container.innerHTML = '';

        const maxClicks = Math.max(...Object.values(agg.byPlatform).map(p => p.clicks));

        Object.entries(agg.byPlatform)
            .sort((a, b) => b[1].earnings - a[1].earnings)
            .forEach(([key, data]) => {
                const p = PLATFORMS[key] || PLATFORMS.other;
                const conv = data.clicks > 0 ? (data.subs / data.clicks * 100).toFixed(1) : '0.0';
                const pct = maxClicks > 0 ? (data.clicks / maxClicks * 100) : 0;

                const card = document.createElement('div');
                card.className = 'platform-card';
                card.innerHTML = `
                    <div class="platform-card-header">
                        <div class="platform-card-icon" style="background:${p.color}20;color:${p.color};font-size:1.5rem">
                            ${p.emoji}
                        </div>
                        <span class="platform-card-name">${p.name}</span>
                    </div>
                    <div class="platform-card-stats">
                        <div class="platform-stat">
                            <div class="platform-stat-label">Clicks</div>
                            <div class="platform-stat-value">${formatNumber(data.clicks)}</div>
                        </div>
                        <div class="platform-stat">
                            <div class="platform-stat-label">Subs</div>
                            <div class="platform-stat-value">${formatNumber(data.subs)}</div>
                        </div>
                        <div class="platform-stat">
                            <div class="platform-stat-label">Ganancias</div>
                            <div class="platform-stat-value" style="color:var(--accent-green)">${formatMoney(data.earnings)}</div>
                        </div>
                        <div class="platform-stat">
                            <div class="platform-stat-label">Conversion</div>
                            <div class="platform-stat-value">${conv}%</div>
                        </div>
                    </div>
                    <div class="platform-progress">
                        <div class="platform-progress-label">
                            <span>${data.links} link${data.links > 1 ? 's' : ''} activo${data.links > 1 ? 's' : ''}</span>
                            <span>${pct.toFixed(0)}% del trafico</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width:${pct}%;background:${p.color}"></div>
                        </div>
                    </div>
                `;
                container.appendChild(card);
            });
    }

    // --- Render Earnings Section ---
    function renderEarningsSection(agg) {
        // Breakdown cards
        const container = document.getElementById('earningsBreakdown');
        container.innerHTML = '';
        const maxEarnings = Math.max(...Object.values(agg.byPlatform).map(p => p.earnings));

        Object.entries(agg.byPlatform)
            .sort((a, b) => b[1].earnings - a[1].earnings)
            .forEach(([key, data]) => {
                const p = PLATFORMS[key] || PLATFORMS.other;
                const pct = maxEarnings > 0 ? (data.earnings / maxEarnings * 100) : 0;

                const item = document.createElement('div');
                item.className = 'earning-item';
                item.innerHTML = `
                    <div class="earning-item-header">
                        <span class="earning-item-name">${p.emoji} ${p.name}</span>
                        <span class="earning-item-amount">${formatMoney(data.earnings)}</span>
                    </div>
                    <div class="earning-item-bar">
                        <div class="earning-item-fill" style="width:${pct}%;background:${p.color}"></div>
                    </div>
                `;
                container.appendChild(item);
            });

        // Earnings table
        const tbody = document.getElementById('earningsTableBody');
        tbody.innerHTML = '';

        Object.entries(agg.byPlatform)
            .sort((a, b) => b[1].earnings - a[1].earnings)
            .forEach(([key, data]) => {
                const p = PLATFORMS[key] || PLATFORMS.other;
                const costPerSub = data.subs > 0 ? (0).toFixed(2) : '0.00';
                const roi = 'Organico';

                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><span class="platform-badge ${key}">${p.emoji} ${p.name}</span></td>
                    <td><strong>${formatNumber(data.clicks)}</strong></td>
                    <td><strong>${formatNumber(data.subs)}</strong></td>
                    <td style="color:var(--accent-green);font-weight:700">${formatMoney(data.earnings)}</td>
                    <td>$${costPerSub}</td>
                    <td><span style="color:var(--accent-green);font-weight:600">${roi}</span></td>
                `;
                tbody.appendChild(tr);
            });

        // Earnings bar chart
        drawEarningsChart(agg);
    }

    function drawEarningsChart(agg) {
        const canvas = document.getElementById('earningsChart');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const rect = canvas.parentElement.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        canvas.width = rect.width * dpr;
        canvas.height = 260 * dpr;
        canvas.style.width = rect.width + 'px';
        canvas.style.height = '260px';
        ctx.scale(dpr, dpr);

        const w = rect.width;
        const h = 260;
        const padding = { top: 10, right: 20, bottom: 40, left: 50 };
        const chartW = w - padding.left - padding.right;
        const chartH = h - padding.top - padding.bottom;

        ctx.clearRect(0, 0, w, h);

        const platforms = Object.entries(agg.byPlatform).sort((a, b) => b[1].earnings - a[1].earnings);
        const maxVal = Math.max(...platforms.map(([, d]) => d.earnings)) * 1.1;
        const barWidth = Math.min(50, chartW / platforms.length * 0.6);
        const gap = chartW / platforms.length;

        // Grid
        ctx.strokeStyle = '#2a2a3a';
        ctx.lineWidth = 0.5;
        for (let i = 0; i <= 4; i++) {
            const y = padding.top + (chartH / 4) * i;
            ctx.beginPath();
            ctx.moveTo(padding.left, y);
            ctx.lineTo(w - padding.right, y);
            ctx.stroke();

            ctx.fillStyle = '#6b6b82';
            ctx.font = '11px Inter, sans-serif';
            ctx.textAlign = 'right';
            const val = Math.round(maxVal - (maxVal / 4) * i);
            ctx.fillText('$' + formatNumber(val), padding.left - 8, y + 4);
        }

        platforms.forEach(([key, data], i) => {
            const p = PLATFORMS[key] || PLATFORMS.other;
            const x = padding.left + gap * i + gap / 2;
            const barH = (data.earnings / maxVal) * chartH;
            const y = padding.top + chartH - barH;

            const gradient = ctx.createLinearGradient(0, y, 0, padding.top + chartH);
            gradient.addColorStop(0, p.color);
            gradient.addColorStop(1, p.color + '33');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.roundRect(x - barWidth / 2, y, barWidth, barH, [4, 4, 0, 0]);
            ctx.fill();

            // Label
            ctx.fillStyle = '#a0a0b8';
            ctx.font = '10px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(p.emoji, x, h - 12);
        });
    }

    // --- Render Dashboard ---
    function renderDashboard() {
        const agg = getAggregates();
        renderKPIs(agg);
        drawMainChart();
        drawPlatformChart(agg);
        renderTopLinks();
    }

    // --- Render All ---
    function renderAll() {
        const agg = getAggregates();
        renderKPIs(agg);
        drawMainChart();
        drawPlatformChart(agg);
        renderTopLinks();
        renderLinksSection();
        renderPlatformsSection(agg);
        renderEarningsSection(agg);
    }

    // --- Init ---
    renderAll();

    // --- Resize handler ---
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(renderAll, 150);
    });
});
