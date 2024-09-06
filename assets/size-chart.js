document.addEventListener('click', (e) => {
  const opener = e.target.closest('[data-size-chart-open]');
  if (opener) {
    const dialog = document.getElementById(opener.dataset.sizeChartOpen);
    if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
    return;
  }

  if (e.target.closest('[data-size-chart-close]')) {
    e.target.closest('dialog').close();
    return;
  }

  // Click on the backdrop: the event target is the dialog itself.
  if (e.target.matches('dialog.size-chart')) e.target.close();
});
