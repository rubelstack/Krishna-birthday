let uidCounter = 0;
const uid = (prefix: string): string => `${prefix}-${++uidCounter}`;

export type ButterflyVariant = 'blue' | 'orange';
export type BotanicalKind = 'lily' | 'rose' | 'wildflower' | 'fern';

/**
 * Hand-crafted detailed butterfly SVG with separate left/right wing groups
 * so CSS can animate a gentle, organic flutter on the compositor thread.
 */
export function butterflySvg(
  variant: ButterflyVariant,
  extraClass = ''
): string {
  const gTop = uid('bf-top');
  const gBot = uid('bf-bot');
  const isBlue = variant === 'blue';

  const c1 = isBlue ? '#7FA4C4' : '#E7A76B';
  const c2 = isBlue ? '#486F94' : '#C96F3B';
  const c3 = isBlue ? '#26344C' : '#573624';
  const accent = isBlue ? '#DCE7F0' : '#F6DFC2';

  return `
    <svg class="botanical-butterfly ${extraClass}" viewBox="0 0 120 96" aria-hidden="true">
      <defs>
        <linearGradient id="${gTop}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="68%" stop-color="${c2}" />
          <stop offset="100%" stop-color="${c3}" />
        </linearGradient>
        <linearGradient id="${gBot}" x1="0%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stop-color="${c2}" />
          <stop offset="100%" stop-color="${c3}" />
        </linearGradient>
      </defs>
      <g class="butterfly-wing butterfly-wing--left">
        <path d="M58 46 C44 16, 12 10, 10 30 C8 46, 26 54, 56 50 Z" fill="url(#${gTop})" stroke="${c3}" stroke-width="1.2"/>
        <path d="M56 50 C34 52, 18 66, 26 80 C34 90, 50 76, 58 55 Z" fill="url(#${gBot})" stroke="${c3}" stroke-width="1.1"/>
        <path d="M54 46 C38 30, 22 26, 15 31 M53 48 C36 42, 24 44, 18 46 M54 53 C40 60, 32 68, 29 75" fill="none" stroke="${c3}" stroke-width="0.9" opacity="0.6"/>
        <circle cx="23" cy="27" r="2.2" fill="${accent}" opacity="0.9"/>
        <circle cx="17" cy="36" r="1.5" fill="${accent}" opacity="0.85"/>
        <circle cx="32" cy="73" r="1.8" fill="${accent}" opacity="0.85"/>
      </g>
      <g class="butterfly-wing butterfly-wing--right">
        <path d="M62 46 C76 16, 108 10, 110 30 C112 46, 94 54, 64 50 Z" fill="url(#${gTop})" stroke="${c3}" stroke-width="1.2"/>
        <path d="M64 50 C86 52, 102 66, 94 80 C86 90, 70 76, 62 55 Z" fill="url(#${gBot})" stroke="${c3}" stroke-width="1.1"/>
        <path d="M66 46 C82 30, 98 26, 105 31 M67 48 C84 42, 96 44, 102 46 M66 53 C80 60, 88 68, 91 75" fill="none" stroke="${c3}" stroke-width="0.9" opacity="0.6"/>
        <circle cx="97" cy="27" r="2.2" fill="${accent}" opacity="0.9"/>
        <circle cx="103" cy="36" r="1.5" fill="${accent}" opacity="0.85"/>
        <circle cx="88" cy="73" r="1.8" fill="${accent}" opacity="0.85"/>
      </g>
      <g class="butterfly-body">
        <ellipse cx="60" cy="51" rx="2.6" ry="14" fill="#35332E" />
        <circle cx="60" cy="35" r="2.7" fill="#35332E" />
        <path d="M59 33 C55 24, 49 20, 46 21 M61 33 C65 24, 71 20, 74 21" fill="none" stroke="#35332E" stroke-width="1.1" stroke-linecap="round"/>
      </g>
    </svg>
  `;
}

export function whiteLilySvg(extraClass = ''): string {
  const pGrad = uid('lily-petal');
  const lGrad = uid('lily-leaf');
  return `
    <svg class="botanical-illustration botanical-lily ${extraClass}" viewBox="0 0 180 180" aria-hidden="true">
      <defs>
        <linearGradient id="${pGrad}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FCF9F2" />
          <stop offset="65%" stop-color="#F1E8D7" />
          <stop offset="100%" stop-color="#D4C7A9" />
        </linearGradient>
        <linearGradient id="${lGrad}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#A3AA8A" />
          <stop offset="100%" stop-color="#777D59" />
        </linearGradient>
      </defs>
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <!-- Stem and lance leaves -->
        <path d="M90 105 C88 130, 82 152, 74 172" stroke="#777D59" stroke-width="3.2"/>
        <path d="M84 126 C56 118, 38 128, 28 148 C48 150, 68 142, 82 132 Z" fill="url(#${lGrad})" stroke="#5D6344" stroke-width="1"/>
        <path d="M82 142 C106 132, 130 138, 146 154 C124 158, 102 152, 80 146 Z" fill="url(#${lGrad})" stroke="#5D6344" stroke-width="1"/>
        <!-- Outer petals -->
        <path d="M90 88 C66 64, 62 32, 90 14 C118 32, 114 64, 90 88 Z" fill="url(#${pGrad})" stroke="#80664E" stroke-width="1.1"/>
        <path d="M90 88 C60 88, 28 72, 22 44 C48 38, 76 58, 90 88 Z" fill="url(#${pGrad})" stroke="#80664E" stroke-width="1.1"/>
        <path d="M90 88 C120 88, 152 72, 158 44 C132 38, 104 58, 90 88 Z" fill="url(#${pGrad})" stroke="#80664E" stroke-width="1.1"/>
        <path d="M90 88 C62 100, 38 118, 36 138 C60 134, 80 112, 90 88 Z" fill="url(#${pGrad})" stroke="#80664E" stroke-width="1.1"/>
        <path d="M90 88 C118 100, 142 118, 144 138 C120 134, 100 112, 90 88 Z" fill="url(#${pGrad})" stroke="#80664E" stroke-width="1.1"/>
        <!-- Petal midribs -->
        <path d="M90 84 L90 26 M88 84 L36 52 M92 84 L144 52 M88 90 L48 126 M92 90 L132 126" stroke="#C5B69A" stroke-width="0.9" opacity="0.8"/>
        <!-- Throat & stamens -->
        <circle cx="90" cy="86" r="7" fill="#C9CE9E" opacity="0.7"/>
        <path d="M90 86 C82 70, 76 58, 73 52 M90 86 C90 66, 90 54, 90 46 M90 86 C98 70, 104 58, 107 52" stroke="#8C9363" stroke-width="1.2"/>
        <ellipse cx="72" cy="51" rx="3.4" ry="1.8" transform="rotate(-35 72 51)" fill="#C68945"/>
        <ellipse cx="90" cy="45" rx="3.4" ry="1.8" fill="#C68945"/>
        <ellipse cx="108" cy="51" rx="3.4" ry="1.8" transform="rotate(35 108 51)" fill="#C68945"/>
      </g>
    </svg>
  `;
}

export function gardenRoseSvg(extraClass = ''): string {
  const rOuter = uid('rose-outer');
  const rInner = uid('rose-inner');
  return `
    <svg class="botanical-illustration botanical-rose ${extraClass}" viewBox="0 0 160 160" aria-hidden="true">
      <defs>
        <radialGradient id="${rOuter}" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#E6C9C1" />
          <stop offset="65%" stop-color="#C69B91" />
          <stop offset="100%" stop-color="#9E6E64" />
        </radialGradient>
        <radialGradient id="${rInner}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#D9B1A7" />
          <stop offset="100%" stop-color="#9A665C" />
        </radialGradient>
      </defs>
      <g stroke="#6E5247" stroke-width="1" stroke-linejoin="round">
        <!-- Leaves & stem -->
        <path d="M80 100 C78 124, 72 142, 64 154" fill="none" stroke="#777D59" stroke-width="2.8"/>
        <path d="M74 114 C48 106, 30 118, 24 134 C46 138, 64 128, 74 114 Z" fill="#A3AA8A" stroke="#5E6547"/>
        <path d="M78 122 C104 112, 124 120, 134 138 C110 142, 90 134, 78 122 Z" fill="#777D59" stroke="#535A3E"/>
        <!-- Outer petals -->
        <path d="M80 32 C54 32, 34 54, 40 78 C46 102, 114 102, 120 78 C126 54, 106 32, 80 32 Z" fill="url(#${rOuter})"/>
        <path d="M46 56 C32 68, 36 92, 58 100 C72 104, 82 96, 80 82" fill="#D5ADA3"/>
        <path d="M114 56 C128 68, 124 92, 102 100 C88 104, 78 96, 80 82" fill="#C69B91"/>
        <!-- Heart of rose -->
        <path d="M80 42 C60 44, 52 62, 60 78 C68 92, 92 92, 100 78 C108 62, 100 44, 80 42 Z" fill="url(#${rInner})"/>
        <path d="M68 58 C66 70, 74 78, 84 76 C94 74, 96 62, 88 55 C80 49, 71 53, 73 62 C75 68, 84 68, 85 62" fill="none" stroke="#6E4940" stroke-width="1.25" stroke-linecap="round"/>
      </g>
    </svg>
  `;
}

export function wildflowerSprigSvg(extraClass = ''): string {
  return `
    <svg class="botanical-illustration botanical-wildflower ${extraClass}" viewBox="0 0 150 180" aria-hidden="true">
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M76 170 C74 128, 72 86, 80 36" stroke="#777D59" stroke-width="2.2"/>
        <path d="M74 126 C56 110, 42 92, 36 74" stroke="#777D59" stroke-width="1.7"/>
        <path d="M74 102 C94 86, 108 72, 118 54" stroke="#777D59" stroke-width="1.7"/>
        <!-- Foliage -->
        <path d="M73 142 C54 136, 44 142, 42 152 C56 154, 68 148, 73 142 Z" fill="#A3AA8A" stroke="#5E6547" stroke-width="0.9"/>
        <path d="M76 130 C96 122, 108 128, 112 138 C96 140, 84 136, 76 130 Z" fill="#A3AA8A" stroke="#5E6547" stroke-width="0.9"/>
        <!-- Chamomile top blossom -->
        <g transform="translate(80 34)">
          <ellipse cx="0" cy="-12" rx="4" ry="9" fill="#FAF6EE" stroke="#80664E" stroke-width="0.8"/>
          <ellipse cx="11" cy="-5" rx="4" ry="9" transform="rotate(65 11 -5)" fill="#FAF6EE" stroke="#80664E" stroke-width="0.8"/>
          <ellipse cx="8" cy="9" rx="4" ry="9" transform="rotate(135 8 9)" fill="#FAF6EE" stroke="#80664E" stroke-width="0.8"/>
          <ellipse cx="-8" cy="9" rx="4" ry="9" transform="rotate(-135 -8 9)" fill="#FAF6EE" stroke="#80664E" stroke-width="0.8"/>
          <ellipse cx="-11" cy="-5" rx="4" ry="9" transform="rotate(-65 -11 -5)" fill="#FAF6EE" stroke="#80664E" stroke-width="0.8"/>
          <circle cx="0" cy="0" r="5.2" fill="#D5A655" stroke="#80664E" stroke-width="0.8"/>
        </g>
        <!-- Dusty-blue forget-me-not cluster left -->
        <g transform="translate(36 72)">
          <circle cx="0" cy="-7" r="4.5" fill="#89A7C2" stroke="#4D667D" stroke-width="0.7"/>
          <circle cx="6.5" cy="-2" r="4.5" fill="#89A7C2" stroke="#4D667D" stroke-width="0.7"/>
          <circle cx="4" cy="5.5" r="4.5" fill="#89A7C2" stroke="#4D667D" stroke-width="0.7"/>
          <circle cx="-4" cy="5.5" r="4.5" fill="#89A7C2" stroke="#4D667D" stroke-width="0.7"/>
          <circle cx="-6.5" cy="-2" r="4.5" fill="#89A7C2" stroke="#4D667D" stroke-width="0.7"/>
          <circle cx="0" cy="0" r="2.6" fill="#E8C77B"/>
        </g>
        <!-- Rosebud right -->
        <g transform="translate(118 52) rotate(22)">
          <path d="M0 10 C-8 4, -7 -9, 0 -13 C7 -9, 8 4, 0 10 Z" fill="#C69B91" stroke="#6E5247" stroke-width="0.9"/>
          <path d="M-4 8 C-2 12, 2 12, 4 8" fill="#777D59" stroke="#5E6547" stroke-width="0.8"/>
        </g>
      </g>
    </svg>
  `;
}

export function pressedFernSvg(extraClass = ''): string {
  return `
    <svg class="botanical-illustration botanical-fern ${extraClass}" viewBox="0 0 120 180" aria-hidden="true">
      <g fill="none" stroke-linecap="round">
        <path d="M60 172 C58 124, 62 74, 66 16" stroke="#777D59" stroke-width="1.8"/>
        ${[
          [60, 146, -24, 9],
          [60, 144, 24, 9],
          [60, 126, -27, 8],
          [60, 124, 26, 8],
          [61, 106, -25, 7.5],
          [61, 104, 25, 7.5],
          [62, 86, -22, 6.5],
          [62, 84, 22, 6.5],
          [63, 66, -18, 5.5],
          [63, 65, 18, 5.5],
          [64, 48, -13, 4.5],
          [64, 47, 13, 4.5],
          [65, 32, -8, 3.5],
          [65, 31, 8, 3.5],
        ]
          .map(
            ([x, y, dx, h]) =>
              `<path d="M${x} ${y} Q${x + dx * 0.55} ${y - h} ${x + dx} ${y - 2} Q${x + dx * 0.45} ${y + 3} ${x} ${y} Z" fill="#A3AA8A" stroke="#5E6547" stroke-width="0.85" opacity="0.92"/>`
          )
          .join('')}
      </g>
    </svg>
  `;
}

export function renderBotanicalKind(kind: BotanicalKind, extraClass = ''): string {
  switch (kind) {
    case 'lily':
      return whiteLilySvg(extraClass);
    case 'rose':
      return gardenRoseSvg(extraClass);
    case 'wildflower':
      return wildflowerSprigSvg(extraClass);
    case 'fern':
      return pressedFernSvg(extraClass);
  }
}

export function waxSealSvg(initial = 'K'): string {
  const gSeal = uid('wax-seal');
  return `
    <svg class="wax-seal-svg" viewBox="0 0 110 110" aria-hidden="true">
      <defs>
        <radialGradient id="${gSeal}" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#BA6B62" />
          <stop offset="55%" stop-color="#964941" />
          <stop offset="100%" stop-color="#6B2F29" />
        </radialGradient>
      </defs>
      <!-- Organic melted wax silhouette -->
      <path
        d="M54 8 C66 6, 78 13, 87 21 C96 29, 102 42, 100 56 C98 70, 93 84, 82 92 C70 100, 56 102, 42 98 C28 94, 14 86, 11 71 C8 56, 10 40, 19 27 C28 15, 41 10, 54 8 Z"
        fill="url(#${gSeal})"
        stroke="#59241F"
        stroke-width="1.2"
      />
      <circle cx="55" cy="54" r="32" fill="none" stroke="#D59A92" stroke-width="1.3" opacity="0.55"/>
      <circle cx="55" cy="54" r="28" fill="none" stroke="#531F1B" stroke-width="1" opacity="0.65"/>
      <text
        x="55"
        y="64"
        text-anchor="middle"
        font-family="'Cormorant Garamond', Georgia, serif"
        font-size="34"
        font-style="italic"
        font-weight="600"
        fill="#F2D7CF"
        opacity="0.92"
      >${initial}</text>
    </svg>
  `;
}

export function postageStampSvg(place: string, dateText: string): string {
  return `
    <svg class="postage-stamp-svg" viewBox="0 0 112 132" aria-hidden="true">
      <rect x="4" y="4" width="104" height="124" rx="2" fill="#F7F2E8" stroke="#80664E" stroke-width="1.1" stroke-dasharray="3 3"/>
      <rect x="11" y="11" width="90" height="110" fill="#EDE2CE" stroke="#80664E" stroke-width="0.9"/>
      <text x="56" y="25" text-anchor="middle" font-family="'Cormorant Garamond', serif" font-size="8.5" letter-spacing="1.6" fill="#64503E">${place}</text>
      <!-- Botanical lily silhouette inside stamp -->
      <g transform="translate(22, 28) scale(0.38)" opacity="0.88">
        <path d="M90 154 L90 92" stroke="#777D59" stroke-width="5"/>
        <path d="M90 88 C66 64, 62 32, 90 14 C118 32, 114 64, 90 88 Z" fill="#FAF6EE" stroke="#80664E" stroke-width="2.5"/>
        <path d="M90 88 C60 88, 28 72, 22 44 C48 38, 76 58, 90 88 Z" fill="#FAF6EE" stroke="#80664E" stroke-width="2.5"/>
        <path d="M90 88 C120 88, 152 72, 158 44 C132 38, 104 58, 90 88 Z" fill="#FAF6EE" stroke="#80664E" stroke-width="2.5"/>
      </g>
      <text x="56" y="112" text-anchor="middle" font-family="'Cormorant Garamond', serif" font-size="9" letter-spacing="1.2" fill="#64503E">${dateText}</text>
      <!-- Circular ink postmark -->
      <g opacity="0.45" stroke="#26344C" fill="none">
        <circle cx="84" cy="96" r="21" stroke-width="1"/>
        <path d="M52 88 Q68 82 84 88 M50 96 Q68 90 86 96 M52 104 Q68 98 84 104" stroke-width="0.9"/>
      </g>
    </svg>
  `;
}

/**
 * Antique arched wooden window surrounded by climbing vines, white lilies,
 * dusty-rose garden roses, and delicate butterflies.
 */
export function antiqueWindowSvg(): string {
  const wWood = uid('win-wood');
  const wGlass = uid('win-glass');
  return `
    <svg class="entrance-window-svg" viewBox="0 0 640 720" aria-hidden="true">
      <defs>
        <linearGradient id="${wWood}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#8C7158" />
          <stop offset="52%" stop-color="#6F5640" />
          <stop offset="100%" stop-color="#533F2D" />
        </linearGradient>
        <radialGradient id="${wGlass}" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stop-color="#FCF9F2" stop-opacity="0.96" />
          <stop offset="68%" stop-color="#F2E7D5" stop-opacity="0.92" />
          <stop offset="100%" stop-color="#E2D3BB" stop-opacity="0.88" />
        </radialGradient>
      </defs>

      <!-- Soft architectural shadow -->
      <path d="M108 640 L108 240 C108 112, 200 48, 320 48 C440 48, 532 112, 532 240 L532 640 Z" fill="#35332E" opacity="0.12" transform="translate(8, 12)"/>

      <!-- Outer arched window casing -->
      <path d="M96 640 L96 238 C96 106, 194 40, 320 40 C446 40, 544 106, 544 238 L544 640 Z" fill="url(#${wWood})" stroke="#4A3828" stroke-width="2.5"/>
      <!-- Inner carved moulding -->
      <path d="M122 624 L122 242 C122 128, 208 66, 320 66 C432 66, 518 128, 518 242 L518 624 Z" fill="url(#${wGlass})" stroke="#584330" stroke-width="2"/>

      <!-- Subtle woodgrain lines on frame -->
      <path d="M108 260 L108 620 M532 260 L532 620 M160 95 C200 72, 250 56, 320 55" fill="none" stroke="#4D3928" stroke-width="1" opacity="0.35"/>

      <!-- Window muntins (panes) -->
      <rect x="314" y="66" width="12" height="558" fill="url(#${wWood})" stroke="#4A3828" stroke-width="1"/>
      <rect x="122" y="238" width="396" height="11" fill="url(#${wWood})" stroke="#4A3828" stroke-width="1"/>
      <rect x="122" y="424" width="396" height="11" fill="url(#${wWood})" stroke="#4A3828" stroke-width="1"/>
      <!-- Arch radial bars -->
      <path d="M320 242 L180 112 M320 242 L460 112" stroke="#6B533E" stroke-width="8" stroke-linecap="round"/>

      <!-- Wrought iron latch -->
      <circle cx="320" cy="429" r="5.5" fill="#35332E" />
      <rect x="317.5" y="429" width="5" height="20" rx="2" fill="#35332E" />

      <!-- Wooden window sill -->
      <path d="M68 634 L572 634 L560 662 L80 662 Z" fill="url(#${wWood})" stroke="#4A3828" stroke-width="2"/>
      <rect x="64" y="628" width="512" height="10" rx="2" fill="#8C7158" stroke="#4A3828" stroke-width="1.5"/>

      <!-- Climbing botanical vines left & top -->
      <g fill="none" stroke-linecap="round">
        <path d="M98 560 C68 460, 74 340, 100 220 C124 128, 196 58, 286 42" stroke="#777D59" stroke-width="3.2"/>
        <path d="M542 540 C568 440, 560 320, 534 210 C512 126, 444 64, 366 44" stroke="#777D59" stroke-width="3"/>
      </g>

      <!-- Leaf sprays around frame -->
      <g fill="#A3AA8A" stroke="#5D6344" stroke-width="1">
        <path d="M90 360 C56 346, 44 360, 50 378 C70 376, 84 368, 90 360 Z"/>
        <path d="M94 282 C58 264, 48 278, 56 296 C74 294, 88 288, 94 282 Z"/>
        <path d="M120 176 C84 152, 74 166, 82 186 C102 186, 114 182, 120 176 Z"/>
        <path d="M188 86 C164 52, 146 58, 152 78 C166 86, 180 88, 188 86 Z"/>
        <path d="M548 352 C580 338, 594 352, 586 370 C566 368, 554 360, 548 352 Z"/>
        <path d="M538 250 C572 230, 584 244, 574 264 C554 262, 544 256, 538 250 Z"/>
        <path d="M472 104 C498 72, 514 82, 506 102 C490 108, 478 108, 472 104 Z"/>
      </g>

      <!-- White Lily cluster top-left & sill-right -->
      <g transform="translate(46 130) scale(0.75) rotate(-18)">
        <path d="M90 88 C66 64, 62 32, 90 14 C118 32, 114 64, 90 88 Z" fill="#FCF9F2" stroke="#80664E" stroke-width="1.3"/>
        <path d="M90 88 C60 88, 28 72, 22 44 C48 38, 76 58, 90 88 Z" fill="#F4ECDC" stroke="#80664E" stroke-width="1.3"/>
        <path d="M90 88 C120 88, 152 72, 158 44 C132 38, 104 58, 90 88 Z" fill="#F4ECDC" stroke="#80664E" stroke-width="1.3"/>
        <circle cx="90" cy="84" r="6" fill="#C9CE9E"/>
      </g>

      <g transform="translate(456 508) scale(0.86) rotate(12)">
        <path d="M90 88 C66 64, 62 32, 90 14 C118 32, 114 64, 90 88 Z" fill="#FCF9F2" stroke="#80664E" stroke-width="1.3"/>
        <path d="M90 88 C60 88, 28 72, 22 44 C48 38, 76 58, 90 88 Z" fill="#F4ECDC" stroke="#80664E" stroke-width="1.3"/>
        <path d="M90 88 C120 88, 152 72, 158 44 C132 38, 104 58, 90 88 Z" fill="#F4ECDC" stroke="#80664E" stroke-width="1.3"/>
        <path d="M90 88 C62 100, 38 118, 36 138 C60 134, 80 112, 90 88 Z" fill="#EFE4D0" stroke="#80664E" stroke-width="1.3"/>
        <path d="M90 88 C118 100, 142 118, 144 138 C120 134, 100 112, 90 88 Z" fill="#EFE4D0" stroke="#80664E" stroke-width="1.3"/>
        <circle cx="90" cy="84" r="6.5" fill="#C9CE9E"/>
      </g>

      <!-- Dusty roses blooming along the sill left and arch right -->
      <g transform="translate(64 522) scale(0.78)">
        <path d="M80 32 C54 32, 34 54, 40 78 C46 102, 114 102, 120 78 C126 54, 106 32, 80 32 Z" fill="#C69B91" stroke="#6E5247" stroke-width="1.2"/>
        <path d="M80 42 C60 44, 52 62, 60 78 C68 92, 92 92, 100 78 C108 62, 100 44, 80 42 Z" fill="#B57F74" stroke="#6E5247" stroke-width="1.1"/>
        <path d="M70 58 C68 68, 75 76, 84 74 C92 72, 94 62, 86 56 C78 52, 74 58, 76 64" fill="none" stroke="#6E4940" stroke-width="1.3"/>
      </g>
      <g transform="translate(464 132) scale(0.62) rotate(14)">
        <path d="M80 32 C54 32, 34 54, 40 78 C46 102, 114 102, 120 78 C126 54, 106 32, 80 32 Z" fill="#D7B2A8" stroke="#6E5247" stroke-width="1.3"/>
        <path d="M80 42 C60 44, 52 62, 60 78 C68 92, 92 92, 100 78 C108 62, 100 44, 80 42 Z" fill="#BA867B" stroke="#6E5247" stroke-width="1.2"/>
      </g>

      <!-- Small sill wildflower blossoms -->
      <g transform="translate(152 612)">
        <circle cx="0" cy="0" r="8" fill="#FAF6EE" stroke="#80664E" stroke-width="1"/>
        <circle cx="0" cy="0" r="3" fill="#D5A655"/>
      </g>
      <g transform="translate(486 612)">
        <circle cx="0" cy="0" r="7" fill="#89A7C2" stroke="#4D667D" stroke-width="1"/>
        <circle cx="0" cy="0" r="2.5" fill="#E8C77B"/>
      </g>
    </svg>
  `;
}

/**
 * Pressed dried botanical flowers layered over & around the vintage vinyl sleeve.
 */
export function vinylBotanicalClusterSvg(): string {
  return `
    <svg class="vinyl-botanical-svg" viewBox="0 0 420 420" aria-hidden="true">
      <g fill="none" stroke-linecap="round">
        <!-- Dried lavender stems tucked on the left edge -->
        <path d="M48 360 C56 290, 62 210, 74 128" stroke="#777D59" stroke-width="2.2"/>
        <path d="M60 364 C72 300, 82 224, 96 146" stroke="#777D59" stroke-width="1.9"/>
        ${[138, 152, 166, 180, 194, 208]
          .map(
            (y, i) =>
              `<ellipse cx="${72 - i * 2}" cy="${y}" rx="4.5" ry="7" transform="rotate(-14 ${72 - i * 2} ${y})" fill="#8B7E9E" stroke="#5A4F6A" stroke-width="0.7"/>
               <ellipse cx="${80 - i * 2}" cy="${y + 4}" rx="4" ry="6.5" transform="rotate(18 ${80 - i * 2} ${y + 4})" fill="#9E92B2" stroke="#5A4F6A" stroke-width="0.7"/>`
          )
          .join('')}

        <!-- Dried baby's breath & chamomile bottom-right -->
        <path d="M276 382 C308 354, 344 322, 376 276" stroke="#80664E" stroke-width="1.8"/>
        <path d="M312 350 C338 346, 362 338, 384 324" stroke="#80664E" stroke-width="1.4"/>
        <circle cx="376" cy="274" r="5" fill="#FAF6EE" stroke="#80664E" stroke-width="0.8"/>
        <circle cx="362" cy="296" r="4" fill="#FAF6EE" stroke="#80664E" stroke-width="0.8"/>
        <circle cx="384" cy="322" r="5.5" fill="#FAF6EE" stroke="#80664E" stroke-width="0.8"/>
        <circle cx="384" cy="322" r="2.2" fill="#D5A655"/>
        <circle cx="348" cy="340" r="4" fill="#FAF6EE" stroke="#80664E" stroke-width="0.8"/>

        <!-- Dried dusty rosebud resting near bottom-left -->
        <g transform="translate(88 338) rotate(-28)">
          <path d="M0 16 C-12 6, -10 -12, 0 -18 C10 -12, 12 6, 0 16 Z" fill="#C69B91" stroke="#6E5247" stroke-width="1.1"/>
          <path d="M-6 14 C-3 22, 3 22, 6 14" fill="#777D59" stroke="#5E6547" stroke-width="1"/>
        </g>

        <!-- Dried olive sprig top-right -->
        <path d="M332 48 C354 78, 368 106, 378 144" stroke="#777D59" stroke-width="1.8"/>
        <ellipse cx="342" cy="68" rx="6" ry="13" transform="rotate(-38 342 68)" fill="#A3AA8A" stroke="#5E6547" stroke-width="0.9"/>
        <ellipse cx="364" cy="94" rx="6" ry="13" transform="rotate(30 364 94)" fill="#A3AA8A" stroke="#5E6547" stroke-width="0.9"/>
        <ellipse cx="358" cy="116" rx="5.5" ry="12" transform="rotate(-35 358 116)" fill="#777D59" stroke="#52583D" stroke-width="0.9"/>
      </g>
    </svg>
  `;
}

/**
 * Grand Section 07 botanical composition:
 * White lilies wrapped in sage-green paper, tied with dusty-rose ribbon.
 */
export function lilyBouquetSvg(): string {
  const petal = uid('bq-petal');
  const wrapFront = uid('bq-wrap-f');
  const wrapBack = uid('bq-wrap-b');

  const lilyHead = (tx: number, ty: number, scale: number, rot: number) => `
    <g transform="translate(${tx} ${ty}) scale(${scale}) rotate(${rot})">
      <path d="M0 0 C-18 -24, -22 -56, 0 -74 C22 -56, 18 -24, 0 0 Z" fill="url(#${petal})" stroke="#80664E" stroke-width="1.15"/>
      <path d="M0 0 C-28 -4, -56 -22, -62 -48 C-36 -54, -12 -30, 0 0 Z" fill="url(#${petal})" stroke="#80664E" stroke-width="1.15"/>
      <path d="M0 0 C28 -4, 56 -22, 62 -48 C36 -54, 12 -30, 0 0 Z" fill="url(#${petal})" stroke="#80664E" stroke-width="1.15"/>
      <path d="M0 0 C-26 12, -46 32, -48 52 C-24 46, -8 24, 0 0 Z" fill="url(#${petal})" stroke="#80664E" stroke-width="1.15"/>
      <path d="M0 0 C26 12, 46 32, 48 52 C24 46, 8 24, 0 0 Z" fill="url(#${petal})" stroke="#80664E" stroke-width="1.15"/>
      <path d="M0 -4 L0 -62 M-2 -4 L-48 -38 M2 -4 L48 -38" stroke="#C5B69A" stroke-width="0.9" opacity="0.8"/>
      <circle cx="0" cy="-2" r="6" fill="#C9CE9E" opacity="0.75"/>
      <path d="M0 -2 C-8 -18, -14 -30, -16 -36 M0 -2 L0 -42 M0 -2 C8 -18, 14 -30, 16 -36" stroke="#8C9363" stroke-width="1.2"/>
      <ellipse cx="-16" cy="-37" rx="3.4" ry="1.8" transform="rotate(-35 -16 -37)" fill="#C68945"/>
      <ellipse cx="0" cy="-43" rx="3.4" ry="1.8" fill="#C68945"/>
      <ellipse cx="16" cy="-37" rx="3.4" ry="1.8" transform="rotate(35 16 -37)" fill="#C68945"/>
    </g>
  `;

  return `
    <svg class="bouquet-svg" viewBox="0 0 460 520" aria-hidden="true">
      <defs>
        <linearGradient id="${petal}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FCF9F2" />
          <stop offset="68%" stop-color="#EFE6D5" />
          <stop offset="100%" stop-color="#D7CAB0" />
        </linearGradient>
        <linearGradient id="${wrapBack}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#8A926D" />
          <stop offset="100%" stop-color="#69714E" />
        </linearGradient>
        <linearGradient id="${wrapFront}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#B6BD9F" />
          <stop offset="55%" stop-color="#9CA484" />
          <stop offset="100%" stop-color="#7B8260" />
        </linearGradient>
      </defs>

      <!-- Back sage kraft paper cone -->
      <path d="M110 218 L230 120 L350 218 L272 478 L188 478 Z" fill="url(#${wrapBack})" stroke="#5B6143" stroke-width="1.6"/>

      <!-- Foliage fan behind lilies -->
      <g fill="#777D59" stroke="#53593E" stroke-width="1.1">
        <path d="M190 220 C138 178, 96 184, 72 212 C112 224, 152 226, 190 220 Z"/>
        <path d="M270 220 C322 178, 364 184, 388 212 C348 224, 308 226, 270 220 Z"/>
        <path d="M210 186 C164 116, 134 94, 108 106 C132 146, 168 174, 210 186 Z"/>
        <path d="M250 186 C296 116, 326 94, 352 106 C328 146, 292 174, 250 186 Z"/>
      </g>

      <!-- Lily buds -->
      <g transform="translate(152 128) rotate(-26)">
        <path d="M0 24 C-10 8, -9 -22, 0 -32 C9 -22, 10 8, 0 24 Z" fill="#EFE7D5" stroke="#80664E" stroke-width="1.1"/>
      </g>
      <g transform="translate(308 128) rotate(26)">
        <path d="M0 24 C-10 8, -9 -22, 0 -32 C9 -22, 10 8, 0 24 Z" fill="#EFE7D5" stroke="#80664E" stroke-width="1.1"/>
      </g>

      <!-- Five blooming white lilies -->
      ${lilyHead(230, 158, 0.96, 0)}
      ${lilyHead(158, 212, 0.86, -24)}
      ${lilyHead(302, 212, 0.86, 24)}
      ${lilyHead(230, 246, 1.02, 4)}

      <!-- Subtle baby's breath filler dots -->
      <g fill="#FAF6EE" stroke="#80664E" stroke-width="0.7">
        <circle cx="128" cy="240" r="4"/>
        <circle cx="140" cy="252" r="3.5"/>
        <circle cx="332" cy="240" r="4"/>
        <circle cx="318" cy="254" r="3.5"/>
        <circle cx="192" cy="144" r="3.5"/>
        <circle cx="270" cy="144" r="3.5"/>
      </g>

      <!-- Layered sage-green wrapping folds -->
      <path d="M98 242 L232 326 L362 242 L278 486 L182 486 Z" fill="url(#${wrapFront})" stroke="#5B6143" stroke-width="1.6"/>
      <path d="M114 252 L230 356 L346 252" fill="none" stroke="#E4E6D7" stroke-width="1.5" opacity="0.55"/>
      <path d="M168 318 L230 486 M292 318 L230 486" stroke="#6E7554" stroke-width="1.1" opacity="0.5"/>

      <!-- Dusty-rose satin ribbon & bow -->
      <g fill="#C69B91" stroke="#7A564D" stroke-width="1.2" stroke-linejoin="round">
        <rect x="193" y="362" width="74" height="14" rx="4"/>
        <!-- Left & right bow loops -->
        <path d="M226 368 C196 346, 162 356, 166 374 C170 390, 202 384, 226 370 Z"/>
        <path d="M234 368 C264 346, 298 356, 294 374 C290 390, 258 384, 234 370 Z"/>
        <!-- Flowing ribbon tails -->
        <path d="M225 374 C214 412, 198 446, 184 472 L202 466 C214 442, 224 410, 230 376 Z"/>
        <path d="M235 374 C248 412, 264 446, 278 474 L260 468 C248 444, 238 410, 230 376 Z"/>
        <circle cx="230" cy="369" r="8" fill="#B57E73"/>
      </g>
    </svg>
  `;
}
