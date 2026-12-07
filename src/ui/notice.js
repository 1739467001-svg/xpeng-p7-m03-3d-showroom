// 体验公告：进站先弹一个版本提示框，几句话说清这次更新了什么，关掉即可上手体验。
//
// 单独成文件，方便开源后每次发版只改 NOTICE 里的内容。
// 走的是纯 DOM，不依赖 three 或任何渲染状态。

/**
 * 当前版本公告内容。
 * 更新时改这里就行：版本号、日期、标题、几句要点。
 */
export const NOTICE = {
  version: 'v1.1',
  date: '2026-12-07',
  title: '本次更新',
  lead: '这一版把整套界面重做成多设备自适应，手机、平板、电脑、大屏都能正常看车。',
  points: [
    '手机只显示车模，左右面板收在两侧，点边缘拉手展开',
    '每个视角重新取景，车身不再被面板或工具栏压住',
    '修复尾翼导致的地面阴影异常、开关滑块不滑动等问题',
  ],
  cta: '开始体验',
};

/**
 * 显示公告。
 * @param {HTMLElement} root 挂载容器
 * @param {object} opts { notice, onClose }
 * @returns {{ el: HTMLElement, close: () => void }}
 */
export function showNotice(root, opts = {}) {
  const n = { ...NOTICE, ...(opts.notice || {}) };
  const el = document.createElement('div');
  el.className = 'notice';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', n.title);
  el.innerHTML = `
    <div class="notice-backdrop"></div>
    <div class="notice-box">
      <div class="notice-head">
        <span class="notice-tag">${n.version}</span>
        <span class="notice-date">${n.date}</span>
      </div>
      <h3 class="notice-title">${n.title}</h3>
      <p class="notice-lead">${n.lead}</p>
      <ul class="notice-points">${n.points.map((p) => `<li>${p}</li>`).join('')}</ul>
      <button class="notice-cta" type="button">${n.cta}</button>
      <div class="notice-hint">按 Esc 也可以关闭</div>
    </div>
  `;
  root.appendChild(el);

  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    el.classList.add('closing');
    // 过渡结束后彻底移除，避免残留元素挡住画布的交互
    setTimeout(() => el.remove(), 320);
    document.removeEventListener('keydown', onKey);
    opts.onClose?.();
  };
  const onKey = (e) => {
    if (e.key === 'Escape') close();
  };

  el.querySelector('.notice-cta').onclick = close;
  el.querySelector('.notice-backdrop').onclick = close;
  document.addEventListener('keydown', onKey);
  // 让按钮直接拿到焦点，键盘用户可以直接回车关闭
  requestAnimationFrame(() => el.querySelector('.notice-cta')?.focus());

  return { el, close };
}
