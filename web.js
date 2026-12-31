let db = null;
let adminDb = null;

function initBackgroundVideo() {
    const video = document.getElementById('bg-video');
    if (!video) return;
    const streamUrl = 'https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8';

    if (typeof Hls !== 'undefined' && Hls.isSupported()) {
        const hls = new Hls({
            maxMaxBufferLength: 10,
            enableWorker: true,
            lowLatencyMode: true
        });
        hls.loadSource(streamUrl);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, function() {
            video.play().catch(e => console.log("Background video autoplay blocked. Waiting for interaction."));
        });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = streamUrl;
        video.addEventListener('loadedmetadata', function() {
            video.play().catch(e => console.log("Background video autoplay blocked."));
        });
    } else {
        console.warn("HLS streaming is not supported on this browser.");
    }
}

async function fetchGithubDownloads() {
    try {
        const response = await fetch('https://api.github.com/repos/vortexapps67/BeatWave/releases');
        if (!response.ok) return;
        const releases = await response.json();
        let totalDownloads = 0;
        releases.forEach(release => {
            if (release.assets) {
                release.assets.forEach(asset => {
                    if (asset.download_count) {
                        totalDownloads += asset.download_count;
                    }
                });
            }
        });
        if (totalDownloads > 0) {
            const input = document.getElementById('admin-downloads-input');
            if (input) {
                input.value = totalDownloads;
            }
            if (adminDb) {
                adminDb.ref('downloads').set(totalDownloads);
            }
        }
    } catch (e) {
        console.error("Error fetching Github downloads:", e);
    }
}

if (typeof firebase !== 'undefined' && typeof firebaseConfigs !== 'undefined') {
    try {
        if (firebaseConfigs.adminConfig && firebaseConfigs.adminConfig.databaseURL) {
            const adminApp = firebase.apps.find(app => app.name === 'adminApp') || firebase.initializeApp(firebaseConfigs.adminConfig, "adminApp");
            adminDb = adminApp.database();
            setupAdminListenersAndUI();
        }
    } catch (e) {
        console.warn("Admin Firebase unavailable:", e);
    }
    try {
        if (firebaseConfigs.playerConfig && firebaseConfigs.playerConfig.databaseURL) {
            const playerApp = firebase.apps.find(app => app.name === '[DEFAULT]') || firebase.initializeApp(firebaseConfigs.playerConfig);
            db = playerApp.database();
        }
    } catch (e) {
        console.warn("Player Firebase unavailable:", e);
    }
}

function showLiveToast(message) {
    const existing = document.querySelectorAll('.live-broadcast-toast');
    existing.forEach(t => t.remove());

    const toast = document.createElement('div');
    toast.className = 'live-broadcast-toast';
    toast.innerHTML = `
        <div class="toast-indicator"></div>
        <div class="toast-body">
            <div class="toast-title"><i class="fa-solid fa-tower-broadcast"></i> System Broadcast</div>
            <div class="toast-text">${message}</div>
        </div>
    `;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('toast-show'), 100);

    setTimeout(() => {
        toast.classList.remove('toast-show');
        setTimeout(() => toast.remove(), 500);
    }, 7000);
}

let countdownInterval = null;
function startCountdownTimerLoop(targetTime) {
    stopCountdownTimerLoop();

    const tick = () => {
        const remaining = Math.max(0, Math.floor((targetTime - Date.now()) / 1000));
        const timerValNode = document.getElementById('countdown-timer');

        if (remaining <= 0) {
            stopCountdownTimerLoop();
            if (timerValNode) timerValNode.innerText = "00:00";
            const mScreen = document.getElementById('maintenance-screen');
            if (mScreen) mScreen.classList.remove('maintenance-hidden');
            document.getElementById('countdown-banner').style.display = 'none';
            return;
        }

        const mins = Math.floor(remaining / 60).toString().padStart(2, '0');
        const secs = (remaining % 60).toString().padStart(2, '0');
        if (timerValNode) timerValNode.innerText = `${mins}:${secs}`;
    };

    tick();
    countdownInterval = setInterval(tick, 1000);
}
function stopCountdownTimerLoop() {
    if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
    }
}

function setupAdminListenersAndUI() {
    if (!adminDb) return;

    setupAdminModalHandlers();

    adminDb.ref('maintenance').on('value', snapshot => {
        const isMaintenance = snapshot.val() || false;
        const mScreen = document.getElementById('maintenance-screen');
        if (isMaintenance) {
            mScreen.classList.remove('maintenance-hidden');
        } else {
            mScreen.classList.add('maintenance-hidden');
        }
        const toggle = document.getElementById('admin-maintenance-toggle');
        if (toggle) toggle.checked = isMaintenance;
    });

    adminDb.ref('announcementActive').on('value', activeSnap => {
        const isActive = activeSnap.val() || false;
        adminDb.ref('announcement').on('value', textSnap => {
            const text = textSnap.val() || "";
            const banner = document.getElementById('announcement-banner');
            const textNode = document.getElementById('announcement-text');

            if (isActive && text.trim() !== "") {
                textNode.innerText = text;
                banner.classList.remove('announcement-hidden');
            } else {
                banner.classList.add('announcement-hidden');
            }

            const toggle = document.getElementById('admin-announcement-toggle');
            const input = document.getElementById('admin-announcement-input');
            if (toggle) toggle.checked = isActive;
            if (input) input.value = text;
        });
    });

    adminDb.ref('downloads').on('value', snap => {
        const input = document.getElementById('admin-downloads-input');
        if (input) input.value = snap.val() || 235;
    });
    adminDb.ref('downloadText').on('value', snap => {
        const input = document.getElementById('admin-btntext-input');
        if (input) input.value = snap.val() || "";
    });
    adminDb.ref('downloadLink').on('value', snap => {
        const input = document.getElementById('admin-btnlink-input');
        if (input) input.value = snap.val() || "";
    });

    adminDb.ref('broadcastMessage').on('value', snapshot => {
        const val = snapshot.val();
        if (val && val.text && val.ts) {
            if (Date.now() - val.ts < 15000) {
                showLiveToast(val.text);
            }
        }
    });

    adminDb.ref('maintenanceCountdown').on('value', snapshot => {
        const val = snapshot.val();
        const banner = document.getElementById('countdown-banner');

        const toggle = document.getElementById('admin-countdown-toggle');
        const reasonInput = document.getElementById('admin-countdown-reason');

        if (val) {
            if (toggle) toggle.checked = val.active || false;
            if (reasonInput) reasonInput.value = val.msg || "";

            if (val.active && val.targetTime) {
                if (banner) banner.style.display = 'flex';
                const msgNode = document.getElementById('countdown-msg');
                if (msgNode) msgNode.innerText = val.msg || "core engine upgrade";
                startCountdownTimerLoop(val.targetTime);
            } else {
                if (banner) banner.style.display = 'none';
                stopCountdownTimerLoop();
            }
        } else {
            if (banner) banner.style.display = 'none';
            stopCountdownTimerLoop();
        }
    });

    adminDb.ref('featuredCatalog').on('value', snapshot => {
        const tracks = snapshot.val();
        const shelf = document.getElementById('featuredShelf');
        const grid = document.getElementById('featuredGrid');
        if (!shelf || !grid) return;

        if (!tracks) {
            shelf.classList.add('hidden');
            return;
        }

        shelf.classList.remove('hidden');
        grid.innerHTML = Object.keys(tracks).map(key => {
            const t = tracks[key];
            const titleSought = t.title.replace(/"/g, '&quot;').replace(/'/g, '\\\'');
            const trackArtist = t.artist.replace(/"/g, '&quot;').replace(/'/g, '\\\'');
            return `
                <div class="glass p-4 rounded-2xl cursor-pointer hover-card transition group relative flex flex-col h-full" onclick="loadMusic('${t.videoId}', '${titleSought}', '${t.artUrl}', '${trackArtist}')">
                    <div class="relative overflow-hidden rounded-xl mb-4 aspect-square">
                        <img src="${t.artUrl}" class="w-full h-full object-cover group-hover:scale-105 transition shadow-lg">
                        <button onclick="pushTrackToQueueArray('${t.videoId}', '${titleSought}', '${t.artUrl}', '${trackArtist}', event)" class="absolute bottom-2 right-2 w-8 h-8 bg-black/80 hover:bg-white hover:text-black rounded-lg backdrop-blur-md flex items-center justify-center border border-white/10 text-white opacity-0 group-hover:opacity-100 transition transform translate-y-1 group-hover:translate-y-0" title="Add to Queue">
                            <i class="fa-solid fa-plus text-xs"></i>
                        </button>
                    </div>
                    <div class="font-bold line-clamp-2 text-sm text-white flex-1">${t.title}</div>
                    <div class="text-[10px] text-zinc-500 font-bold uppercase mt-2 tracking-widest truncate">${t.artist}</div>
                </div>
            `;
        }).join('');
    });
}

function setupTabNavigation() {
    const tabs = document.querySelectorAll('.admin-tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const tabName = tab.getAttribute('data-tab');
            const contents = document.querySelectorAll('.admin-tab-content');
            contents.forEach(c => c.classList.add('admin-tab-hidden'));

            document.getElementById(`admin-tab-${tabName}`).classList.remove('admin-tab-hidden');
        });
    });
}

let playerDbRoomsRef = null;
function setupCastMonitorListener() {
    if (!db) return;
    if (playerDbRoomsRef) playerDbRoomsRef.off();
    playerDbRoomsRef = db.ref('rooms');

    playerDbRoomsRef.on('value', snapshot => {
        const rooms = snapshot.val();
        const listContainer = document.getElementById('admin-rooms-list');
        if (!listContainer) return;

        if (!rooms) {
            listContainer.innerHTML = '<p class="text-xs text-zinc-500 font-bold py-4 text-center">No active cast rooms.</p>';
            return;
        }

        let listHtml = '';
        Object.keys(rooms).forEach(roomName => {
            const room = rooms[roomName];
            const clientCount = room.clients ? Object.keys(room.clients).length : 1;
            listHtml += `
                <div class="admin-list-item">
                    <span>📡 <strong>${roomName.toUpperCase()}</strong> (${clientCount} nodes)</span>
                    <button onclick="terminateCastRoom('${roomName}')">Force Close</button>
                </div>
            `;
        });
        listContainer.innerHTML = listHtml;
    });
}

window.terminateCastRoom = function(roomName) {
    if (!db) return;
    db.ref('rooms/' + roomName).remove()
        .then(() => alert(`Room ${roomName.toUpperCase()} closed successfully.`))
        .catch(err => alert("Error closing room: " + err.message));
};

function setupFeaturedCatalogListener() {
    if (!adminDb) return;
    adminDb.ref('featuredCatalog').on('value', snapshot => {
        const tracks = snapshot.val();
        const listContainer = document.getElementById('admin-catalog-list');
        if (!listContainer) return;

        if (!tracks) {
            listContainer.innerHTML = '<p class="text-xs text-zinc-500 font-bold py-4 text-center">No tracks featured.</p>';
            return;
        }

        let listHtml = '';
        Object.keys(tracks).forEach(key => {
            const t = tracks[key];
            listHtml += `
                <div class="admin-list-item">
                    <span class="truncate pr-4" style="max-width: 75%; text-align: left;">🎵 <strong>${t.title}</strong> - ${t.artist}</span>
                    <button onclick="deleteFeaturedTrack('${key}')">Delete</button>
                </div>
            `;
        });
        listContainer.innerHTML = listHtml;
    });
}

window.deleteFeaturedTrack = function(key) {
    if (!adminDb) return;
    adminDb.ref('featuredCatalog/' + key).remove()
        .catch(err => alert("Error deleting track: " + err.message));
};

function setupAdminModalHandlers() {
    const adminModal = document.getElementById('admin-modal');
    const loginBtn = document.getElementById('admin-login-btn');
    const maintAdminBtn = document.getElementById('maintenance-admin-btn');
    const closeBtn = document.getElementById('admin-modal-close');
    const loginSubmit = document.getElementById('admin-login-submit');
    const passInput = document.getElementById('admin-password-input');
    const loginView = document.getElementById('admin-login-view');
    const dashboardView = document.getElementById('admin-dashboard-view');
    const errorNode = document.getElementById('admin-login-error');
    const saveBtn = document.getElementById('admin-save-btn');
    const statusNode = document.getElementById('admin-save-status');

    const openModal = () => {
        adminModal.classList.remove('admin-modal-hidden');
        loginView.classList.remove('admin-step-hidden');
        dashboardView.classList.add('admin-step-hidden');
        document.getElementById('admin-tabs').classList.add('admin-tab-hidden');
        passInput.value = '';
        errorNode.innerText = '';
        statusNode.innerText = '';
        passInput.focus();
    };

    if (loginBtn) loginBtn.addEventListener('click', openModal);
    if (maintAdminBtn) maintAdminBtn.addEventListener('click', openModal);

    const closeModal = () => {
        adminModal.classList.add('admin-modal-hidden');
    };
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    document.querySelector('.admin-modal-backdrop').addEventListener('click', closeModal);

    const hashText = async (str) => {
        const buf = new TextEncoder().encode(str);
        const digest = await crypto.subtle.digest('SHA-256', buf);
        return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
    };

    const handleLogin = async () => {
        const inputHash = await hashText(passInput.value.trim());
        if (inputHash === '006657998771eb1ef75d0a26f8824af99da8bf4f7261d3a4d896708286a618eb') {
            loginView.classList.add('admin-step-hidden');
            dashboardView.classList.remove('admin-step-hidden');
            document.getElementById('admin-tabs').classList.remove('admin-tab-hidden');
            errorNode.innerText = '';

            setupTabNavigation();
            setupCastMonitorListener();
            setupFeaturedCatalogListener();
        } else {
            errorNode.innerText = 'Access Denied: Invalid Password';
        }
    };
    loginSubmit.addEventListener('click', handleLogin);
    passInput.addEventListener('keypress', e => { if (e.key === 'Enter') handleLogin(); });

    saveBtn.addEventListener('click', () => {
        if (!adminDb) return;
        const isMaint = document.getElementById('admin-maintenance-toggle').checked;
        const isAnnActive = document.getElementById('admin-announcement-toggle').checked;
        const annText = document.getElementById('admin-announcement-input').value;
        const downloadsCount = parseInt(document.getElementById('admin-downloads-input').value) || 0;
        const btnText = document.getElementById('admin-btntext-input').value;
        const btnLink = document.getElementById('admin-btnlink-input').value;

        Promise.all([
            adminDb.ref('maintenance').set(isMaint),
            adminDb.ref('announcementActive').set(isAnnActive),
            adminDb.ref('announcement').set(annText),
            adminDb.ref('downloads').set(downloadsCount),
            adminDb.ref('downloadText').set(btnText),
            adminDb.ref('downloadLink').set(btnLink)
        ]).then(() => {
            statusNode.innerText = 'Updated successfully!';
            setTimeout(() => { statusNode.innerText = ''; }, 3000);
        }).catch(err => {
            statusNode.style.color = '#ffffff';
            statusNode.innerText = 'Error: ' + err.message;
            setTimeout(() => { statusNode.innerText = ''; statusNode.style.color = ''; }, 4000);
        });
    });

    const addMusicBtn = document.getElementById('admin-music-add-btn');
    addMusicBtn.addEventListener('click', () => {
        if (!adminDb) return;
        const vId = document.getElementById('admin-music-videoid').value.trim();
        const title = document.getElementById('admin-music-title').value.trim();
        const artist = document.getElementById('admin-music-artist').value.trim();
        const artUrl = document.getElementById('admin-music-arturl').value.trim();

        if (!vId || !title || !artist) {
            alert("Please fill out Video ID, Title, and Artist!");
            return;
        }

        adminDb.ref('featuredCatalog').push({
            videoId: vId,
            title: title,
            artist: artist,
            artUrl: artUrl || 'assets/images/beatwave%20new%20new.png'
        }).then(() => {
            document.getElementById('admin-music-videoid').value = '';
            document.getElementById('admin-music-title').value = '';
            document.getElementById('admin-music-artist').value = '';
            document.getElementById('admin-music-arturl').value = '';
            alert("Track added successfully!");
        }).catch(err => alert("Error: " + err.message));
    });

    const sendAlertBtn = document.getElementById('admin-alert-send-btn');
    const alertStatus = document.getElementById('admin-alert-status');
    sendAlertBtn.addEventListener('click', () => {
        if (!adminDb) return;
        const alertMsg = document.getElementById('admin-alert-message').value.trim();
        if (!alertMsg) return;

        adminDb.ref('broadcastMessage').set({
            text: alertMsg,
            ts: Date.now()
        }).then(() => {
            document.getElementById('admin-alert-message').value = '';
            alertStatus.innerText = 'Broadcast sent successfully!';
            setTimeout(() => { alertStatus.innerText = ''; }, 3000);
        }).catch(err => alert("Error: " + err.message));
    });

    const saveCountdownBtn = document.getElementById('admin-countdown-save-btn');
    const countdownStatus = document.getElementById('admin-countdown-status');
    saveCountdownBtn.addEventListener('click', () => {
        if (!adminDb) return;
        const active = document.getElementById('admin-countdown-toggle').checked;
        const minutes = parseInt(document.getElementById('admin-countdown-minutes').value) || 5;
        const reason = document.getElementById('admin-countdown-reason').value.trim() || "Maintenance Scheduled";

        const targetTime = Date.now() + (minutes * 60 * 1000);

        adminDb.ref('maintenanceCountdown').set({
            active: active,
            targetTime: targetTime,
            msg: reason
        }).then(() => {
            countdownStatus.innerText = 'Maintenance schedule updated!';
            setTimeout(() => { countdownStatus.innerText = ''; }, 3000);
        }).catch(err => alert("Error: " + err.message));
    });
}

const annBanner = document.getElementById('announcement-banner');
const annClose = document.getElementById('announcement-close');
if (annClose && annBanner) {
    annClose.addEventListener('click', () => {
        annBanner.classList.add('announcement-hidden');
    });
}

if (localStorage.getItem('beatwave-theme') === 'light') {
    document.body.classList.add('light-theme');
}

let player, playState = false, currentRoom = null, isTV = false, videoEnabled = false, theaterViewActive = false;
let playQueueArray = [], activeQueueIndex = -1;
let autoplayEngineActive = true, crossfadeDurationSeconds = 0, crossfadeTriggeredFlag = false;
let crossfadeIntervalPoller = null, timelineProgressPoller = null;

let syncRoomId = null;
let isSyncHost = false;
let syncClientId = localStorage.getItem('beatwave-client-id') || ('web_' + Math.random().toString(36).substring(2, 9));
localStorage.setItem('beatwave-client-id', syncClientId);
let syncUserName = localStorage.getItem('beatwave-username') || ('Listener_' + Math.floor(100 + Math.random() * 900));
localStorage.setItem('beatwave-username', syncUserName);
let syncUnreadMessagesCount = 0;
let syncChatDrawerOpen = false;
let syncPlaybackRef = null;
let syncChatRef = null;
let syncListenersRef = null;
let syncQueueRef = null;
let syncIgnoreRemoteLoop = false;
let currentPlayingId = null;

async function fetchWithRetry(url) {
    for (let attempt = 0; attempt < 2; attempt++) {
        try {
            const response = await fetch(url, { cache: 'no-store' });
            if (response.ok) return await response.json();
            if (attempt === 0 && (response.status === 429 || response.status >= 500)) continue;
            return null;
        } catch (error) {
            if (attempt === 0) continue;
            console.error("Fetch instance mismatch:", error);
            return null;
        }
    }
    return null;
}

function initConnect() {
    if (!db) {
        alert("Firebase connection is initializing, please try again in a moment.");
        return;
    }
    const room = prompt("Enter Cast Room Name:");
    if (!room) return;
    currentRoom = room.toLowerCase();
    const choice = confirm("MOUNT ENVIRONMENT AS TV RECEIVER?\n\n[OK] = TV Monitor Mode\n[Cancel] = Mobile Control Client");
    if (choice) {
        isTV = true;
        document.getElementById('tvMode').classList.add('active');
        const roomBadge = document.getElementById('tvRoomTag');
        roomBadge.innerText = `ROOM ACCESS ID: ${currentRoom.toUpperCase()}`;
        roomBadge.classList.remove('hidden');
        const innerIframeTarget = document.getElementById('player-hidden-container');
        document.getElementById('player-wrapper-tv').appendChild(innerIframeTarget);
        innerIframeTarget.classList.remove('opacity-0', 'pointer-events-none', 'w-1', 'h-1');
        innerIframeTarget.className = "w-full h-full object-cover";
        db.ref('rooms/' + currentRoom).on('value', s => {
            if (s.val()?.lastCmd) handleCommand(s.val().lastCmd);
        });
    } else {
        isTV = false;
        document.getElementById('activeDevice').classList.replace('text-zinc-600', 'text-blue-500');
        document.getElementById('deviceName').innerText = "Casting to: " + currentRoom;
    }
}

function sendRemoteCommand(type, data = null) {
    if (!currentRoom) { if (type === 'PLAY_PAUSE') toggleLocalPlay(); return; }
    if (db) db.ref('rooms/' + currentRoom).update({ lastCmd: { type, data, ts: Date.now() } });
}

function handleCommand(cmd) {
    if (Date.now() - cmd.ts > 10000) return;
    if (cmd.type === 'PLAY_PAUSE') toggleLocalPlay();
    if (cmd.type === 'LOAD') loadMusic(cmd.data.id, cmd.data.t, cmd.data.img, cmd.data.a, true);
    if (cmd.type === 'TOGGLE_VIDEO') document.body.className = cmd.data ? 'h-screen flex flex-col mode-video' : 'h-screen flex flex-col mode-audio';
}

function toggleVideoMode() {
    videoEnabled = !videoEnabled;
    document.getElementById('videoToggle').innerText = `Video: ${videoEnabled ? 'On' : 'Off'}`;
    sendRemoteCommand('TOGGLE_VIDEO', videoEnabled);
}

const tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
document.body.appendChild(tag);

function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        height: '100%',
        width: '100%',
        playerVars: { 'autoplay': 1, 'controls': 0, 'rel': 0, 'showinfo': 0, 'iv_load_policy': 3 },
        events: {
            'onStateChange': onPlayerStateChange
        }
    });
}

function onPlayerStateChange(e) {
    playState = (e.data == YT.PlayerState.PLAYING);
    document.getElementById('playIcon').className = playState ? 'fa-solid fa-pause' : 'fa-solid fa-play ml-0.5';

    if (e.data == YT.PlayerState.PLAYING) {
        crossfadeTriggeredFlag = false;
        startPlaybackMonitoring();
        startTimelineTrackerEngine();
        if (syncRoomId && !syncIgnoreRemoteLoop) {
            broadcastSyncPlayback(true);
        }
    } else if (e.data == YT.PlayerState.PAUSED) {
        clearInterval(crossfadeIntervalPoller);
        clearInterval(timelineProgressPoller);
        if (syncRoomId && !syncIgnoreRemoteLoop) {
            broadcastSyncPlayback(false);
        }
    } else {
        clearInterval(crossfadeIntervalPoller);
        clearInterval(timelineProgressPoller);
    }

    if (e.data == YT.PlayerState.ENDED) {
        advanceQueueNext();
    }
}

function startTimelineTrackerEngine() {
    clearInterval(timelineProgressPoller);
    timelineProgressPoller = setInterval(() => {
        if (!player || typeof player.getCurrentTime !== 'function' || typeof player.getDuration !== 'function') return;
        const currentTime = player.getCurrentTime() || 0;
        const duration = player.getDuration() || 0;

        if (duration > 0) {
            const percentage = (currentTime / duration) * 100;
            document.getElementById('progressTimelineFill').style.width = `${percentage}%`;
            document.getElementById('progressTimeCurrent').innerText = formatTimelineClockString(currentTime);
            document.getElementById('progressTimeDuration').innerText = formatTimelineClockString(duration);
        }
    }, 250);
}

function formatTimelineClockString(timeSeconds) {
    const minutes = Math.floor(timeSeconds / 60);
    const seconds = Math.floor(timeSeconds % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

window.seekTrackTimeline = function(event) {
    if (!player || typeof player.getDuration !== 'function' || typeof player.seekTo !== 'function') return;
    const rail = document.getElementById('progressTimelineRail');
    const rect = rail.getBoundingClientRect();
    const clickPositionX = event.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, clickPositionX / rect.width));
    const duration = player.getDuration();

    if (duration > 0) {
        const destinationTargetTime = percentage * duration;
        player.seekTo(destinationTargetTime, true);
        document.getElementById('progressTimelineFill').style.width = `${percentage * 100}%`;
        document.getElementById('progressTimeCurrent').innerText = formatTimelineClockString(destinationTargetTime);
        if (syncRoomId && !syncIgnoreRemoteLoop) {
            broadcastSyncPlayback(playState, destinationTargetTime);
        }
    }
}

window.toggleTheaterMode = function(shouldActivate) {
    theaterViewActive = shouldActivate;
    const modal = document.getElementById('theater-viewframe');
    const hiddenContainer = document.getElementById('player-hidden-container');
    const mainVideoMount = document.getElementById('theaterVideoMount');

    if (shouldActivate) {
        modal.classList.add('active-frame');
        mainVideoMount.appendChild(hiddenContainer);
        hiddenContainer.classList.remove('opacity-0', 'pointer-events-none', 'w-1', 'h-1');
        hiddenContainer.className = "w-full h-full object-cover relative z-10";
    } else {
        modal.classList.remove('active-frame');
        document.body.appendChild(hiddenContainer);
        hiddenContainer.className = "absolute pointer-events-none opacity-0 left-0 top-0 w-1 h-1 overflow-hidden z-0";
    }
}

function startPlaybackMonitoring() {
    clearInterval(crossfadeIntervalPoller);
    if (crossfadeDurationSeconds <= 0) return;

    crossfadeIntervalPoller = setInterval(() => {
        if (!player || typeof player.getDuration !== 'function') return;
        const duration = player.getDuration();
        const currentTime = player.getCurrentTime();

        if (duration > 0 && (duration - currentTime <= crossfadeDurationSeconds) && !crossfadeTriggeredFlag) {
            crossfadeTriggeredFlag = true;
            executeAudioCrossfadeEngine();
        }
    }, 500);
}

function executeAudioCrossfadeEngine() {
    let volume = 100;
    const stepInterval = (crossfadeDurationSeconds * 1000) / 20;
    const volumeFadeInterval = setInterval(() => {
        volume -= 5;
        if (volume <= 0) {
            clearInterval(volumeFadeInterval);
            advanceQueueNext();
            if (player && typeof player.setVolume === 'function') player.setVolume(100);
        } else {
            if (player && typeof player.setVolume === 'function') player.setVolume(volume);
        }
    }, stepInterval);
}

window.toggleLocalPlay = function() {
    if(!player || typeof player.pauseVideo !== 'function') return;
    playState ? player.pauseVideo() : player.playVideo();
}

window.toggleAutoplayConfig = function(isActive) { autoplayEngineActive = isActive; }

window.updateCrossfadeConfig = function(val) {
    crossfadeDurationSeconds = parseInt(val);
    document.getElementById('crossfadeDurationLabel').innerText = crossfadeDurationSeconds > 0 ? `${crossfadeDurationSeconds}s` : 'Off';
    if (playState) startPlaybackMonitoring();
}

window.loadMusic = function(id, t, img, a, remoteBypass = false) {
    const parsedTitle = t.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    const parsedArtist = a.replace(/"/g, '&quot;').replace(/'/g, '&#39;');

    const trackingAsset = { id, t: parsedTitle, img, a: parsedArtist };
    const existingMatchIndex = playQueueArray.findIndex(item => item.id === id);

    if (existingMatchIndex === -1) {
        playQueueArray.push(trackingAsset);
        updateQueueInterfaceDisplay();
    }

    if (!remoteBypass && currentRoom && !isTV) {
        sendRemoteCommand('LOAD', { id, t: parsedTitle, img, a: parsedArtist });
        document.getElementById('nowArt').src = img;
        document.getElementById('nowTitle').innerText = parsedTitle;
        document.getElementById('nowArtistLabel').innerText = parsedArtist;
        return;
    }

    activeQueueIndex = playQueueArray.findIndex(item => item.id === id);
    updateQueueInterfaceDisplay();

    currentPlayingId = id;

    document.getElementById('theaterTrackTitle').innerText = parsedTitle;
    document.getElementById('theaterTrackArtist').innerText = parsedArtist;

    if (isTV) {
        player.loadVideoById(id);
        document.getElementById('tvArt').src = img;
        document.getElementById('tvTitle').innerText = parsedTitle;
        document.getElementById('tvArtist').innerText = parsedArtist;
    } else {
        player.loadVideoById(id);
        document.getElementById('nowArt').src = img;
        document.getElementById('nowTitle').innerText = parsedTitle;
        document.getElementById('nowArtistLabel').innerText = parsedArtist;
    }

    if (syncRoomId && !remoteBypass && !syncIgnoreRemoteLoop) {
        broadcastSyncPlayback(true, 0);
        sendSyncSystemMessage(`🎶 Now playing: ${parsedTitle}`);
    }
}

window.pushTrackToQueueArray = function(id, t, img, a, eventNode) {
    if (eventNode) eventNode.stopPropagation();
    const parsedTitle = t.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    const parsedArtist = a.replace(/"/g, '&quot;').replace(/'/g, '&#39;');

    if (playQueueArray.some(item => item.id === id)) return;
    playQueueArray.push({ id, t: parsedTitle, img, a: parsedArtist });
    updateQueueInterfaceDisplay();

    if (syncRoomId && !syncIgnoreRemoteLoop) {
        broadcastSyncQueue();
        sendSyncSystemMessage(`➕ ${syncUserName} added "${parsedTitle}" to the queue`);
    }
}

window.advanceQueueNext = function() {
    if (activeQueueIndex + 1 < playQueueArray.length) {
        activeQueueIndex++;
        const nextTrack = playQueueArray[activeQueueIndex];
        loadMusic(nextTrack.id, nextTrack.t, nextTrack.img, nextTrack.a, true);
    } else if (autoplayEngineActive && playQueueArray.length > 0) {
        triggerAutoplayDiscoveryContext();
    }
}

async function triggerAutoplayDiscoveryContext() {
    if (playQueueArray.length === 0) return;
    const sampleSeed = playQueueArray[activeQueueIndex >= 0 ? activeQueueIndex : playQueueArray.length - 1];
    const queryUrl = `/api/youtube?maxResults=5&q=${encodeURIComponent(sampleSeed.a + " music alternative")}`;
    const responseData = await fetchWithRetry(queryUrl);
    if (responseData && responseData.items && responseData.items.length > 0) {
        const structuralItem = responseData.items[Math.floor(Math.random() * responseData.items.length)];
        pushTrackToQueueArray(structuralItem.id.videoId, structuralItem.snippet.title, structuralItem.snippet.thumbnails.high.url, structuralItem.snippet.channelTitle);
        advanceQueueNext();
    }
}

window.removeQueueTrackIndex = function(index, eventNode) {
    if (eventNode) eventNode.stopPropagation();
    playQueueArray.splice(index, 1);
    if (activeQueueIndex === index) activeQueueIndex = Math.max(0, activeQueueIndex - 1);
    else if (activeQueueIndex > index) activeQueueIndex--;
    updateQueueInterfaceDisplay();
}

window.clearQueue = function() {
    playQueueArray = [];
    activeQueueIndex = -1;
    updateQueueInterfaceDisplay();
}

function updateQueueInterfaceDisplay() {
    const container = document.getElementById('queueContainerNode');
    if (!container) return;
    if (playQueueArray.length === 0) {
        container.innerHTML = `<p class="text-xs text-zinc-600 font-medium py-4 text-center">Queue empty. Add tracks below.</p>`;
        return;
    }
    container.innerHTML = playQueueArray.map((item, index) => {
        const isActive = index === activeQueueIndex;
        return `
            <div onclick="loadMusic('${item.id}', '${item.t.replace(/'/g, "\\'")}', '${item.img}', '${item.a.replace(/'/g, "\\'")}', true)" class="flex items-center gap-3 p-2 rounded-xl border ${isActive ? 'bg-white/10 border-white/30' : 'bg-zinc-950/40 border-white/5'} cursor-pointer hover:bg-zinc-900 group transition">
                <img src="${item.img}" class="w-10 h-10 rounded-lg object-cover bg-zinc-900 flex-shrink-0">
                <div class="flex-1 min-w-0">
                    <div class="text-xs font-bold truncate ${isActive ? 'text-white' : 'text-zinc-200'}">${item.t}</div>
                    <div class="text-[9px] text-zinc-500 truncate mt-0.5">${item.a}</div>
                </div>
                <button onclick="removeQueueTrackIndex(${index}, event)" class="opacity-0 group-hover:opacity-100 text-zinc-500 hover:text-white transition px-1 text-xs"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
    }).join('');
}

window.toggleFullscreen = function() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => console.error("Fullscreen error:", err));
    } else {
        document.exitFullscreen();
    }
}

window.triggerPageSearch = async function() {
    const query = document.getElementById('searchPageInput').value.trim();
    if (!query) return;
    switchPage('search');

    const grid = document.getElementById('searchGrid');
    grid.innerHTML = '<div class="col-span-full py-20 text-center"><i class="fa-solid fa-circle-notch fa-spin text-4xl text-white"></i></div>';
    const data = await fetchWithRetry(`/api/youtube?maxResults=18&q=${encodeURIComponent(query)}`);
    if (data && data.items) render(data.items, 'searchGrid');
    else grid.innerHTML = '<p class="col-span-full text-center text-zinc-500">Service threshold timed out. Verify rotation manifest.</p>';
}

window.triggerQuickFilter = function(query) {
    const input = document.getElementById('searchPageInput');
    if (input) {
        input.value = query;
        triggerPageSearch();
    }
}

function render(items, gridId) {
    document.getElementById(gridId).innerHTML = items.map(i => {
        const titleSought = i.snippet.title.replace(/"/g, '&quot;').replace(/'/g, '\\\'');
        const trackArtist = i.snippet.channelTitle.replace(/"/g, '&quot;').replace(/'/g, '\\\'');
        return `
            <div class="glass p-4 rounded-2xl cursor-pointer hover-card transition group relative flex flex-col h-full" onclick="loadMusic('${i.id.videoId}', '${titleSought}', '${i.snippet.thumbnails.high.url}', '${trackArtist}')">
                <div class="relative overflow-hidden rounded-xl mb-4 aspect-square">
                    <img src="${i.snippet.thumbnails.high.url}" class="w-full h-full object-cover group-hover:scale-105 transition shadow-lg">
                    <button onclick="pushTrackToQueueArray('${i.id.videoId}', '${titleSought}', '${i.snippet.thumbnails.high.url}', '${trackArtist}', event)" class="absolute bottom-2 right-2 w-8 h-8 bg-black/80 hover:bg-white hover:text-black rounded-lg backdrop-blur-md flex items-center justify-center border border-white/10 text-white opacity-0 group-hover:opacity-100 transition transform translate-y-1 group-hover:translate-y-0" title="Add to Queue">
                        <i class="fa-solid fa-plus text-xs"></i>
                    </button>
                </div>
                <div class="font-bold line-clamp-2 text-sm text-white flex-1">${i.snippet.title}</div>
                <div class="text-[10px] text-zinc-500 font-bold uppercase mt-2 tracking-widest truncate">${i.snippet.channelTitle}</div>
            </div>
        `}).join('');
}

window.switchPage = function(pageId) {
    const pages = ['discover', 'search', 'cast', 'queue'];
    pages.forEach(p => {
        const viewEl = document.getElementById(p + 'View');
        if (viewEl) {
            if (p === pageId) {
                viewEl.classList.remove('hidden');
                viewEl.style.animation = 'applePageSlideIn 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards';
            } else {
                viewEl.classList.add('hidden');
            }
        }
        const btn = document.getElementById(`nav-${p}-btn`);
        if (btn) {
            if (p === pageId) {
                btn.className = "w-full text-left flex items-center gap-4 py-2 px-3 text-white transition apple-nav-btn active";
            } else {
                btn.className = "w-full text-left flex items-center gap-4 py-2 px-3 text-zinc-400 hover:text-white transition apple-nav-btn";
            }
        }
    });
    location.hash = pageId;
}

function setDynamicAmbientBlur(coverUrl, fallbackSeed) {
    if (!coverUrl) {
        setDynamicThemeFallback(fallbackSeed);
        return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = coverUrl + (coverUrl.includes('?') ? '&' : '?') + 't=' + Date.now();
    img.onload = function() {
        try {
            const canvas = document.createElement('canvas');
            canvas.width = 10;
            canvas.height = 10;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, 10, 10);

            const imgData = ctx.getImageData(0, 0, 10, 10).data;
            let r = 0, g = 0, b = 0, count = 0;

            for (let i = 0; i < imgData.length; i += 4) {
                if (imgData[i+3] < 50) continue;
                r += imgData[i];
                g += imgData[i+1];
                b += imgData[i+2];
                count++;
            }

            if (count === 0) throw new Error("No solid pixels detected");

            r = Math.floor(r / count);
            g = Math.floor(g / count);
            b = Math.floor(b / count);

            const color = `rgb(${r}, ${g}, ${b})`;
            document.documentElement.style.setProperty('--accent', color);
            document.documentElement.style.setProperty('--accent-glow', `rgba(${r}, ${g}, ${b}, 0.35)`);
        } catch (e) {
            console.warn("CORS/Canvas extraction failed, fallback to title hash.", e);
            setDynamicThemeFallback(fallbackSeed);
        }
    };
    img.onerror = function() {
        setDynamicThemeFallback(fallbackSeed);
    };
}

function setDynamicThemeFallback(seedText) {
    let hash = 0;
    for (let i = 0; i < seedText.length; i++) {
        hash = seedText.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = Math.abs(hash) % 360;
    document.documentElement.style.setProperty('--accent', `hsl(${hue}, 75%, 45%)`);
    document.documentElement.style.setProperty('--accent-glow', `hsla(${hue}, 75%, 45%, 0.35)`);
}

window.applyAudioPreset = function(preset) {
    const btns = document.querySelectorAll('.eq-preset-btn');
    btns.forEach(b => {
        b.className = "eq-preset-btn px-4 py-2.5 rounded-xl border border-white/5 bg-zinc-900 text-xs text-zinc-300 font-bold transition hover:bg-white/10";
    });

    const activeBtn = document.querySelector(`.eq-preset-btn[data-preset="${preset}"]`);
    if (activeBtn) {
        activeBtn.className = "eq-preset-btn active px-4 py-2.5 rounded-xl border border-white/5 bg-white/5 text-xs text-zinc-300 font-bold transition hover:bg-white/10";
    }
};

window.startCastingRoomNode = function(asTV = false) {
    if (!db) {
        alert("Firebase connection is initializing, please try again in a moment.");
        return;
    }
    const roomInput = document.getElementById('castRoomInput');
    if (!roomInput) return;
    const roomVal = roomInput.value.trim().toLowerCase();
    if (!roomVal) {
        alert("Please enter a valid Cast Room ID.");
        return;
    }

    currentRoom = roomVal;

    if (asTV) {
        isTV = true;
        document.getElementById('tvMode').classList.add('active');
        const roomBadge = document.getElementById('tvRoomTag');
        roomBadge.innerText = `ROOM ACCESS ID: ${currentRoom.toUpperCase()}`;
        roomBadge.classList.remove('hidden');
        const innerIframeTarget = document.getElementById('player-hidden-container');
        document.getElementById('player-wrapper-tv').appendChild(innerIframeTarget);
        innerIframeTarget.classList.remove('opacity-0', 'pointer-events-none', 'w-1', 'h-1');
        innerIframeTarget.className = "w-full h-full object-cover";

        db.ref('rooms/' + currentRoom).on('value', s => {
            if (s.val()?.lastCmd) handleCommand(s.val().lastCmd);
        });

        document.getElementById('castStatusIndicator').className = "w-3 h-3 rounded-full bg-emerald-500 animate-pulse";
        document.getElementById('castStatusText').className = "text-xs font-bold text-emerald-400";
        document.getElementById('castStatusText').innerText = `Active Receiver (Room: ${currentRoom.toUpperCase()})`;
        document.getElementById('castDisconnectBtn').classList.remove('hidden');
    } else {
        isTV = false;
        db.ref('rooms/' + currentRoom).update({
            active: true,
            lastUpdated: Date.now()
        }).then(() => {
            document.getElementById('castStatusIndicator').className = "w-3 h-3 rounded-full bg-emerald-500 animate-pulse";
            document.getElementById('castStatusText').className = "text-xs font-bold text-emerald-400";
            document.getElementById('castStatusText').innerText = `Casting Controller Active (Room: ${currentRoom.toUpperCase()})`;
            document.getElementById('castDisconnectBtn').classList.remove('hidden');

            document.getElementById('activeDevice').className = "flex items-center gap-3 px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 font-bold text-[9px] uppercase tracking-widest transition";
            document.getElementById('deviceName').innerText = "Casting to: " + currentRoom.toUpperCase();
        }).catch(err => {
            alert("Casting failed: " + err.message);
        });
    }
};

window.disconnectCastingNode = function() {
    if (currentRoom) {
        if (isTV) {
            document.getElementById('tvMode').classList.remove('active');
            const roomBadge = document.getElementById('tvRoomTag');
            roomBadge.classList.add('hidden');

            const innerIframeTarget = document.getElementById('player-hidden-container');
            document.body.appendChild(innerIframeTarget);
            innerIframeTarget.className = "absolute pointer-events-none opacity-0 left-0 top-0 w-1 h-1 overflow-hidden z-0";

            db.ref('rooms/' + currentRoom).off('value');
        }

        document.getElementById('castStatusIndicator').className = "w-3 h-3 rounded-full bg-zinc-700 animate-pulse";
        document.getElementById('castStatusText').className = "text-xs font-bold text-zinc-500";
        document.getElementById('castStatusText').innerText = "Not casting";
        document.getElementById('castDisconnectBtn').classList.add('hidden');

        document.getElementById('activeDevice').className = "flex items-center gap-3 px-4 py-2 rounded-full bg-zinc-900/50 text-zinc-600 font-bold text-[9px] uppercase tracking-widest transition";
        document.getElementById('deviceName').innerText = "Local Device";

        currentRoom = null;
        isTV = false;
    }
};


window.openSyncModal = function() {
    const modal = document.getElementById('syncRoomModal');
    if (!modal) return;
    modal.classList.add('active');

    const joinView = document.getElementById('syncModalJoinView');
    const activeView = document.getElementById('syncModalActiveView');

    if (syncRoomId) {
        joinView.classList.add('hidden');
        activeView.classList.remove('hidden');
        document.getElementById('syncModalActiveRoomText').innerText = syncRoomId.toUpperCase();

        const roleBadge = document.getElementById('syncModalRoleBadge');
        if (roleBadge) {
            roleBadge.className = isSyncHost ? 'sync-role-badge sync-role-host' : 'sync-role-badge sync-role-guest';
            roleBadge.innerText = isSyncHost ? 'HOST' : 'GUEST';
        }

        const appDeepLink = document.getElementById('syncModalAppDeepLink');
        if (appDeepLink) {
            appDeepLink.href = `beatwave://sync?room=${encodeURIComponent(syncRoomId)}`;
        }
    } else {
        joinView.classList.remove('hidden');
        activeView.classList.add('hidden');
        const input = document.getElementById('syncModalRoomInput');
        if (input) input.focus();
    }
};

window.closeSyncModal = function() {
    const modal = document.getElementById('syncRoomModal');
    if (modal) modal.classList.remove('active');
};

window.toggleSyncChatDrawer = function(forceState = null) {
    const drawer = document.getElementById('syncChatDrawer');
    if (!drawer) return;

    if (forceState !== null) {
        syncChatDrawerOpen = forceState;
    } else {
        syncChatDrawerOpen = !syncChatDrawerOpen;
    }

    if (syncChatDrawerOpen) {
        drawer.classList.add('open');
        syncUnreadMessagesCount = 0;
        const badge = document.getElementById('syncUnreadBadge');
        if (badge) {
            badge.innerText = '0';
            badge.classList.add('hidden');
        }
        const input = document.getElementById('syncChatInput');
        if (input) input.focus();

        const container = document.getElementById('syncChatMessages');
        if (container) container.scrollTop = container.scrollHeight;
    } else {
        drawer.classList.remove('open');
    }
};

window.hostNewSyncRoomFromModal = function() {
    const randomCode = 'WAVE' + Math.floor(1000 + Math.random() * 9000);
    joinSyncRoom(randomCode, true);
    closeSyncModal();
};

window.joinSyncRoomFromModal = function() {
    const input = document.getElementById('syncModalRoomInput');
    if (!input) return;
    const roomCode = input.value.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
    if (!roomCode) {
        alert("Please enter a valid room code.");
        return;
    }
    joinSyncRoom(roomCode, false);
    closeSyncModal();
};

window.joinSyncRoom = function(roomCode, asHost = false) {
    if (!db) {
        alert("Connecting to database, please try again in a moment.");
        return;
    }

    const cleanRoom = roomCode.toUpperCase().replace(/[^A-Z0-9_-]/g, '');
    if (!cleanRoom) return;

    if (syncRoomId && syncRoomId !== cleanRoom) {
        leaveSyncRoom();
    }

    syncRoomId = cleanRoom;
    isSyncHost = asHost;

    const pill = document.getElementById('syncStatusPill');
    const roomNameText = document.getElementById('syncRoomNameText');
    const roleBadge = document.getElementById('syncRoleBadge');

    if (pill && roomNameText && roleBadge) {
        pill.classList.remove('hidden');
        roomNameText.innerText = syncRoomId;
        roleBadge.className = isSyncHost ? 'sync-role-badge sync-role-host' : 'sync-role-badge sync-role-guest';
        roleBadge.innerText = isSyncHost ? 'HOST' : 'GUEST';
    }

    const chatRoomName = document.getElementById('syncChatRoomName');
    if (chatRoomName) chatRoomName.innerText = syncRoomId;

    const clientRef = db.ref(`sync_rooms/${syncRoomId}/listeners/${syncClientId}`);
    clientRef.set({
        name: syncUserName,
        role: isSyncHost ? 'host' : 'guest',
        joinedAt: Date.now(),
        lastSeen: Date.now()
    });
    clientRef.onDisconnect().remove();

    setupSyncRoomListeners();

    sendSyncSystemMessage(`${syncUserName} joined the room.`);

    showLiveToast(`Connected to Sync Room: ${syncRoomId} (${isSyncHost ? 'Host' : 'Guest'})`);

    const url = new URL(window.location);
    url.searchParams.set('sync', syncRoomId);
    window.history.replaceState({}, '', url);
};

window.leaveSyncRoom = function() {
    if (!syncRoomId) return;

    if (db) {
        db.ref(`sync_rooms/${syncRoomId}/listeners/${syncClientId}`).remove();
        if (syncPlaybackRef) syncPlaybackRef.off();
        if (syncChatRef) syncChatRef.off();
        if (syncListenersRef) syncListenersRef.off();
        if (syncQueueRef) syncQueueRef.off();
    }

    sendSyncSystemMessage(`${syncUserName} left the room.`);
    showLiveToast(`Disconnected from Sync Room ${syncRoomId}`);

    syncRoomId = null;
    isSyncHost = false;

    const pill = document.getElementById('syncStatusPill');
    if (pill) pill.classList.add('hidden');

    closeSyncModal();
    toggleSyncChatDrawer(false);

    const url = new URL(window.location);
    url.searchParams.delete('sync');
    url.searchParams.delete('room');
    window.history.replaceState({}, '', url);
};

window.copySyncRoomLink = function() {
    if (!syncRoomId) return;
    const inviteUrl = `${window.location.origin}/sync.html?room=${encodeURIComponent(syncRoomId)}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(inviteUrl).then(() => {
            showLiveToast("Invite link copied to clipboard!");
        }).catch(() => {
            prompt("Copy room invite link:", inviteUrl);
        });
    } else {
        prompt("Copy room invite link:", inviteUrl);
    }
};

function setupSyncRoomListeners() {
    if (!db || !syncRoomId) return;

    syncListenersRef = db.ref(`sync_rooms/${syncRoomId}/listeners`);
    syncListenersRef.on('value', snapshot => {
        const listeners = snapshot.val() || {};
        const count = Object.keys(listeners).length;

        const countText = `${count} listener${count === 1 ? '' : 's'}`;
        const headerCountNode = document.getElementById('syncListenersCount');
        const chatCountNode = document.getElementById('syncChatListenerCount');
        const modalCountNode = document.getElementById('syncModalListenersText');

        if (headerCountNode) headerCountNode.innerText = `${count}`;
        if (chatCountNode) chatCountNode.innerText = `${countText} online`;
        if (modalCountNode) modalCountNode.innerText = `${countText} Connected`;
    });

    syncPlaybackRef = db.ref(`sync_rooms/${syncRoomId}/playback`);
    syncPlaybackRef.on('value', snapshot => {
        const playback = snapshot.val();
        if (!playback) return;

        if (playback.updatedBy === syncClientId) return;

        syncIgnoreRemoteLoop = true;

        if (playback.videoId && playback.videoId !== currentPlayingId) {
            currentPlayingId = playback.videoId;
            loadMusic(playback.videoId, playback.title, playback.artUrl, playback.artist, true);
        }

        if (player && typeof player.getPlayerState === 'function') {
            const isPlayerPlaying = player.getPlayerState() === YT.PlayerState.PLAYING;
            if (playback.isPlaying && !isPlayerPlaying) {
                player.playVideo();
            } else if (!playback.isPlaying && isPlayerPlaying) {
                player.pauseVideo();
            }

            if (playback.isPlaying && typeof player.getCurrentTime === 'function') {
                const elapsedSinceUpdate = (Date.now() - playback.updatedAt) / 1000;
                const expectedCurrentTime = playback.currentTime + elapsedSinceUpdate;
                const localCurrentTime = player.getCurrentTime() || 0;

                if (Math.abs(expectedCurrentTime - localCurrentTime) > 2.5) {
                    player.seekTo(expectedCurrentTime, true);
                }
            }
        }

        setTimeout(() => { syncIgnoreRemoteLoop = false; }, 300);
    });

    syncQueueRef = db.ref(`sync_rooms/${syncRoomId}/queue`);
    syncQueueRef.on('value', snapshot => {
        const queueData = snapshot.val();
        if (queueData) {
            playQueueArray = Array.isArray(queueData) ? queueData : Object.values(queueData);
            updateQueueInterfaceDisplay();
        }
    });

    const chatContainer = document.getElementById('syncChatMessages');
    if (chatContainer) {
        chatContainer.innerHTML = `
            <div class="chat-msg-item chat-msg-system">
                <div class="chat-bubble">Connected to room #${syncRoomId}. Start chatting!</div>
            </div>
        `;
    }

    syncChatRef = db.ref(`sync_rooms/${syncRoomId}/chat`);
    syncChatRef.limitToLast(50).on('child_added', snapshot => {
        const msg = snapshot.val();
        if (!msg) return;
        appendSyncChatMessage(msg);
    });
}

function broadcastSyncPlayback(isPlaying = null, seekTime = null) {
    if (!syncRoomId || !db || syncIgnoreRemoteLoop) return;

    const currentTrack = playQueueArray[activeQueueIndex] || {};
    const currentTime = (seekTime !== null) ? seekTime : (player && typeof player.getCurrentTime === 'function' ? player.getCurrentTime() : 0);
    const playingState = (isPlaying !== null) ? isPlaying : playState;

    db.ref(`sync_rooms/${syncRoomId}/playback`).set({
        videoId: currentTrack.id || currentPlayingId || '',
        title: currentTrack.t || document.getElementById('nowTitle')?.innerText || '',
        artist: currentTrack.a || document.getElementById('nowArtistLabel')?.innerText || '',
        artUrl: currentTrack.img || document.getElementById('nowArt')?.src || '',
        isPlaying: playingState,
        currentTime: currentTime || 0,
        updatedAt: Date.now(),
        updatedBy: syncClientId
    });
}

function broadcastSyncQueue() {
    if (!syncRoomId || !db) return;
    db.ref(`sync_rooms/${syncRoomId}/queue`).set(playQueueArray);
}

function sendSyncSystemMessage(text) {
    if (!syncRoomId || !db) return;
    db.ref(`sync_rooms/${syncRoomId}/chat`).push({
        sender: 'System',
        text: text,
        isSystem: true,
        timestamp: Date.now()
    });
}

window.handleSendSyncChatMessage = function(event) {
    if (event) event.preventDefault();
    if (!syncRoomId || !db) {
        showLiveToast("Join a Sync Room first to send chat messages!");
        return;
    }

    const input = document.getElementById('syncChatInput');
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;

    db.ref(`sync_rooms/${syncRoomId}/chat`).push({
        sender: syncUserName,
        senderId: syncClientId,
        text: text,
        isHost: isSyncHost,
        timestamp: Date.now()
    }).then(() => {
        input.value = '';
    }).catch(err => {
        console.error("Chat error:", err);
    });
};

function appendSyncChatMessage(msg) {
    const container = document.getElementById('syncChatMessages');
    if (!container) return;

    const isSelf = msg.senderId === syncClientId;
    const isSystem = msg.isSystem || msg.sender === 'System';

    const msgEl = document.createElement('div');
    msgEl.className = isSystem ? 'chat-msg-item chat-msg-system' : (isSelf ? 'chat-msg-item chat-msg-self' : 'chat-msg-item chat-msg-peer');

    const timeStr = new Date(msg.timestamp || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (isSystem) {
        msgEl.innerHTML = `<div class="chat-bubble">${msg.text}</div>`;
    } else {
        const roleHtml = msg.isHost ? `<span class="sync-role-badge sync-role-host" style="font-size: 8px; padding: 1px 5px;">HOST</span>` : '';
        msgEl.innerHTML = `
            <div class="chat-msg-meta">
                <span>${msg.sender}</span>
                ${roleHtml}
                <span>· ${timeStr}</span>
            </div>
            <div class="chat-bubble">${escapeHtml(msg.text)}</div>
        `;
    }

    container.appendChild(msgEl);
    container.scrollTop = container.scrollHeight;

    if (!syncChatDrawerOpen && !isSelf) {
        syncUnreadMessagesCount++;
        const badge = document.getElementById('syncUnreadBadge');
        if (badge) {
            badge.innerText = syncUnreadMessagesCount > 9 ? '9+' : syncUnreadMessagesCount;
            badge.classList.remove('hidden');
        }
        if (!isSystem) {
            showLiveToast(`💬 ${msg.sender}: ${msg.text}`);
        }
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.innerText = text;
    return div.innerHTML;
}

window.onload = async () => {
    const progressNode = document.getElementById('loadingProgressFillNode');
    if(progressNode) progressNode.style.width = '50%';

    initBackgroundVideo();

    fetchGithubDownloads();

    const initialHash = location.hash.replace('#', '') || 'discover';
    switchPage(initialHash);
    window.addEventListener('hashchange', () => {
        const hash = location.hash.replace('#', '') || 'discover';
        switchPage(hash);
    });

    const liquidBtn = document.getElementById('liquidToggleBtn');
    const isLightInit = document.body.classList.contains('light-theme');
    if (liquidBtn) {
        if (isLightInit) liquidBtn.classList.add('active');
        liquidBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            const isLightNow = document.body.classList.contains('light-theme');
            if (isLightNow) {
                liquidBtn.classList.add('active');
            } else {
                liquidBtn.classList.remove('active');
            }
            localStorage.setItem('beatwave-theme', isLightNow ? 'light' : 'dark');
        });
    }

    const searchInput = document.getElementById('searchPageInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', e => { if (e.key === 'Enter') triggerPageSearch(); });
    }

    const urlParams = new URLSearchParams(window.location.search);
    const syncParam = urlParams.get('sync') || urlParams.get('room');
    if (syncParam) {
        setTimeout(() => {
            joinSyncRoom(syncParam, false);
        }, 600);
    }

    if(progressNode) progressNode.style.width = '100%';
    setTimeout(() => {
        const loader = document.getElementById('loading-screen');
        if(loader) loader.classList.add('fade-out');
    }, 100);

    fetchWithRetry(`/api/youtube?maxResults=12&q=${encodeURIComponent('trending music')}`)
        .then(data => {
            if (data && data.items) render(data.items, 'trendingGrid');
        });
};


(function initBeatWaveMultiSource() {
  let activeSource = 'all';
  let activeEngine = 'youtube';
  let currentVolume = 0.9;
  const fallbackArt = 'beatwave%20new%20new.png';
  const origLoadMusic = window.loadMusic;
  const origTogglePlay = window.toggleLocalPlay;
  const origSeek = window.seekTrackTimeline;
  const origNext = window.advanceQueueNext;

  function audioEl() {
    return document.getElementById('bwAudioPlayer');
  }

  function escAttr(str) {
    return String(str || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function escHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function updateSourceNote() {
    const note = document.getElementById('searchSourceNote');
    if (!note) return;
    if (activeSource === 'audius') note.textContent = 'Searching Audius — free, ad-free independent music (no API key needed).';
    else if (activeSource === 'youtube') note.textContent = 'Searching YouTube via server-side /api/youtube.';
    else note.textContent = 'Searching Audius (free, no key needed) and YouTube.';
  }

  function syncAudioUi() {
    const el = audioEl();
    if (!el || activeEngine !== 'audius') return;
    const dur = el.duration || 0;
    const cur = el.currentTime || 0;
    if (dur > 0) {
      const fill = document.getElementById('progressTimelineFill');
      const curEl = document.getElementById('progressTimeCurrent');
      const durEl = document.getElementById('progressTimeDuration');
      if (fill) fill.style.width = `${(cur / dur) * 100}%`;
      if (curEl) curEl.textContent = formatTimelineClockString(cur);
      if (durEl) durEl.textContent = formatTimelineClockString(dur);
    }
  }

  function bindAudioEvents() {
    const el = audioEl();
    if (!el || el.dataset.bwBound) return;
    el.dataset.bwBound = '1';
    el.volume = currentVolume;
    el.addEventListener('play', () => {
      if (activeEngine !== 'audius') return;
      playState = true;
      const icon = document.getElementById('playIcon');
      if (icon) icon.className = 'fa-solid fa-pause';
    });
    el.addEventListener('pause', () => {
      if (activeEngine !== 'audius') return;
      playState = false;
      const icon = document.getElementById('playIcon');
      if (icon) icon.className = 'fa-solid fa-play ml-0.5';
    });
    el.addEventListener('timeupdate', syncAudioUi);
    el.addEventListener('loadedmetadata', syncAudioUi);
    el.addEventListener('ended', () => {
      if (activeEngine === 'audius') window.advanceQueueNext();
    });
    el.addEventListener('error', () => {
      if (activeEngine === 'audius') {
        playState = false;
        const icon = document.getElementById('playIcon');
        if (icon) icon.className = 'fa-solid fa-play ml-0.5';
      }
    });
  }

  function renderUnifiedTracks(tracks, gridId, emptyTitle, emptyMsg) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    if (!tracks || !tracks.length) {
      grid.innerHTML = `<div class="bw-empty-state"><h3>${escHtml(emptyTitle || 'No tracks found')}</h3><p>${escHtml(emptyMsg || 'Try another search query or switch music source.')}</p></div>`;
      return;
    }
    grid.innerHTML = tracks.map((t) => {
      const id = escAttr(t.id);
      const title = escAttr(t.title);
      const artist = escAttr(t.artist);
      const art = escAttr(t.artwork || fallbackArt);
      const src = escAttr(t.source || 'youtube');
      const stream = escAttr(t.streamUrl || '');
      const badge = t.source === 'audius' ? 'Audius' : 'YouTube';
      return `
        <div class="bw-track-card" onclick="playUnifiedTrack('${id}','${title}','${art}','${artist}','${src}','${stream}')">
          <div class="bw-track-art-wrap">
            <img src="${art}" class="bw-track-art" alt="${escHtml(t.title)}" loading="lazy" onerror="this.src='${fallbackArt}'">
            <span class="bw-track-source">${badge}</span>
            <button type="button" class="bw-track-add" aria-label="Add to queue" title="Add to Queue" onclick="queueUnifiedTrack(event,'${id}','${title}','${art}','${artist}','${src}','${stream}')">
              <i class="fa-solid fa-plus text-xs"></i>
            </button>
          </div>
          <div class="bw-track-title">${escHtml(t.title)}</div>
          <div class="bw-track-artist">${escHtml(t.artist)}</div>
        </div>
      `;
    }).join('');
  }

  window.playUnifiedTrack = function(id, title, art, artist, source, streamUrl) {
    bindAudioEvents();
    const track = { id, t: title, img: art || fallbackArt, a: artist, source: source || 'youtube', streamUrl: streamUrl || '' };
    const existing = playQueueArray.findIndex((item) => item.id === id && (item.source || 'youtube') === track.source);
    if (existing === -1) {
      playQueueArray.push(track);
      activeQueueIndex = playQueueArray.length - 1;
    } else {
      activeQueueIndex = existing;
    }
    updateQueueInterfaceDisplay();
    currentPlayingId = id;

    const el = audioEl();
    if (track.source === 'audius' && track.streamUrl && el) {
      activeEngine = 'audius';
      try { if (player && typeof player.pauseVideo === 'function') player.pauseVideo(); } catch {}
      clearInterval(timelineProgressPoller);
      el.src = track.streamUrl;
      el.volume = currentVolume;
      el.play().catch(() => {});
      const nowArt = document.getElementById('nowArt');
      const nowTitle = document.getElementById('nowTitle');
      const nowArtist = document.getElementById('nowArtistLabel');
      const thTitle = document.getElementById('theaterTrackTitle');
      const thArtist = document.getElementById('theaterTrackArtist');
      if (nowArt) nowArt.src = track.img;
      if (nowTitle) nowTitle.textContent = title;
      if (nowArtist) nowArtist.textContent = artist;
      if (thTitle) thTitle.textContent = title;
      if (thArtist) thArtist.textContent = artist;
      const fill = document.getElementById('progressTimelineFill');
      if (fill) fill.style.width = '0%';
    } else {
      activeEngine = 'youtube';
      if (el) { el.pause(); el.removeAttribute('src'); }
      if (typeof origLoadMusic === 'function') origLoadMusic(id, title, track.img, artist, true);
    }
  };

  window.queueUnifiedTrack = function(ev, id, title, art, artist, source, streamUrl) {
    if (ev) ev.stopPropagation();
    const src = source || 'youtube';
    if (playQueueArray.some((item) => item.id === id && (item.source || 'youtube') === src)) return;
    playQueueArray.push({ id, t: title, img: art || fallbackArt, a: artist, source: src, streamUrl: streamUrl || '' });
    updateQueueInterfaceDisplay();
  };

  window.loadMusic = function(id, t, img, a, remoteBypass) {
    const match = playQueueArray.find((item) => item.id === id && item.source === 'audius' && item.streamUrl);
    if (match) {
      window.playUnifiedTrack(match.id, match.t, match.img, match.a, 'audius', match.streamUrl);
      return;
    }
    activeEngine = 'youtube';
    const el = audioEl();
    if (el) el.pause();
    if (typeof origLoadMusic === 'function') origLoadMusic(id, t, img, a, remoteBypass);
  };

  window.toggleLocalPlay = function() {
    if (activeEngine === 'audius') {
      const el = audioEl();
      if (!el || !el.src) return;
      el.paused ? el.play().catch(() => {}) : el.pause();
      return;
    }
    if (typeof origTogglePlay === 'function') origTogglePlay();
  };

  window.seekTrackTimeline = function(event) {
    if (activeEngine === 'audius') {
      const el = audioEl();
      const rail = document.getElementById('progressTimelineRail');
      if (!el || !rail || !el.duration) return;
      const rect = rail.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      el.currentTime = pct * el.duration;
      syncAudioUi();
      return;
    }
    if (typeof origSeek === 'function') origSeek(event);
  };

  window.advanceQueueNext = function() {
    if (activeQueueIndex + 1 < playQueueArray.length) {
      activeQueueIndex++;
      const next = playQueueArray[activeQueueIndex];
      if (next.source === 'audius' && next.streamUrl) {
        window.playUnifiedTrack(next.id, next.t, next.img, next.a, 'audius', next.streamUrl);
      } else {
        activeEngine = 'youtube';
        if (typeof origLoadMusic === 'function') origLoadMusic(next.id, next.t, next.img, next.a, true);
      }
      return;
    }
    if (typeof origNext === 'function') origNext();
  };

  window.playPreviousTrack = function() {
    if (!playQueueArray.length) return;
    if (activeEngine === 'audius') {
      const el = audioEl();
      if (el && el.currentTime > 3) { el.currentTime = 0; syncAudioUi(); return; }
    }
    activeQueueIndex = activeQueueIndex > 0 ? activeQueueIndex - 1 : 0;
    const prev = playQueueArray[activeQueueIndex];
    if (!prev) return;
    if (prev.source === 'audius' && prev.streamUrl) {
      window.playUnifiedTrack(prev.id, prev.t, prev.img, prev.a, 'audius', prev.streamUrl);
    } else {
      activeEngine = 'youtube';
      if (typeof origLoadMusic === 'function') origLoadMusic(prev.id, prev.t, prev.img, prev.a, true);
    }
  };

  window.setPlayerVolume = function(val) {
    const pct = Math.max(0, Math.min(100, Number(val) || 0));
    currentVolume = pct / 100;
    const el = audioEl();
    if (el) el.volume = currentVolume;
    try { if (player && typeof player.setVolume === 'function') player.setVolume(pct); } catch {}
  };

  window.setMusicSource = function(src) {
    activeSource = ['all', 'audius', 'youtube'].includes(src) ? src : 'all';
    document.querySelectorAll('.bw-source-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.source === activeSource);
    });
    updateSourceNote();
    const input = document.getElementById('searchPageInput');
    if (input && input.value.trim()) window.triggerPageSearch();
    else loadDiscoverTrending();
  };

  async function fetchAudius(query, limit, trending) {
    const url = trending
      ? `/api/audius?trending=1&limit=${limit || 18}`
      : `/api/audius?q=${encodeURIComponent(query)}&limit=${limit || 18}`;
    const data = await fetchWithRetry(url);
    return data && Array.isArray(data.items) ? data.items : [];
  }

  async function fetchYoutubeNormalized(query, limit) {
    const data = await fetchWithRetry(`/api/youtube?maxResults=${limit || 12}&q=${encodeURIComponent(query)}`);
    if (!data || !Array.isArray(data.items)) return [];
    return data.items
      .filter((i) => i && i.id && i.id.videoId && i.snippet)
      .map((i) => ({
        id: i.id.videoId,
        source: 'youtube',
        title: i.snippet.title || 'Untitled',
        artist: i.snippet.channelTitle || 'YouTube',
        artwork: (i.snippet.thumbnails && (i.snippet.thumbnails.high?.url || i.snippet.thumbnails.medium?.url)) || fallbackArt,
        streamUrl: ''
      }));
  }

  window.triggerPageSearch = async function() {
    const input = document.getElementById('searchPageInput');
    const query = input ? input.value.trim() : '';
    if (!query) return;
    switchPage('search');
    const grid = document.getElementById('searchGrid');
    if (grid) grid.innerHTML = '<div class="bw-empty-state"><h3>Searching…</h3><p>Fetching ad-free tracks.</p></div>';
    const tasks = [];
    if (activeSource === 'all' || activeSource === 'audius') tasks.push(fetchAudius(query, 18, false));
    if (activeSource === 'all' || activeSource === 'youtube') tasks.push(fetchYoutubeNormalized(query, 12));
    const results = (await Promise.all(tasks)).flat();
    if (!results.length && activeSource === 'youtube') {
      renderUnifiedTracks([], 'searchGrid', 'YouTube API key not configured', 'Add YOUTUBE_API_KEYS in Vercel Environment Variables, or switch to Audius for free instant playback.');
      return;
    }
    renderUnifiedTracks(results, 'searchGrid', 'No tracks found', 'Try another artist or song title.');
  };

  async function loadDiscoverTrending() {
    const grid = document.getElementById('trendingGrid');
    if (!grid) return;
    if (activeSource === 'youtube') {
      const yt = await fetchYoutubeNormalized('trending music official audio', 12);
      renderUnifiedTracks(yt, 'trendingGrid', 'YouTube API key not configured', 'Add YOUTUBE_API_KEYS in Vercel Environment Variables, or switch to Audius / All sources for free streaming.');
      return;
    }
    const audius = await fetchAudius('', 18, true);
    renderUnifiedTracks(audius, 'trendingGrid', 'Catalog temporarily unavailable', 'Search above or try again in a moment.');
  }

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || e.target?.isContentEditable;
    if (e.key === 'Escape') {
      if (typeof toggleTheaterMode === 'function') toggleTheaterMode(false);
      return;
    }
    if (typing) return;
    if (e.code === 'Space') {
      e.preventDefault();
      window.toggleLocalPlay();
    } else if (e.key === '/') {
      e.preventDefault();
      switchPage('search');
      const input = document.getElementById('searchPageInput');
      if (input) input.focus();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      bindAudioEvents();
      updateSourceNote();
      loadDiscoverTrending();
    }, { once: true });
  } else {
    bindAudioEvents();
    updateSourceNote();
    loadDiscoverTrending();
  }
})();
