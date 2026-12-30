/** Role explorer: shows the recorded API responses for the chosen role. */
for (const box of document.querySelectorAll<HTMLElement>('[data-access]')) {
  const access = JSON.parse(box.dataset.access ?? '{}') as Record<string, number[]>;
  const { allowed = '', blocked = '', summary = '' } = box.dataset;
  const rows = [...box.querySelectorAll<HTMLElement>('[data-resource]')];
  const count = box.querySelector<HTMLElement>('[data-count]');

  const show = (role: string) => {
    const codes = access[role] ?? [];
    rows.forEach((row, i) => {
      const open = codes[i] === 200;
      row.dataset.open = String(open);
      row.querySelector('[data-word]')!.textContent = open ? allowed : blocked;
      row.querySelector('[data-code]')!.textContent = String(codes[i]);
    });
    if (count) count.textContent = summary.replace('{n}', String(codes.filter((c) => c === 200).length));
  };

  box.addEventListener('change', (event) => {
    if (event.target instanceof HTMLInputElement) show(event.target.value);
  });
  // Browsers restore the chosen radio after "back", so read it instead of assuming the default.
  const checked = box.querySelector<HTMLInputElement>('input:checked');
  if (checked) show(checked.value);
}
