const K='#1a1a1a',Y='#ffd84d';
const ring='M50 5C78 3 96 24 95 51C94 79 75 96 49 95C22 94 4 76 5 49C6 23 24 7 50 5Z';
window.L={
mask:`<path d="M51 3C79 1 98 23 97 52C96 81 77 98 48 97C20 96 2 77 3 48C4 21 22 5 51 3Z" fill="${Y}"/><g transform="translate(13 11) scale(.74)"><path d="M21 56C18 82 30 95 50 97C70 95 82 82 79 56Z" fill="#fff" stroke="${K}" stroke-width="5.5" stroke-linejoin="round"/>
<path d="M50 3C78 3 86 30 82 51C78 72 65 80 50 80C35 80 22 72 18 51C14 30 22 3 50 3Z" fill="${K}"/>
<path d="M30 20L70 67M50 11L78 44M21 41L50 76M70 20L30 67M50 11L22 44M79 41L50 76" stroke="#8d8d8d" stroke-width="2.6" stroke-linecap="round"/>
<path d="M19 36C11 42 12 56 20 62M81 36C89 42 88 56 80 62" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M19 36C11 42 12 56 20 62M81 36C89 42 88 56 80 62" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`,
maskbare:`<path d="M50 3C78 3 86 30 82 51C80 80 74 97 50 97C26 97 20 80 18 51C14 30 22 3 50 3Z" fill="#fff" stroke="#fff" stroke-width="9"/><path d="M21 56C18 82 30 95 50 97C70 95 82 82 79 56Z" fill="#fff" stroke="${K}" stroke-width="5.5" stroke-linejoin="round"/>
<path d="M50 3C78 3 86 30 82 51C78 72 65 80 50 80C35 80 22 72 18 51C14 30 22 3 50 3Z" fill="${K}"/>
<path d="M30 20L70 67M50 11L78 44M21 41L50 76M70 20L30 67M50 11L22 44M79 41L50 76" stroke="#8d8d8d" stroke-width="2.6" stroke-linecap="round"/>
<path d="M19 36C11 42 12 56 20 62M81 36C89 42 88 56 80 62" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M19 36C11 42 12 56 20 62M81 36C89 42 88 56 80 62" fill="none" stroke="${Y}" stroke-width="5" stroke-linecap="round"/>`,
face:`<defs><clipPath id="fc"><path d="M0 -10H100V54H95A45 45 0 0 1 7 54H0Z"/></clipPath></defs><circle cx="51" cy="54" r="44" fill="${Y}"/><path d="M50 9C76 7 95 27 94 54C93 80 75 97 49 96C23 95 6 78 7 52C8 27 24 11 50 9Z" fill="none" stroke="${K}" stroke-width="4.5"/><image href="/assets/home/l/me.webp" x="-1" y="-5" width="104" height="104" clip-path="url(#fc)"/>`,
epee:`<path d="M51 3C79 1 98 23 97 52C96 81 77 98 48 97C20 96 2 77 3 48C4 21 22 5 51 3Z" fill="${Y}"/><g transform="translate(11 11) scale(.78)"><path d="M19 89C27 66 38 36 48 11C50 7 54 7 56 11C64 36 73 64 82 88" fill="none" stroke="${K}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M36 65L97 50" stroke="${Y}" stroke-width="13"/><path d="M4 73L98 49" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M4 73L24 68" stroke="${K}" stroke-width="10" stroke-linecap="round"/>
<path d="M25 54C36 54 40 66 32 79C27 75 23 62 25 54Z" fill="#fff" stroke="${K}" stroke-width="4.5" stroke-linejoin="round"/></g>`,
};
window.ico=(k,s)=>`<svg viewBox="0 0 100 100" width="${s}" height="${s}">${L[k]}</svg>`;
