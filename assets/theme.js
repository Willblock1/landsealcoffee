document.documentElement.classList.add('js');

document.addEventListener('submit', function (event) {
  var form = event.target.closest('.product-form, .quick-add');
  if (!form) return;
  var button = form.querySelector('button[type="submit"]');
  if (!button || button.disabled) return;
  button.dataset.label = button.textContent;
  button.textContent = 'Adding…';
  button.setAttribute('aria-busy', 'true');
});

document.addEventListener('change', function (event) {
  var radio = event.target.closest('[data-purchase-type]');
  if (!radio) return;
  var options = radio.closest('[data-purchase-options]');
  if (!options) return;
  var subscribe = radio.value === 'subscribe' && radio.checked;
  var frequency = options.querySelector('[data-frequency]');
  var select = options.querySelector('[data-selling-plan]');
  if (frequency) frequency.hidden = !subscribe;
  if (select) select.disabled = !subscribe;
});
