
const users = [
  {
    name: "Alex Rivera",
    pic: "https://images.unsplash.com/photo-1761347465188-0ff91dfee062?auto=format&fit=crop&q=60&w=600",
    bio: "Digital creator who explores urban life and modern fashion."
  },
  {
    name: "Maya Thompson",
    pic: "https://images.unsplash.com/photo-1761338440996-66cb70922705?auto=format&fit=crop&q=60&w=600",
    bio: "Nature lover and portrait photographer inspired by everyday beauty."
  },
  {
    name: "Liam Carter",
    pic: "https://plus.unsplash.com/premium_photo-1760972190929-3974abab84f6?auto=format&fit=crop&q=60&w=600",
    bio: "Tech strategist passionate about startups and future innovation."
  },
  {
    name: "Sophie Williams",
    pic: "https://images.unsplash.com/photo-1761165308103-c58782f27c59?auto=format&fit=crop&q=60&w=600",
    bio: "Creative storyteller who finds poetry in everyday life."
  },
  {
    name: "Ethan Brooks",
    pic: "https://images.unsplash.com/photo-1761165308297-6aa2e5fb8fe7?auto=format&fit=crop&q=60&w=600",
    bio: "Fitness personality with a mission to motivate others daily."
  }
];

// DOM refs
const cardsEl = document.getElementById('cards');
const inputEl = document.getElementById('search');

// Render cards from an array
function showUsers(list) {
  // clear
  cardsEl.innerHTML = '';

  if (!Array.isArray(list) || list.length === 0) {
    // create <h3> when no user found
    const h3 = document.createElement('h3');
    h3.className = 'not-found';
    h3.textContent = 'User not found';
    cardsEl.appendChild(h3);
    return;
  }

  // create and append card elements
  list.forEach(user => {
    const card = document.createElement('div');
    card.className = 'card';

    const img = document.createElement('img');
    img.className = 'bg-img';
    img.src = user.pic;
    img.alt = user.name + ' profile';

    const blurred = document.createElement('div');
    blurred.className = 'blurred-layer';
    blurred.style.backgroundImage = `url(${user.pic})`;

    const content = document.createElement('div');
    content.className = 'content';

    const h3 = document.createElement('h3');
    h3.textContent = user.name;

    const p = document.createElement('p');
    p.textContent = user.bio;

    content.appendChild(h3);
    content.appendChild(p);

    card.appendChild(img);
    card.appendChild(blurred);
    card.appendChild(content);

    cardsEl.appendChild(card);
  });
}

// initial render
showUsers(users);

// real-time search (case-insensitive)
inputEl.addEventListener('input', () => {
  const q = (inputEl.value || '').trim().toLowerCase();

  if (q === '') {
    showUsers(users); // empty -> show all
    return;
  }

  // filter by name startsWith (case-insensitive)
  const filtered = users.filter(u => u.name.toLowerCase().startsWith(q));

  showUsers(filtered);
});
