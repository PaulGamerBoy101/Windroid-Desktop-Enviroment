// Clock
function updateClock() {
    const clock = document.getElementById('clock');
    const now = new Date();
    clock.textContent = now.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
}
setInterval(updateClock,1000);
updateClock();

// System tray toggle
function toggleTray() {
    const tray = document.getElementById('tray-panel');
    tray.style.display = tray.style.display === 'flex' ? 'none' : 'flex';
}

// Dock and window management
const dock = document.getElementById('dock');
const windowsContainer = document.getElementById('windows-container');

// Example: create dock icons dynamically from backend data
function addDockIcon(name, emoji) {
    const icon = document.createElement('div');
    icon.className = 'dock-icon';
    icon.innerText = emoji;
    icon.onclick = () => openWindow(name);
    dock.appendChild(icon);
}

// Example: open a window
function openWindow(name) {
    let win = document.getElementById(name);
    if (!win) {
        win = document.createElement('div');
        win.className = 'window';
        win.id = name;
        win.innerHTML = `<div class="window-header">${name}<button class="close-btn" onclick="closeWindow('${name}')">✕</button></div>
                         <div class="window-content">This is the ${name} app.</div>`;
        windowsContainer.appendChild(win);
        makeDraggable(win);
    }
    win.style.display = 'block';
    document.getElementById('current-window').textContent = name;
}

function closeWindow(name) {
    const win = document.getElementById(name);
    if (win) win.style.display = 'none';
    document.getElementById('current-window').textContent = 'Desktop';
}

// Draggable windows
function makeDraggable(elmnt) {
    let pos1=0,pos2=0,pos3=0,pos4=0;
    const header = elmnt.querySelector(".window-header");
    if(header) header.onmousedown = dragMouseDown;
    else elmnt.onmousedown = dragMouseDown;

    function dragMouseDown(e){
        e.preventDefault();
        pos3 = e.clientX; pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
    }
    function elementDrag(e){
        e.preventDefault();
        pos1 = pos3 - e.clientX; pos2 = pos4 - e.clientY;
        pos3 = e.clientX; pos4 = e.clientY;
        elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
        elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
    }
    function closeDragElement(){
        document.onmouseup = null;
        document.onmousemove = null;
    }
}
