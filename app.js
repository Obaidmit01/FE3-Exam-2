const POSTS = [
  {
    title: 'Post 1',
    text: 'Home Made 1',
    image: 'https://cdn.pixabay.com/photo/2019/01/21/15/04/cake-3946227_640.jpg',
    likes: 0
  },
  {
    title: 'Post 2',
    text: 'Strawberrycake 2',
    image: 'https://cdn.pixabay.com/photo/2025/08/07/13/19/ai-generated-9760971_640.png',
    likes: 0
  },
  {
    title: 'Post 3',
    text: 'Cake Baker Dessert Gourmet 3',
    image: 'https://cdn.pixabay.com/photo/2017/08/31/09/20/cake-baker-2699914_640.jpg',
    likes: 0
  },
  {
    title: 'Post 4',
    text: 'Vanilla Cake Flavors 4',
    image: 'https://cdn.pixabay.com/photo/2025/07/08/13/42/ai-generated-9702735_640.png',
    likes: 0
  }
];

const output = document.querySelector('.output');

POSTS.forEach((post) => {
  output.innerHTML += `
    <div class="col">
      <div class="card mx-auto mb-3" style="width: 18rem;">
        <img src="${post.image}" class="card-img-top" alt="${post.title}">
        <div class="card-body">
          <h5 class="card-title">${post.title}</h5>
          <p class="card-text">${post.text}</p>
          <a href="#" class="btn btn-primary">like</a>
        </div>
      </div>
    </div>
  `;
});


