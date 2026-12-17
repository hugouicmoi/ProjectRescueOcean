(() => {
    const form = document.getElementById('newsletter-form');
    const status = document.getElementById('newsletter-status');
    if (!form || !status) return;
    const button = form.querySelector('button[type=submit]');
    const messages = {
        fr: { pending: 'Inscription en cours…', success: 'Merci ! Votre inscription à la newsletter est enregistrée.', error: 'Impossible de vous inscrire pour le moment. Veuillez réessayer.', invalid: 'Vérifiez votre adresse e-mail et votre consentement.', offline: 'La connexion au service est indisponible.' },
        en: { pending: 'Subscribing…', success: 'Thank you! Your newsletter subscription has been registered.', error: 'Unable to subscribe right now. Please try again.', invalid: 'Please check your email address and consent.', offline: 'The service connection is unavailable.' }
    };
    const msg = () => messages[document.documentElement.lang === 'en' ? 'en' : 'fr'];
    let busy = false;
    button.disabled = false;
    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (busy || !form.reportValidity()) return;
        busy = true; button.disabled = true; form.setAttribute('aria-busy', 'true');
        status.textContent = msg().pending;
        try {
            const response = await fetch('/api/newsletter/subscribe', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: form.elements.email.value.trim(), consent: form.elements.consent.checked, language: document.documentElement.lang }),
                signal: AbortSignal.timeout(15000)
            });
            const result = await response.json();
            if (response.ok && result.ok === true) {
                form.reset(); status.textContent = msg().success;
            } else status.textContent = response.status === 400 ? msg().invalid : msg().error;
        } catch { status.textContent = msg().offline; }
        finally { busy = false; button.disabled = false; form.removeAttribute('aria-busy'); }
    });
    form.addEventListener('input', () => { if (!busy) status.textContent = ''; });
})();
