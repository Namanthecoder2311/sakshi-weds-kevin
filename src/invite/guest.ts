// Personal invitations: the guest's name comes from the link, e.g. ?to=Sharma%20Family

function readGuest(): string {
  if (typeof location === 'undefined') return '';
  const raw = new URLSearchParams(location.search).get('to') ?? '';
  // keep it tidy: plain text only, single spaces, a sensible length
  return raw
    .replace(/[\u0000-\u001f<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60);
}

export const GUEST = readGuest();

/** Who the invitation is for, from the link: /one = one person, /two = two guests, /family = the whole family.
 *  The plain link is for two guests as well.
 *  On the plain link, `&family` or a name that says “Family” (e.g. “Sharma Family”) also makes it a family one.
 *  (vercel.json lets the host open these addresses.) */
function readInvited(): 'one' | 'two' | 'family' {
  if (typeof location === 'undefined') return 'two';
  const page = location.pathname.replace(/\//g, '').toLowerCase();
  if (page === 'one' || page === 'two' || page === 'family') return page;
  return new URLSearchParams(location.search).has('family') || /\bfamily\b/i.test(GUEST) ? 'family' : 'two';
}

export const INVITED = readInvited();

/** Build a personal link for one guest. */
export function guestLink(base: string, name: string) {
  const u = new URL(base);
  u.search = '';
  u.hash = '';
  u.searchParams.set('to', name.trim());
  return u.toString();
}
