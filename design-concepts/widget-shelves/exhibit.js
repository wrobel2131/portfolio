function layoutExhibit(scene, buttons) {
  const hall = scene.querySelector('.exhibit-art');
  const stage = hall.parentElement;
  const capacity = Math.max(3, Math.floor(stage.clientWidth / 88));
  const rows = Math.ceil(buttons.length / capacity);
  const columns = Math.ceil(buttons.length / rows);
  const key = buttons.length + '-' + rows;
  if (hall.dataset.arrangement === key) return;
  hall.dataset.arrangement = key;
  stage.style.setProperty('--tiers', rows);
  stage.style.setProperty('--across', columns);
  const tierTemplate = hall.querySelector('template');
  hall.replaceChildren(tierTemplate);
  let index = 0;
  for (let row = 0; row < rows; row++) {
    const count = Math.ceil((buttons.length - index) / (rows - row));
    const tier = tierTemplate.content.firstElementChild.cloneNode(true);
    tier.style.top = row * 100 / rows + '%';
    tier.style.height = 100 / rows + '%';
    const rope = tier.querySelector('.exhibit-barrier');
    const template = tier.querySelector('.exhibit-pier');
    template.remove();
    for (let i = 0; i < count; i++) {
      const pier = template.cloneNode(true);
      if (buttons.length > 3) {
        const x = (i + .5) * 100 / count + '%';
        const level = [58, 48, 61, 52, 56, 46][index % 6];
        pier.style.setProperty('--spot-x', x);
        pier.style.setProperty('--exhibit-level', level + '%');
        buttons[index].style.setProperty('--pier-x', x);
        buttons[index].style.setProperty('--pier-y', (100 * row + level) / rows + '%');
      }
      rope.before(pier);
      rope.append(document.createElement('i'));
      index++;
    }
    hall.append(tier);
  }
}
