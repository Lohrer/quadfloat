// fx, fy, fw, fh are fractions of the usable screen area (panels excluded)
function snap(fx, fy, fw, fh) {
  // Grab the active window, if any, and make sure it can be moved.
  const w = workspace.activeWindow;
  if (!w || !w.normalWindow || !w.moveable || !w.resizeable) return;

  // Ensure it's a plain floating window.
  if (w.fullScreen) w.fullScreen = false;
  w.setMaximize(false, false);
  try { if (w.tile) w.tile = null; } catch (e) {}

  // Get the screen area to use and move the window to it.
  const a = workspace.clientArea(KWin.MaximizeArea, w);
  const x  = Math.round(a.x + a.width  * fx);
  const y  = Math.round(a.y + a.height * fy);
  const x2 = Math.round(a.x + a.width  * (fx + fw));
  const y2 = Math.round(a.y + a.height * (fy + fh));
  w.frameGeometry = { x: x, y: y, width: x2 - x, height: y2 - y };
}

const slots = [
  //key,name,               fx,  fy,  fw,  fh
  ["7", "the Top Left",     0,   0,   0.5, 0.5],
  ["8", "the Top Half",     0,   0,   1,   0.5],
  ["9", "the Top Right",    0.5, 0,   0.5, 0.5],
  ["4", "the Left Half",    0,   0,   0.5, 1  ],
  ["5", "Maximized",        0,   0,   1,   1  ],
  ["6", "the Right Half",   0.5, 0,   0.5, 1  ],
  ["1", "the Bottom Left",  0,   0.5, 0.5, 0.5],
  ["2", "the Bottom Half",  0,   0.5, 1,   0.5],
  ["3", "the Bottom Right", 0.5, 0.5, 0.5, 0.5],
];

slots.forEach(function (s) {
  registerShortcut(
    "Snap Window to " + s[1], // Title
    "Snap Window to " + s[1], // Text
    "Ctrl+Alt+Num+"   + s[0], // Global shortcut
    function () { snap(s[2], s[3], s[4], s[5]); }
  );
});
