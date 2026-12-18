for (const gallery of document.querySelectorAll('[data-gallery]')) {
  const search = document.getElementById(gallery.dataset.search);
  const category = document.getElementById(gallery.dataset.category);
  const cards = [...gallery.querySelectorAll('[data-category]')];
  const empty = document.getElementById(gallery.dataset.empty);

  const update = () => {
    const query = search.value.trim().toLocaleLowerCase();
    const selected = category.value;
    let visible = 0;
    for (const card of cards) {
      const matches = (selected === 'all' || card.dataset.category === selected)
        && card.textContent.toLocaleLowerCase().includes(query);
      card.hidden = !matches;
      if (matches) visible += 1;
    }
    empty.hidden = visible !== 0;
  };

  search.addEventListener('input', update);
  category.addEventListener('change', update);
}
