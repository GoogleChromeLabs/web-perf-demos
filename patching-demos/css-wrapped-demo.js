const http = require('http');

const PORT = 3000;
const INITIAL_DELAY_MS = 3000;
const STEP_MS = 2000;
const MIN_DELAY_MS = 100;
const MAX_DELAY_MS = 60000;

const CSS = `@import url('https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,400..900&display=swap');

:root {
  color-scheme: light dark;
  --ink: #121212;
  --border: light-dark(#121212, #6f7782);
  --shadow: light-dark(#121212, #000000);
  --page: light-dark(#ffffff, #15171b);
  --dot: light-dark(#1212121a, #ffffff18);
  --card: light-dark(#ffffff, #1f2329);
  --skeleton: light-dark(#e8eaed, #2e343e);
  --text: light-dark(#121212, #f1f3f4);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 2rem 1.25rem;
  font-family: 'Google Sans Flex', system-ui, sans-serif;
  color: var(--text);
  background-color: var(--page);
  background-image: radial-gradient(var(--dot) 1.25px, transparent 1.25px);
  background-size: 16px 16px;
}

h1 {
  width: fit-content;
  margin: 0 auto 1.75rem;
  padding: 0.45rem 1.25rem;
  font-size: clamp(1.5rem, 4vw, 2.25rem);
  font-weight: 900;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  color: var(--ink);
  background: linear-gradient(90deg, #fbbc04 0%, #fdd716 100%);
  border: 3px solid var(--ink);
  border-radius: 999px;
  box-shadow: 4px 4px 0 0 var(--shadow);
}

.gallery {
  max-width: 720px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

.photo-card {
  background: var(--card);
  padding: 0.85rem;
  border: 3px solid var(--border);
  border-radius: 18px;
  box-shadow: 5px 5px 0 0 var(--shadow);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.photo-card:hover {
  transform: translate(-2px, -2px);
  box-shadow: 7px 7px 0 0 var(--shadow);
}

.photo-card img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: contain;
  padding: 1rem;
  border: 2.5px solid var(--ink);
  border-radius: 12px;
  animation: popIn 0.35s cubic-bezier(0.22, 1.25, 0.36, 1) both;
}

.photo-card:nth-child(1) img {
  background:
    radial-gradient(#12121220 1.4px, transparent 1.4px) 0 0 / 12px 12px,
    linear-gradient(135deg, #1a73e8 40%, #76bbff 100%);
}

.photo-card:nth-child(2) img {
  background:
    radial-gradient(#12121220 1.4px, transparent 1.4px) 0 0 / 12px 12px,
    linear-gradient(135deg, #34a853 40%, #60d673 100%);
}

.photo-card:nth-child(3) img {
  background:
    radial-gradient(#12121220 1.4px, transparent 1.4px) 0 0 / 12px 12px,
    linear-gradient(135deg, #fbbc04 40%, #fdd716 100%);
}

.photo-card:nth-child(4) img {
  background:
    radial-gradient(#12121220 1.4px, transparent 1.4px) 0 0 / 12px 12px,
    linear-gradient(135deg, #c5221f 40%, #ff7b72 100%);
}

.photo-card p {
  margin: 0.75rem 0 0.1rem;
  font-size: 1.05rem;
  font-weight: 800;
  animation: popIn 0.35s cubic-bezier(0.22, 1.25, 0.36, 1) both;
}

.skeleton-img {
  width: 100%;
  aspect-ratio: 4 / 3;
  background: var(--skeleton);
  border: 2.5px dashed var(--border);
  border-radius: 12px;
  animation: pulse 1.4s ease-in-out infinite;
}

.skeleton-text {
  height: 1.1rem;
  width: 55%;
  margin: 0.9rem 0 0.15rem;
  background: var(--skeleton);
  border-radius: 6px;
  animation: pulse 1.4s ease-in-out infinite;
}

@keyframes popIn {
  from {
    opacity: 0;
    transform: translateY(6px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes pulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .photo-card img,
  .photo-card p,
  .skeleton-img,
  .skeleton-text {
    animation: none;
  }
}

@media (max-width: 560px) {
  .gallery {
    grid-template-columns: 1fr;
  }
}
`;

function handyOpenSvg(face) {
  const eyesAndMouth =
    face === 'joy'
      ? `<path d="M276 520C287 485 335 485 346 520" stroke="#121212" stroke-width="24" stroke-linecap="round" fill="none"/>
         <path d="M388 520C399 485 447 485 458 520" stroke="#121212" stroke-width="24" stroke-linecap="round" fill="none"/>
         <circle cx="367" cy="592" r="24" fill="#121212"/>`
      : `<path d="M348.711 605.828C355.181 609.029 372.062 613.513 387.771 605.828" stroke="#121212" stroke-width="20" stroke-linecap="round"/>
         <rect x="298.389" y="450.924" width="38.5" height="119.945" rx="19.25" fill="#121212"/>
         <rect x="400.046" y="450.924" width="38.5" height="119.945" rx="19.25" fill="#121212"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 692 945" fill="none">
  <path d="M260.534 667.232L248.151 862.143C248.006 864.416 246.12 866.189 243.83 866.206C116.507 867.125 111.396 911.189 112.815 924.668C113.041 926.876 114.911 928.537 117.136 928.537H344.776C347.098 928.537 349.017 926.699 349.114 924.377L359.513 670.214C359.61 667.796 357.723 665.764 355.305 665.7C338.875 665.249 281.074 663.636 264.984 663.169C262.646 663.104 260.695 664.894 260.534 667.232Z" fill="white" stroke="#121212" stroke-width="14" stroke-linecap="round"/>
  <mask id="ml" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="107" y="658" width="258" height="276">
    <path d="M260.534 667.232L248.151 862.143C248.006 864.416 246.12 866.189 243.83 866.206C116.507 867.125 111.396 911.189 112.815 924.668C113.041 926.876 114.911 928.537 117.136 928.537H344.776C347.098 928.537 349.017 926.699 349.114 924.377L359.513 670.214C359.61 667.796 357.723 665.764 355.305 665.7C338.875 665.249 281.074 663.636 264.984 663.169C262.646 663.104 260.695 664.894 260.534 667.232Z" fill="white"/>
  </mask>
  <g mask="url(#ml)"><ellipse cx="370.446" cy="570.167" rx="210.915" ry="178.965" fill="#121212"/></g>
  <path d="M480.829 667.232L493.212 862.143C493.357 864.416 495.243 866.189 497.533 866.206C624.856 867.125 629.967 911.189 628.548 924.668C628.323 926.876 626.452 928.537 624.227 928.537H396.587C394.265 928.537 392.346 926.699 392.25 924.377L381.85 670.214C381.754 667.796 383.64 665.764 386.058 665.7C402.488 665.249 460.289 663.636 476.38 663.169C478.717 663.104 480.668 664.894 480.829 667.232Z" fill="white" stroke="#121212" stroke-width="14" stroke-linecap="round"/>
  <mask id="mr" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="376" y="658" width="258" height="276">
    <path d="M480.829 667.232L493.212 862.143C493.357 864.416 495.243 866.189 497.533 866.206C624.856 867.125 629.967 911.189 628.548 924.668C628.323 926.876 626.452 928.537 624.227 928.537H396.587C394.265 928.537 392.346 926.699 392.25 924.377L381.85 670.214C381.754 667.796 383.64 665.764 386.058 665.7C402.488 665.249 460.289 663.636 476.38 663.169C478.717 663.104 480.668 664.894 480.829 667.232Z" fill="white"/>
  </mask>
  <g mask="url(#mr)"><ellipse cx="370.446" cy="570.167" rx="210.915" ry="178.965" fill="#121212"/></g>
  <path d="M607.144 151.775L656.983 167.191L656.95 167.175C673.324 172.236 682.469 189.544 677.388 205.857L663.296 251.078L600.098 480.4C555.673 655.756 524.407 713.224 370.959 713.224C340.759 713.224 310.326 709.191 282.142 697.99C215.912 671.671 172.57 609.606 135.34 552.487C111.054 515.232 86.784 477.977 62.4975 440.722L16.3063 369.846C6.9782 354.109 11.0594 333.066 25.4348 322.855L92.5806 275.116C106.956 264.904 126.179 269.372 135.507 285.109L326.726 566.136H462.932L607.144 151.775Z" fill="#121212" stroke="#121212" stroke-width="12" stroke-linecap="round"/>
  <path d="M644.419 160.947L596.179 145.969C580.54 141.116 563.917 149.854 559.064 165.494L509.711 324.499C509.502 325.144 508.534 324.902 508.663 324.241L550.777 105.242C553.905 88.9577 543.247 73.2055 526.947 70.0777L468.162 58.7754C451.959 55.6637 436.303 66.2726 433.192 82.4762L401.881 305.877C401.784 306.554 400.784 306.473 400.8 305.78L410.797 48.8759C410.797 32.3821 397.415 19 380.921 19H320.508C304.224 19 291.019 32.2047 291.019 48.489L301.644 307.247C301.676 307.94 300.645 308.021 300.564 307.328L275.396 98.0188C272.897 81.9281 257.822 70.8999 241.715 73.399L176.771 83.492C160.681 85.9911 149.653 101.066 152.152 117.173L189.557 357.857C189.654 358.438 188.88 358.728 188.573 358.228L139.672 282.917C130.644 269.003 112.038 265.053 98.1234 274.082L33.1317 316.292C19.2175 325.321 15.2672 343.927 24.2961 357.841L69.0054 426.702C92.5127 462.898 116.004 499.095 139.511 535.291C175.546 590.786 217.498 651.086 281.603 676.657C308.883 687.54 338.34 691.458 367.571 691.458C516.096 691.458 546.359 635.624 589.359 465.252L650.53 242.449L664.17 198.513C669.087 182.665 660.236 165.848 644.387 160.931L644.419 160.947Z" fill="white" stroke="#121212" stroke-width="12" stroke-linecap="round"/>
  ${eyesAndMouth}
</svg>`;
}

function handyClickSvg(face) {
  const eyesAndMouth =
    face === 'wink'
      ? `<path d="M345.798 640.328C352.694 643.74 370.687 648.519 387.431 640.328" stroke="#121212" stroke-width="20.6" stroke-linecap="round"/>
         <rect x="292.159" y="475.223" width="41" height="127.8" rx="20.5" fill="#121212"/>
         <rect x="385" y="544" width="96" height="36" rx="18" fill="#121212"/>`
      : `<path d="M345.798 640.328C352.694 643.74 370.687 648.519 387.431 640.328" stroke="#121212" stroke-width="20.6" stroke-linecap="round"/>
         <rect x="292.159" y="475.223" width="41" height="127.8" rx="20.5" fill="#121212"/>
         <rect x="400.514" y="475.223" width="41" height="127.8" rx="20.5" fill="#121212"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 661 976" fill="none">
  <g transform="translate(0, -36)">
    <path d="M249.341 713.242L236.143 920.99C235.988 923.413 233.978 925.303 231.537 925.32C95.8287 926.3 90.3811 973.266 91.8934 987.632C92.134 989.987 94.1274 991.757 96.4989 991.757H339.132C341.606 991.757 343.651 989.798 343.754 987.323L354.839 716.421C354.942 713.844 352.931 711.678 350.353 711.609C332.842 711.128 271.234 709.41 254.084 708.911C251.592 708.843 249.513 710.75 249.341 713.242Z" fill="white" stroke="#121212" stroke-width="14" stroke-linecap="round"/>
    <mask id="ml" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="86" y="703" width="274" height="294">
      <path d="M249.341 713.242L236.143 920.99C235.988 923.413 233.978 925.303 231.537 925.32C95.8287 926.3 90.3811 973.266 91.8934 987.632C92.134 989.987 94.1274 991.757 96.4989 991.757H339.132C341.606 991.757 343.651 989.798 343.754 987.323L354.839 716.421C354.942 713.844 352.931 711.678 350.353 711.609C332.842 711.128 271.234 709.41 254.084 708.911C251.592 708.843 249.513 710.75 249.341 713.242Z" fill="white"/>
    </mask>
    <g mask="url(#ml)"><ellipse cx="366.492" cy="627.8" rx="224.805" ry="190.752" fill="#121212"/></g>
    <path d="M484.146 713.242L497.344 920.99C497.499 923.413 499.509 925.303 501.949 925.32C637.658 926.3 643.106 973.266 641.593 987.632C641.353 989.987 639.359 991.757 636.988 991.757H394.355C391.881 991.757 389.836 989.798 389.732 987.323L378.648 716.421C378.545 713.844 380.556 711.678 383.133 711.609C400.645 711.128 462.252 709.41 479.403 708.911C481.895 708.843 483.974 710.75 484.146 713.242Z" fill="white" stroke="#121212" stroke-width="14" stroke-linecap="round"/>
    <mask id="mr" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="373" y="703" width="274" height="294">
      <path d="M484.144 713.242L497.342 920.99C497.497 923.413 499.507 925.303 501.947 925.32C637.656 926.3 643.104 973.266 641.591 987.632C641.351 989.987 639.357 991.757 636.986 991.757H394.353C391.879 991.757 389.834 989.798 389.73 987.323L378.646 716.421C378.543 713.844 380.554 711.678 383.132 711.609C400.643 711.128 462.251 709.41 479.401 708.911C481.893 708.843 483.972 710.75 484.144 713.242Z" fill="white"/>
    </mask>
    <g mask="url(#mr)"><ellipse cx="366.491" cy="627.8" rx="224.805" ry="190.752" fill="#121212"/></g>
  </g>
  <path d="M37.2663 266.01L116.42 228.935L246.295 504.337H565.933V258.379L588.163 258.519C598.433 258.519 606.764 269.172 606.764 279.922V552.386C606.764 592.385 595.935 629.752 577.16 661.416C542.264 720.318 448.037 759.531 376.953 759.531H376.184C369.879 759.531 363.574 759.221 357.287 758.654C293.957 752.877 233.317 723.865 190.928 673.737C163.699 641.562 146.548 601.983 129.938 563.117C115.564 529.48 100.98 495.879 86.5889 462.223C64.8444 411.364 43.0998 360.524 21.3553 309.665C14.2293 293.011 21.3553 273.468 37.2663 266.01Z" fill="#121212" stroke="#121212" stroke-width="10" stroke-linecap="round"/>
  <path d="M579.01 260.129H545.603C535.498 260.129 527.301 268.326 527.301 278.43V234.42C527.301 220.139 515.735 208.574 501.455 208.574H467.377C453.097 208.574 441.531 220.139 441.531 234.42V197.644C441.531 184.378 430.791 173.637 417.524 173.637H366.932C353.682 173.637 342.925 184.378 342.925 197.644V47.2943C342.925 32.2748 330.758 20.1079 315.738 20.1079H235.038C220.019 20.1079 207.852 32.2748 207.852 47.2943V352.411C207.852 354.697 204.741 355.367 203.796 353.27L155.868 246.174C152.671 239.008 147.103 233.664 140.504 230.622C132.651 227.031 123.354 226.687 114.847 230.502L36.9657 265.353C21.3104 272.364 14.2989 290.735 21.3104 306.39C42.7055 354.198 64.1006 401.989 85.4957 449.798C99.656 481.435 114.005 513.021 128.148 544.641C144.491 581.176 161.367 618.381 188.158 648.626C229.866 695.747 289.531 723.019 351.843 728.45C358.03 728.982 364.234 729.275 370.438 729.275H371.194C441.136 729.275 533.848 692.413 568.183 637.044C586.657 607.279 597.312 572.154 597.312 534.553V278.43C597.312 268.326 589.115 260.129 579.01 260.129Z" fill="white" stroke="#121212" stroke-width="12" stroke-linecap="round"/>
  <path d="M342.942 196.253V294.499M441.55 231.826V310.584M527.283 277.642V350.058" stroke="#121212" stroke-width="12" stroke-linecap="round"/>
  ${eyesAndMouth}
</svg>`;
}

const ASSETS = {
  '/style.css': { type: 'text/css; charset=utf-8', body: CSS },
  '/handy-click.svg': { type: 'image/svg+xml', body: handyClickSvg('smile') },
  '/handy-wave.svg': { type: 'image/svg+xml', body: handyOpenSvg('smile') },
  '/handy-wink.svg': { type: 'image/svg+xml', body: handyClickSvg('wink') },
  '/handy-joy.svg': { type: 'image/svg+xml', body: handyOpenSvg('joy') },
};

// Streamed out of order: photo3 -> photo1 -> photo4 -> photo2
const PATCHES = [
  `
  <template for="photo3">
    <img src="/handy-wink.svg" alt="Handy winking">
    <p>Hover</p>
  </template>
  `,
  `
  <template for="photo1">
    <img src="/handy-click.svg" alt="Handy clicking">
    <p>Click</p>
  </template>
  `,
  `
  <template for="photo4">
    <img src="/handy-joy.svg" alt="Handy celebrating">
    <p>Celebrate</p>
  </template>
  `,
  `
  <template for="photo2">
    <img src="/handy-wave.svg" alt="Handy waving">
    <p>Wave</p>
  </template>
  `,
];

const server = http.createServer((req, res) => {
  let url;
  try {
    // Only the path and query are used, so resolve against a fixed base rather
    // than the client-supplied Host header.
    url = new URL(req.url, 'http://localhost');
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  if (ASSETS[url.pathname]) {
    const asset = ASSETS[url.pathname];
    res.writeHead(200, { 'Content-Type': asset.type });
    res.end(asset.body);
    return;
  }

  if (url.pathname === '/' || url.pathname === '/index.html') {
    const stepParam = Number(url.searchParams.get('delay'));
    const hasCustomDelay = Number.isFinite(stepParam) && stepParam >= MIN_DELAY_MS;
    const customMs = Math.min(stepParam, MAX_DELAY_MS);
    const stepMs = hasCustomDelay ? customMs : STEP_MS;
    const initialMs = hasCustomDelay ? customMs : INITIAL_DELAY_MS;
    const timers = [];

    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Transfer-Encoding': 'chunked',
      'Cache-Control': 'no-store',
    });

    res.on('close', () => timers.forEach(clearTimeout));

    // 1. Stream the initial shell and skeleton placeholders immediately.
    res.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Handy's Album</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main>
    <h1>Handy's Album</h1>

    <div class="gallery">
      <div class="photo-card">
        <?start name="photo1">
        <div class="skeleton-img"></div>
        <div class="skeleton-text"></div>
        <?end>
      </div>
      <div class="photo-card">
        <?start name="photo2">
        <div class="skeleton-img"></div>
        <div class="skeleton-text"></div>
        <?end>
      </div>
      <div class="photo-card">
        <?start name="photo3">
        <div class="skeleton-img"></div>
        <div class="skeleton-text"></div>
        <?end>
      </div>
      <div class="photo-card">
        <?start name="photo4">
        <div class="skeleton-img"></div>
        <div class="skeleton-text"></div>
        <?end>
      </div>
    </div>
  </main>
`);

    // 2. Stream <template for="..."> patches out of order.
    PATCHES.forEach((markup, i) => {
      const delay = initialMs + i * stepMs;
      const isLast = i === PATCHES.length - 1;

      timers.push(
        setTimeout(() => {
          if (res.writableEnded || res.destroyed) return;
          res.write(markup);
          if (isLast) res.end('\n</body>\n</html>\n');
        }, delay)
      );
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not Found');
});

// Don't bind the port when required by the tests.
if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
  });
}

module.exports = server;
