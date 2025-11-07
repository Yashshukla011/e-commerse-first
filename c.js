const bar = document.getElementById('bar');
const nav = document.getElementById('navbar');
const close = document.getElementById('close'); // make sure you have an element with id="close"

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    });
}

if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    });
}

// Only keep one toggleSidebar function
function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("active");
}
document.body.style.backgroundColor = "white";
 function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("active");
  }
    function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("active");
  }

//   // 👇 Jab bhi koi sidebar link par click kare → sidebar hat jaye
  document.querySelectorAll("#sidebar a").forEach(link => {
    link.addEventListener("click", () => {
      document.getElementById("sidebar").classList.remove("active");
    });
  });


    const sidebar = document.getElementById("sidebar");
  const openBtn = document.getElementById("openBtn");
  const closeBtn = document.getElementById("closeBtn");

  // Open Sidebar
  openBtn.addEventListener("click", () => {
    sidebar.classList.add("active");
  });

  
  closeBtn.addEventListener("click", () => {
    sidebar.classList.remove("active");
  });
function openPopup(title, desc) {
    document.getElementById('popup-title').innerText = title;
    document.getElementById('popup-desc').innerText = desc;
    document.getElementById('popup').style.display = 'flex';
  }

  function closePopup() {
    document.getElementById('popup').style.display = 'none';
  }
  function openModal(title, desc, price, img, extra) {
      document.getElementById("modalTitle").innerText = title;
      document.getElementById("modalDesc").innerText = desc;
      document.getElementById("modalPrice").innerText = price;
      document.getElementById("modalImg").src = img;
      document.getElementById("modalExtra").innerText = extra;
      document.getElementById("productModal").style.display = "block";
    }
         let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price, img) {
  cart.push({ name, price, img });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart!");
}



    function closeModal() {
      document.getElementById("productModal").style.display = "none";
    }

    window.onclick = function(event) {
      if (event.target == document.getElementById("productModal")) {
        closeModal();
      }
    }
    
    function openModal(title, desc, price, img) {
      document.getElementById("modalTitle").innerText = title;
      document.getElementById("modalDesc").innerText = desc;
      document.getElementById("modalPrice").innerText = price;
      document.getElementById("modalImg").src = img;
      document.getElementById("productModal").style.display = "block";
    }

    function closeModal() {
      document.getElementById("productModal").style.display = "none";
    }

    // close modal if user clicks outside
    window.onclick = function(event) {
      if (event.target == document.getElementById("productModal")) {
        closeModal();
      }
    }
     function openPopup(title, desc) {
    document.getElementById('popup-title').innerText = title;
    document.getElementById('popup-desc').innerText = desc;
    document.getElementById('popup').style.display = 'flex';
  }

  // function closePopup() {
  //   document.getElementById('popup').style.display = 'none';
  // }
  // function openModal(){
  //   document.getElementById("shopModal").style.display = "flex";
  // }
  // function closeModal(){
  //   document.getElementById("shopModal").style.display = "none";
  // }
  
  function searchProducts() {
  let input = document.getElementById('searchBox').value.toLowerCase();
  let products = document.querySelectorAll('.pro');
  products.forEach(p => {
    let name = p.innerText.toLowerCase();
    p.style.display = name.includes(input) ? 'block' : 'none';
  });
}
  function searchProducts() {
  let input = document.getElementById('searchBox').value.toLowerCase();
  let products = document.querySelectorAll('.pro');
  products.forEach(p => {
    let name = p.innerText.toLowerCase();
    p.style.display = name.includes(input) ? 'block' : 'none';
  });
}

function searchProducts() {
  let input = document.getElementById('searchInput');
  let filter = input.value.toLowerCase();
  let products = document.querySelectorAll('#product1 .pro');

  products.forEach(product => {
    let title = product.querySelector('h5').innerText.toLowerCase();
    if(title.includes(filter)) {
      product.style.display = ''; // show
    } else {
      product.style.display = 'none'; // hide
    }
  });
}
document.getElementById('searchInput').addEventListener('input', function() {
  let filter = this.value.toLowerCase();
  let products = document.querySelectorAll('#product1 .pro');

  products.forEach(product => {

    let text = product.textContent.toLowerCase();
    if(text.includes(filter)) {
      product.style.display = '';
    } else {
      product.style.display = 'none';
    }
  });
});
// document.addEventListener('DOMContentLoaded', function() {
//   const searchInput = document.getElementById('searchInput');
//   const products = document.querySelectorAll('#product1 .pro');

//   searchInput.addEventListener('input', function() {
//     let filter = this.value.toLowerCase();

//     products.forEach(product => {
//       let text = product.textContent.toLowerCase();
//       if (text.includes(filter)) {
//         product.style.display = '';
//       } else {
//         product.style.display = 'none';
//       }
//     });
//   });
// });

//yash//
///yash