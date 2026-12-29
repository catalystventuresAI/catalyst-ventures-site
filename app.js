/* Catalyst Ventures website */
document.documentElement.classList.add('js');

(function menu() {
  const button = document.querySelector('.nav__toggle');
  const list = document.getElementById('menu');
  if (!button) return;
  button.addEventListener('click', () => {
    const open = list.classList.toggle('is-open');
    button.setAttribute('aria-expanded', open);
    button.textContent = open ? 'Close' : 'Menu';
  });
})();

/* Contact page: links such as contact.html#speaking or contact.html?type=speaking choose the inquiry type. */
(function inquiryType() {
  const radios = document.querySelectorAll('input[name="inquiry_type"]');
  if (!radios.length) return;
  const area = document.getElementById('area');
  const subject = document.getElementById('form-subject');
  const kinds = {
    advisory: ['advisory', 'Executive AI Strategy', 'Advisory engagement inquiry'],
    speaking: ['speaking', 'Speaking / Workshops', 'Speaking inquiry'],
    briefing: ['briefing', 'Executive AI Strategy', 'Executive briefing inquiry'],
    partnership: ['partnership', 'Ecosystem & Industry Development', 'Partnership inquiry'],
    general: ['general', 'Other', 'General inquiry'],
    media: ['general', 'Other', 'Media inquiry'],
    assessment: ['advisory', 'AI Readiness Assessment', 'AI Readiness Assessment inquiry']
  };
  function choose(key) {
    const kind = kinds[key];
    if (!kind) return;
    radios.forEach(r => { r.checked = r.value === kind[0]; });
    area.value = kind[1];
    subject.value = 'Catalyst Ventures: ' + kind[2];
  }
  radios.forEach(r => r.addEventListener('change', () => choose(r.value)));
  const fromLink = () => choose(new URLSearchParams(location.search).get('type') || location.hash.slice(1));
  addEventListener('hashchange', fromLink);
  fromLink();
})();

/* Both forms send to Formspree and keep the visitor on the page. */
document.querySelectorAll('form[data-send]').forEach(form => {
  const button = form.querySelector('button[type="submit"]');
  const ok = document.getElementById(form.dataset.ok);
  const failed = document.getElementById(form.dataset.failed);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    ok.hidden = failed.hidden = true;
    const label = button.textContent;
    button.disabled = true;
    button.textContent = 'Sending…';
    try {
      const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Not sent');
      ok.hidden = false;
      form.reset();
    } catch (error) {
      failed.hidden = false;
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
});
