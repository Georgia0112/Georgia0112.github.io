document.documentElement.classList.add('js');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
if (toggle && nav) {
  const closeMenu = () => {nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded','false');};
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', event => {if(event.target.closest('a')) closeMenu();});
  document.addEventListener('keydown', event => {if(event.key==='Escape') closeMenu();});
}
const search = document.querySelector('#course-search');
if(search) {
  const items = [...document.querySelectorAll('[data-search]')];
  const status = document.querySelector('#search-status');
  const filter = () => {
    const word = search.value.trim().toLocaleLowerCase();
    let count = 0;
    items.forEach(item => {
      const match = item.dataset.search.toLocaleLowerCase().includes(word);
      item.hidden = !match;
      if(match) count++;
    });
    status.textContent = word ? `找到 ${count} 項符合內容` : '';
  };
  search.addEventListener('input',filter);
  document.querySelector('#clear-search').addEventListener('click',() => {search.value=''; filter(); search.focus();});
  filter();
}
