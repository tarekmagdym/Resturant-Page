const links = document.querySelectorAll('.navbar a');
links.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault(); 
        links.forEach(l => l.classList.remove('active')); 
        this.classList.add('active'); 
    });
});

const linkssss = document.querySelectorAll('.list-f a');
linkssss.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault(); 
        linkssss.forEach(l => l.classList.remove('active-3')); 
        this.classList.add('active-3'); 
    });
});


const swiper = new Swiper('.mySwiper', {
  loop: true,
  loopAdditionalSlides: 0,

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints: {
    0: {
      slidesPerView: 1,
      slidesPerGroup: 1,
    },
    768: {
      slidesPerView: 2,
      slidesPerGroup: 1,
    },
    992: {
      slidesPerView: Math.min(4, document.querySelectorAll('.swiper-slide').length),
      slidesPerGroup: 1,
    }
  }
});


const listItems = document.querySelectorAll('.bot-lest li');

  listItems.forEach(item => {
    item.addEventListener('click', function () {
      document.querySelectorAll('.bot-lest li').forEach(li => {
        li.classList.remove('active-1');
        const link = li.querySelector('a');
        if (link) link.classList.remove('active-2');
      });

      this.classList.add('active-1');
      const link = this.querySelector('a');
      if (link) link.classList.add('active-2');
    });
  });

document.querySelector('.home-lin').addEventListener('click', () => {
    document.querySelector('.home-content').style.display = 'block';
    document.querySelector('.home-content-2').style.display = 'block';
    document.querySelector('.menu-content').style.display = 'none';
    document.getElementById('home').style.cssText =`
    background-image: url(home/home.png);
    height: 100vh;
    `;
});
document.querySelector('.menu-lin').addEventListener('click', () => {
    document.querySelector('.home-content').style.display = 'none';

    document.getElementById('home').style.cssText =`

    background-image: url(menu/Back-1.png);
    height:70vh;    
    `;
    document.querySelector('.home-content-2').style.display = 'none';
    document.querySelector('.menu-content').style.display = 'block';
});
