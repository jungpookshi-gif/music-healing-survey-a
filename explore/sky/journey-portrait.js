/** Original illustration used as the visual narrator. Its marks carry no survey values. */
export function createJourneyPortrait() {
  const template = document.createElement('template');
  template.innerHTML = `
    <svg class="sj-listener" viewBox="0 0 640 510" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sj-skin" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop stop-color="#f1bd96"/><stop offset=".56" stop-color="#cb8f79"/><stop offset="1" stop-color="#896074"/>
        </linearGradient>
        <linearGradient id="sj-jacket" x1=".12" y1=".04" x2=".88" y2=".99" gradientUnits="objectBoundingBox">
          <stop stop-color="#5a4b86"/><stop offset=".48" stop-color="#333658"/><stop offset="1" stop-color="#1b253d"/>
        </linearGradient>
        <linearGradient id="sj-pants" x1=".3" y1=".05" x2=".76" y2=".97" gradientUnits="objectBoundingBox">
          <stop stop-color="#343b60"/><stop offset="1" stop-color="#141e34"/>
        </linearGradient>
        <linearGradient id="sj-ledge" x1=".3" y1="0" x2=".38" y2="1" gradientUnits="objectBoundingBox">
          <stop stop-color="#273453"/><stop offset=".18" stop-color="#1b2740"/><stop offset="1" stop-color="#101725" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="sj-orbital-ink" x1="0" y1=".7" x2="1" y2=".25" gradientUnits="objectBoundingBox">
          <stop stop-color="#70d2d7" stop-opacity="0"/><stop offset=".5" stop-color="#70d2d7" stop-opacity=".72"/><stop offset="1" stop-color="#d4b6f0" stop-opacity=".15"/>
        </linearGradient>
        <radialGradient id="sj-aura-ink">
          <stop stop-color="#8d70ab" stop-opacity=".42"/><stop offset=".48" stop-color="#675082" stop-opacity=".16"/><stop offset="1" stop-color="#352646" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="sj-horizon-light">
          <stop stop-color="#63d1c0" stop-opacity=".33"/><stop offset="1" stop-color="#296983" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <ellipse class="sj-orbit-glow" cx="323" cy="232" rx="232" ry="213" fill="url(#sj-aura-ink)"/>
      <ellipse cx="306" cy="401" rx="290" ry="75" fill="url(#sj-horizon-light)"/>
      <g class="sj-orbits" fill="none" stroke="url(#sj-orbital-ink)">
        <ellipse cx="320" cy="247" rx="242" ry="117" transform="rotate(-15 320 247)" stroke-width="1.05"/>
        <ellipse cx="320" cy="247" rx="265" ry="138" transform="rotate(-15 320 247)" stroke-width=".64" stroke-dasharray="1 7"/>
        <path d="M149 146c44-48 116-85 186-97 42-7 83-7 117 1M135 352c23 45 81 67 169 65" stroke-width=".8"/>
      </g>
      <g fill="#f3deac">
        <path d="M478 114v20m-10-10h20" fill="none" stroke="#eddaab" stroke-linecap="round" opacity=".72"/>
        <circle cx="478" cy="124" r="2.2"/>
        <circle cx="525" cy="188" r="1.9" fill="#71d4dc"/>
        <circle cx="172" cy="230" r="2"/>
        <circle cx="163" cy="115" r="1.3" fill="#ab90df"/>
        <circle cx="210" cy="94" r="1.3" fill="#70d2d7"/>
        <circle cx="464" cy="312" r="1.5"/>
        <circle cx="133" cy="293" r="1.5" fill="#70d2d7"/>
        <path d="M198 169v10m-5-5h10" fill="none" stroke="#bca2ee" stroke-linecap="round"/>
      </g>

      <path d="M0 463c93-41 200-66 321-65 126 0 234 26 319 63v49H0Z" fill="url(#sj-ledge)"/>
      <path d="M0 463c93-41 200-66 321-65 126 0 234 26 319 63" fill="none" stroke="#7ed4dc" stroke-opacity=".57"/>
      <path d="M21 482c101-39 199-54 300-54 105 0 202 17 302 54M106 480c78-21 146-28 206-28m100 7c42 5 81 12 117 23" fill="none" stroke="#7695b7" stroke-opacity=".27" stroke-dasharray="2 4"/>
      <ellipse cx="334" cy="407" rx="133" ry="13" fill="#0b1120" fill-opacity=".72"/>

      <g class="sj-listener-figure" stroke-linejoin="round" stroke-linecap="round">
        <path d="M281 330c23-12 58-16 86-3l51 30c17 10 15 34 1 43-12 8-26 2-48-10l-48-17c-22 11-63 13-79-3-10-8 18-29 37-40Z" fill="url(#sj-pants)" stroke="#b29ccc" stroke-opacity=".61" stroke-width="1.3"/>
        <path d="M302 355c11-12 27-19 43-19m2 22 31 15 25 13" fill="none" stroke="#989ac5" stroke-opacity=".6" stroke-width="1.1"/>
        <path d="M397 375c12 0 25 8 33 14l35 8c9 2 9 12 1 13l-58-1c-14-1-23-8-26-17Z" fill="#c5c0ce" stroke="#171b32" stroke-width="2"/>
        <path d="m387 400 25 7h54l4-2v5l-3 3-58 1-13-3Z" fill="#2c3150"/>
        <path d="m414 389 10 9m-2-7 11 7m-2-5 9 6" fill="none" stroke="#514763" stroke-width="1.2"/>
        <path d="M319 340c-16-37-46-48-62-36-10 7-28 34-35 66l-9 18c-4 7 1 13 9 14l46-9 3-13c15-12 41-18 48-40Z" fill="url(#sj-pants)" stroke="#a092bb" stroke-width="1.25"/>
        <path d="M276 319c-13-9-27 3-36 25l-12 30m71-26c-8 4-17 9-23 17" fill="none" stroke="#a993ca" stroke-opacity=".82" stroke-width="1.2"/>
        <path d="M219 380c-7 3-11 7-20 10l-23 7c-8 3-14 11-6 15 4 3 38 2 47 0l34-5c9-1 11-11 5-17l-7-8-12 3Z" fill="#d9d0ce" stroke="#1c2035" stroke-width="2"/>
        <path d="M169 407c11 3 30 1 44-1l36-5 7-4 3 3-3 7-8 3-49 8h-23c-7 0-11-4-11-8Z" fill="#2f3452"/>
        <path d="m205 389 10 8m-5-10 11 8m-5-10 10 8" fill="none" stroke="#594862" stroke-width="1.25"/>

        <g class="sj-listener-upper">
          <path d="M301 196c-3 20-10 28-24 35l5 34 69-12-15-28-6-34Z" fill="url(#sj-skin)" stroke="#e3ae92" stroke-width="1.15"/>
          <path d="M285 227c15 15 33 16 53 2l20 13c12 7 27 21 31 41l-14 35c-11 18-26 26-52 29-31 2-45-2-61-17l-5-30c-2-29 5-55 28-73Z" fill="url(#sj-jacket)" stroke="#ba9edd" stroke-width="1.45"/>
          <path d="M287 230c10 11 36 16 50 0l8 4-9 11-17 6-18-1-13-6-7-9Z" fill="#282a48"/>
          <path d="M284 241c13 13 32 14 47 8m-43 79c13 6 28 7 42 5m-29-72c-6 26-5 42 6 57m23-13 12 8m5 4 15-5" fill="none" stroke="#a796cc" stroke-opacity=".64" stroke-width="1.15"/>
          <path d="M344 239c17 0 35 15 42 33l13 27c4 9 2 17-4 21-8 4-18 1-25-7l-18-27-21-16" fill="url(#sj-jacket)" stroke="#9d8ac4" stroke-width="1.4"/>
          <path d="m381 301-8 6-2 8 11 8 14-1 6-8-4-7Z" fill="#252946" stroke="#8881b1" stroke-width="1.1"/>
          <path d="M270 237c-10 3-20 13-27 32l-12 31c-4 12 1 22 11 25l57 9 7-18-42-17 14-21" fill="url(#sj-jacket)" stroke="#aa94cb" stroke-width="1.4"/>
          <path d="m292 311 17 4 2 13-6 8-16-2c-3-8-2-17 3-23Z" fill="#2a2b4b" stroke="#9690bc" stroke-width="1.1"/>
          <g class="sj-listener-hand">
            <path d="m305 316 13-7 12 2c3 1 5 4 3 6l-12-1 14 4 8 6c2 3-1 6-4 4l-10-4 4 5c2 4-2 6-5 2l-8-3-16 1Z" fill="url(#sj-skin)" stroke="#ecbd9e" stroke-width="1.15"/>
            <path d="M315 323c4-2 9-1 13 1" fill="none" stroke="#885f71" stroke-width="1"/>
          </g>
          <path d="M383 320c4-4 10-6 14-4l18 7c3 1 2 5-1 5l-8-1 9 5c3 2 1 5-3 5l-11-3 7 4c2 3 0 5-4 4l-11-5-9-8Z" fill="url(#sj-skin)" stroke="#ecbd9e" stroke-width="1.15"/>

          <g class="sj-listener-head">
            <path d="M277 151c5-31 30-51 58-48 24 3 36 23 35 39l-1 21 7 15c2 4 0 7-4 8l-7 2-3 16c-3 9-10 18-22 17-21-3-47-14-57-35-5-11-8-21-6-35Z" fill="url(#sj-skin)" stroke="#f2c5a0" stroke-width="1.4"/>
            <path d="M346 162c4-4 10-5 16-3" fill="none" stroke="#744b56" stroke-width="1.45"/>
            <path d="M348 170c4 3 10 3 14 0m-11 28c4 2 8 2 12 0" fill="none" stroke="#4e344b" stroke-width="1.2"/>
            <path d="M344 182c3-1 7-1 9 1m-32 29c5 4 12 6 19 7" fill="none" stroke="#cb816f" stroke-width="1.2"/>
            <path d="M278 175c-13-10-16-29-9-49 7-21 26-36 52-38 20-2 40 6 49 20 4 6 11 18 8 30-6-8-13-10-21-11 0 9-3 15-8 20-1-9-4-14-9-16-9 8-15 15-25 15-7 14-15 26-24 29l4-15-5-1Z" fill="#171c30" stroke="#9e88c3" stroke-width="1.4"/>
            <path d="M271 143c8-15 16-24 34-31 15-6 32-7 49-2m-68 11c13-15 29-21 53-21m-17 28 17-8" fill="none" stroke="#9c82b9" stroke-opacity=".72" stroke-width="1.16"/>
            <path d="M285 157c-5-19 1-42 14-57 11-12 30-17 45-11" fill="none" stroke="#171d32" stroke-width="10"/>
            <path d="M283 155c-5-20 1-41 14-56 11-12 30-17 46-11" fill="none" stroke="#79d5d7" stroke-width="3.5"/>
            <path d="M287 156c-5-18 2-36 13-50 8-10 22-15 34-15" fill="none" stroke="#4f728e" stroke-width="1.55"/>
            <rect x="276" y="148" width="31" height="43" rx="13" transform="rotate(-15 291.5 169.5)" fill="#1d2842" stroke="#a5dbdd" stroke-width="2"/>
            <rect x="280" y="152" width="18" height="35" rx="8" transform="rotate(-15 289 169.5)" fill="#475478" stroke="#78cdd6" stroke-width="1.15"/>
            <path d="m284 164 2 9m3-12 3 12" fill="none" stroke="#e8dcad" stroke-opacity=".85" stroke-width="1"/>
            <path d="M292 189c3 22 24 23 30 42 5 15-7 25-1 39s25 11 29 24" fill="none" stroke="#84cdd3" stroke-opacity=".87" stroke-width="1.3"/>
          </g>
        </g>
      </g>

      <g class="sj-listener-waves" fill="none" stroke-linecap="round">
        <path d="M384 127h6l4-8 5 14 6-25 6 30 5-17 4 7h11" stroke="#7edce0" stroke-width="1.45"/>
        <path d="M392 144h10m18 0h17m-27 0h3" stroke="#bb9cf1" stroke-width="1" opacity=".9"/>
        <path d="M376 111c10-10 24-14 40-13m-30 61c15 4 32 3 42-4" stroke="#ad9bdd" stroke-width="1" opacity=".73"/>
        <circle cx="434" cy="128" r="2" fill="#f1dbaf"/>
      </g>
    </svg>`;
  return template.content.firstElementChild;
}
