document.addEventListener('DOMContentLoaded', () => {
  const chips = document.querySelectorAll('.swatch-chip');

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const hex = chip.dataset.hex;
      if (!hex || !navigator.clipboard) return;

      const originalText = chip.textContent;
      navigator.clipboard.writeText(hex).then(() => {
        chip.textContent = `${hex} copied`;
        setTimeout(() => {
          chip.textContent = originalText;
        }, 1200);
      }).catch(() => {
        // Ignore clipboard permission errors on local files
      });
    });
  });
});