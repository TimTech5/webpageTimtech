const projects = [
  {
    title: "Landing Pages",
    description: "Modern landing page for product showcasing.",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7",
    link: "#"
  },
  {
    title: "Profile Cards",
    description: "Minimalist profile card design with hover effects, for creatives for public access to there works and reachout.",
    image: "./images/profilecard.jpg",
    link: "#"
  },
  {
    title: "Hero Sections",
    description: "Beautiful hero section with background overlay.",
    image: "https://images.unsplash.com/photo-1634084462412-b54873c0a56d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHdlYnNpdGVzJTIwaGVybyUyMHNlY3Rpb25zfGVufDB8fDB8fHww",
    link: "#"
  },
  {
    title: "E-Commerce Sites", 
    description: "Full responsive shopping layout UI concept.",
    image: "https://images.unsplash.com/photo-1658297063569-162817482fb6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZWNvbW1lcmNlJTIwd2Vic2l0ZXN8ZW58MHx8MHx8fDA%3D",
    link: "#"
  },
  {
    title: "Signup Forms",
    description: "Creative and user-friendly signup form design.",
    image: "https://media.istockphoto.com/id/2188225039/photo/woman-registering-online-account-on-laptop-with-coffee-and-water-on-desk.webp?a=1&b=1&s=612x612&w=0&k=20&c=_6hqPtyOlexiWIARQ5fogjx7vJuhsig9TsR2VQVEhHM=",
    link: "#"
  },

  {
    title: "Business Websites",
    description: "Webpages for business owners to showcase there brand/products.",
    image: "https://images.unsplash.com/photo-1590103515336-6e211e1ace1f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJ1c2luZXNzJTIwd2Vic2l0ZXN8ZW58MHx8MHx8fDA%3D",
    link: "#"
  },
  
  {
    title: "Passion Projects",
    description: "Web pages built for different purpose.",
    image: "./images/webapp.jpg",
    link: "#"
  },

    {
    title: "Hero Sections Projects",
    description: "Feed your eye with various hero sections for muiltiple brands across different niches.",
    image: "./images/webproject.jpg",
    link: "#"
  },

    {
    title: "Restaurant Food Menu",
    description: "Web page for various meal restaurant with automation processes.",
    image: "https://media.istockphoto.com/id/1304752349/photo/female-customer-buying-food-on-digital-tablet-at-cashier-counter.webp?a=1&b=1&s=612x612&w=0&k=20&c=kK7DMEExUY7n6oJN08opUjTxAXxT_6pk2n2O6_nSzq4=",
    link: "#"
  }

  
];

const container = document.getElementById('project-container');

projects.forEach(project => {
  const card = document.createElement('div');
  card.classList.add('project-card');

  card.innerHTML = `
    <img src="${project.image}" alt="${project.title}">
    <div class="card-content">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <button onclick="window.open('${project.link}', '_blank')">View Projects</button>
    </div>
  `;
  
  container.appendChild(card);
});
