// Recommend alternative operating systems based on the visitor's current platform.
const osRecommendation = document.getElementById('os-recommendation');
if (osRecommendation) {
  const platform = String(navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || '').toLowerCase();
  const osLink = (name, url) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${name}</a>`;
  let recommendation;

  if (platform.includes('win')) {
    recommendation = `If you are tired of Windows, then you should try: ${osLink('Fedora', 'https://fedoraproject.org')}, ${osLink('Debian', 'https://debian.org')} or ${osLink('macOS', 'https://apple.com')}.`;
  } else if (platform.includes('mac') || platform.includes('iphone') || platform.includes('ipad')) {
    recommendation = `If you are tired of macOS, then you should try: ${osLink('Fedora', 'https://fedoraproject.org')}, ${osLink('Debian', 'https://debian.org')} or ${osLink('Windows', 'https://microsoft.com')}.`;
  } else if (platform.includes('linux') && !platform.includes('android')) {
    recommendation = `If you are tired of Linux, then you should try: ${osLink('macOS', 'https://apple.com')} or ${osLink('Windows', 'https://microsoft.com')}.`;
  } else {
    recommendation = 'If you are tired of your operating system, you should try any stable project.';
  }

  osRecommendation.innerHTML = recommendation;
}

const disclaimer = document.getElementById('disclaimer');
if (disclaimer) {
  const acceptButton = document.getElementById('accept-button');
  const sessionKey = 'krabclaw-disclaimer-accepted';
  let remaining = 5;
  acceptButton.disabled = true;
  acceptButton.textContent = `Continue (${remaining})`;
  const countdown = window.setInterval(() => {
    remaining -= 1;
    if (remaining > 0) {
      acceptButton.textContent = `Continue (${remaining})`;
    } else {
      window.clearInterval(countdown);
      acceptButton.disabled = false;
      acceptButton.textContent = 'Continue';
    }
  }, 1000);

  acceptButton.addEventListener('click', () => {
    if (acceptButton.disabled) return;
    disclaimer.classList.add('hidden');
    sessionStorage.setItem(sessionKey, 'yes');
  });
  document.getElementById('leave-button').addEventListener('click', () => {
    document.getElementById('disclaimer-title').textContent = 'No worries!';
    document.getElementById('disclaimer-message').textContent = 'You can close this tab. The project will be here if you decide to explore it later.';
    document.querySelector('.modal-actions').classList.add('hidden');
  });
  if (sessionStorage.getItem(sessionKey) === 'yes') {
    disclaimer.classList.add('hidden');
    window.clearInterval(countdown);
  }
}

// A concise reminder appears only when leaving the site for the project repositories or Telegram.
document.querySelectorAll('a[href]').forEach(link => {
  const url = new URL(link.href, location.href);
  const isProjectGitHub = url.hostname === 'github.com' && url.pathname.startsWith('/krabclaw/');
  const isProjectTelegram = url.hostname === 't.me' && url.pathname.replace(/\/$/, '') === '/krabclawproject';
  if (isProjectGitHub || isProjectTelegram) {
    link.addEventListener('click', event => {
      const message = 'Krabclaw is experimental. Installation is possible, but it is not recommended, and stable operation is not guaranteed. Continue?';
      if (!window.confirm(message)) event.preventDefault();
    });
  }
});

const navLinks = [...document.querySelectorAll('nav a')];
navLinks.forEach(link => {
  if (link.href.split('#')[0] === location.href.split('#')[0] && link.getAttribute('href') !== '#') link.classList.add('active');
});
