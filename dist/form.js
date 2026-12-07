document.querySelectorAll('.involvement-form').forEach(form => {
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity() || form.dataset.sending === 'true') return;
    const data = Object.fromEntries(new FormData(form));
    if (data._honey) return;
    const status = form.querySelector('[role="status"]');
    const button = form.querySelector('button[type="submit"]');
    const label = button.textContent;
    const details = Object.entries(data).filter(([key]) => !key.startsWith('_')).map(([key, value]) => `${key}: ${value}`).join('\n');
    form.dataset.sending = 'true';
    button.disabled = true;
    button.textContent = 'Sending…';
    status.textContent = 'Sending your message…';
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({service_id:'service_custom',template_id:'template_8420ty9',user_id:'OcOKw47L416V-F_9H',template_params:{from_name:"Boulder Culture" + ' — ' + String(data.name || ''),from_email:data.email,reply_to:data.email,message:"Boulder Culture" + ' website message\n\n' + details}}),
        signal: AbortSignal.timeout(20000)
      });
      if (!response.ok) throw new Error('Delivery failed');
      form.reset();
      status.textContent = 'Thanks. Your message was sent to Leo.';
    } catch {
      status.textContent = 'We couldn’t confirm delivery. Your message is still here. Please try again or email leo@boulderculture.org.';
    } finally {
      form.dataset.sending = 'false';
      button.disabled = false;
      button.textContent = label;
    }
  });
});
