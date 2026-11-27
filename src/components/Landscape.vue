<template>
  <svg
    class="landscape"
    viewBox="0 0 1920 1080"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="av-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#6e97c4" />
        <stop offset="28%" stop-color="#d7e4ef" />
        <stop offset="52%" stop-color="#f3d7a4" />
        <stop offset="68%" stop-color="#f7e6c4" />
      </linearGradient>
      <radialGradient id="av-sun" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fff4d2" />
        <stop offset="45%" stop-color="#ffd78a" />
        <stop offset="100%" stop-color="#ffd78a" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="av-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#d5ebef" />
        <stop offset="40%" stop-color="#7eafc0" />
        <stop offset="100%" stop-color="#3f7584" />
      </linearGradient>
      <linearGradient id="av-stone" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#c5ccd2" />
        <stop offset="40%" stop-color="#8d979f" />
        <stop offset="100%" stop-color="#5d666e" />
      </linearGradient>
      <linearGradient id="av-stone-dark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#6d767e" />
        <stop offset="100%" stop-color="#3e464c" />
      </linearGradient>
    </defs>

    <rect width="1920" height="1080" fill="url(#av-sky)" />
    <circle cx="430" cy="250" r="210" fill="url(#av-sun)" />
    <circle cx="430" cy="250" r="54" fill="#fff1cc" />

    <g fill="#ffffff" opacity="0.38">
      <ellipse cx="260" cy="150" rx="90" ry="22" />
      <ellipse cx="330" cy="142" rx="60" ry="18" />
      <ellipse cx="760" cy="120" rx="120" ry="24" />
      <ellipse cx="860" cy="112" rx="70" ry="18" />
      <ellipse cx="1280" cy="150" rx="140" ry="26" />
      <ellipse cx="1400" cy="140" rx="80" ry="18" />
      <ellipse cx="1680" cy="190" rx="100" ry="20" />
    </g>

    <path
      fill="#b7c6d2"
      d="M0 520 C160 470 220 390 340 410 C470 432 520 340 660 360 C820 384 880 300 1040 340 C1200 380 1280 300 1460 350 C1620 392 1720 330 1920 390 L1920 580 C1700 540 1500 600 1280 560 C1080 524 900 600 700 560 C480 516 260 590 0 560 Z"
    />
    <path
      fill="#8ea4b6"
      d="M0 590 C180 540 300 500 460 530 C640 564 760 490 960 520 C1160 550 1300 480 1500 530 C1680 568 1800 510 1920 540 L1920 680 C1680 640 1460 700 1220 650 C980 600 760 690 520 640 C300 598 140 660 0 640 Z"
    />
    <path
      fill="#6d8d58"
      d="M0 690 C220 630 380 700 560 650 C760 590 920 680 1140 640 C1380 590 1600 680 1920 620 L1920 1080 L0 1080 Z"
    />

    <g transform="translate(250 300)">
      <ellipse cx="150" cy="250" rx="210" ry="46" fill="#5d8148" />
      <g fill="url(#av-stone)">
        <rect x="78" y="118" width="150" height="96" />
        <rect x="108" y="78" width="90" height="52" />
        <rect x="40" y="70" width="52" height="144" />
        <rect x="214" y="86" width="46" height="128" />
        <rect x="128" y="36" width="50" height="58" />
      </g>
      <g fill="url(#av-stone-dark)">
        <rect x="214" y="86" width="16" height="128" />
        <rect x="78" y="118" width="18" height="96" />
      </g>
      <g fill="#4e565c">
        <rect x="40" y="58" width="10" height="16" />
        <rect x="58" y="58" width="10" height="16" />
        <rect x="76" y="58" width="10" height="16" />
        <rect x="214" y="74" width="10" height="14" />
        <rect x="232" y="74" width="10" height="14" />
        <rect x="250" y="74" width="10" height="14" />
        <rect x="128" y="24" width="10" height="14" />
        <rect x="146" y="24" width="10" height="14" />
        <rect x="164" y="24" width="10" height="14" />
      </g>
      <path d="M153 24 V-6" stroke="#3e464c" stroke-width="3" />
      <path d="M153 -6 L178 4 L153 10 Z" fill="#2c5c98" />
      <rect x="132" y="168" width="42" height="46" rx="20" fill="#2c3438" />
      <g fill="#243036">
        <rect x="96" y="146" width="12" height="16" />
        <rect x="188" y="146" width="12" height="16" />
        <rect x="142" y="96" width="10" height="14" />
        <rect x="58" y="110" width="10" height="16" />
        <rect x="230" y="120" width="10" height="16" />
      </g>
    </g>

    <ellipse cx="1180" cy="700" rx="390" ry="62" fill="url(#av-water)" />
    <ellipse cx="1180" cy="688" rx="280" ry="16" fill="#e7f4f4" opacity="0.35" />
    <g transform="translate(1040 690) scale(1 0.28)" opacity="0.28">
      <g transform="translate(-790 -390)">
        <rect x="868" y="418" width="150" height="70" fill="#243036" />
        <rect x="830" y="370" width="52" height="120" fill="#243036" />
      </g>
    </g>
    <path d="M1460 712 l26 -8 l-26 -6 z" fill="#3a2a1c" />
    <path d="M1454 706 h28" stroke="#3a2a1c" stroke-width="3" />

    <g fill="#2f6a3c">
      <ellipse cx="1680" cy="520" rx="46" ry="70" />
      <ellipse cx="1740" cy="545" rx="38" ry="58" />
      <ellipse cx="1810" cy="530" rx="52" ry="78" />
      <ellipse cx="1870" cy="560" rx="36" ry="54" />
      <ellipse cx="90" cy="500" rx="40" ry="62" />
      <ellipse cx="150" cy="520" rx="34" ry="52" />
    </g>
    <g fill="#214e30">
      <rect x="1804" y="575" width="10" height="34" />
      <rect x="86" y="545" width="8" height="28" />
    </g>
    <g transform="translate(1588 430)" fill="url(#av-stone)">
      <rect x="0" y="28" width="36" height="70" />
      <rect x="6" y="8" width="24" height="28" />
      <rect x="4" y="0" width="8" height="12" />
      <rect x="20" y="0" width="8" height="12" />
    </g>

    <path
      fill="#4d7344"
      d="M0 860 C280 800 520 900 780 840 C1040 780 1280 900 1560 830 C1720 790 1840 840 1920 820 L1920 1080 L0 1080 Z"
    />
    <path
      fill="#2c4a30"
      d="M0 960 C320 900 640 990 980 930 C1280 880 1560 980 1920 920 L1920 1080 L0 1080 Z"
    />
    <path
      fill="#1b3324"
      d="M0 1020 C400 980 800 1040 1200 1000 C1500 970 1720 1010 1920 990 L1920 1080 L0 1080 Z"
    />

    <g fill="#1d2c24" opacity="0.55">
      <path d="M620 210 l8 5 -8 2 z" />
      <path d="M690 180 l10 6 -10 2 z" />
      <path d="M980 160 l8 4 -8 2 z" />
    </g>
  </svg>
</template>
