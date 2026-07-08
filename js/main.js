// Modern Cafe Food DB, Direct Order Checkout Modal and State Manager

const FOOD_DATABASE = [
  // COFFEE
  { id: 1, name: "Signature Espresso", category: "Coffee", price: 120.00, rating: 4.8, reviewsCount: 124, image: "https://images.unsplash.com/photo-151097252790b-af4f90267301?q=80&w=600&auto=format&fit=crop", available: true, tag: "Best Seller", desc: "Rich and bold single-origin espresso shot, sweetened naturally with caramelized notes." },
  { id: 2, name: "Creamy Cappuccino", category: "Coffee", price: 150.00, rating: 4.7, reviewsCount: 310, image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=600&auto=format&fit=crop", available: true, tag: "Popular", desc: "Balanced espresso poured with thick microfoam and topped with fine organic cinnamon dust." },
  { id: 3, name: "Chilled Vanilla Latte", category: "Coffee", price: 180.00, rating: 4.9, reviewsCount: 215, image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop", available: true, tag: "Signature", desc: "Cold brewed espresso mix layered with textured vanilla bean sweetener and chilled milk." },

  // TEA
  { id: 4, name: "Organic Matcha Latte", category: "Tea", price: 190.00, rating: 4.6, reviewsCount: 88, image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=600&auto=format&fit=crop", available: true, tag: "Healthy", desc: "Vibrant stone-ground Japanese matcha whisked with oat milk and honey." },
  { id: 5, name: "Golden Chamomile Tea", category: "Tea", price: 110.00, rating: 4.5, reviewsCount: 46, image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=600&auto=format&fit=crop", available: true, tag: "Calming", desc: "Whole chamomile flowers steeped and infused with refreshing lemongrass extracts." },
  { id: 6, name: "Masala Chai Brew", category: "Tea", price: 90.00, rating: 4.8, reviewsCount: 198, image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=600&auto=format&fit=crop", available: true, tag: "Traditional", desc: "Classic black tea brewed with rich cardamoms, cloves, ginger root, and full cream milk." },

  // PIZZA
  { id: 7, name: "Wood-Fired Margherita", category: "Pizza", price: 349.00, rating: 4.7, reviewsCount: 142, image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=600&auto=format&fit=crop", available: true, tag: "Classic", desc: "Sourdough crust, fresh buffalo mozzarella, crushed Roma tomatoes, olive oil, and sweet basil leaves." },
  { id: 8, name: "Spicy Pepperoni Feast", category: "Pizza", price: 449.00, rating: 4.9, reviewsCount: 275, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=600&auto=format&fit=crop", available: true, tag: "Specials", desc: "Loaded double layers of cured spicy pepperoni coins, aged block mozzarella, and oregano seasoning." },
  { id: 9, name: "Garden Supreme Pizza", category: "Pizza", price: 399.00, rating: 4.4, reviewsCount: 92, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop", available: true, tag: "Vegetarian", desc: "Stone sliced pizza topped with bell peppers, olives, button mushrooms, baby corn, and red onions." },

  // BURGER
  { id: 10, name: "Heritage Beef Burger", category: "Burger", price: 199.00, rating: 4.8, reviewsCount: 380, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop", available: true, tag: "Must Try", desc: "Grilled Angus beef patty, sharp cheddar cheese, caramelized onions, artisan brioche bun." },
  { id: 11, name: "Crispy Sriracha Chicken", category: "Burger", price: 229.00, rating: 4.6, reviewsCount: 195, image: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?q=80&w=600&auto=format&fit=crop", available: true, tag: "Spicy", desc: "Crispy buttermilk-fried chicken breast, sweet coleslaw, and fiery house sriracha aioli." },
  { id: 12, name: "Guacamole Green Burger", category: "Burger", price: 179.00, rating: 4.5, reviewsCount: 110, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop", available: false, tag: "Sold Out", desc: "Wholesome gluten-free quinoa-sweet potato patty, smashed fresh avocado mash, and baby kale." },

  // SANDWICH
  { id: 13, name: "Ultimate Club Toast", category: "Sandwich", price: 149.00, rating: 4.5, reviewsCount: 75, image: "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?q=80&w=600&auto=format&fit=crop", available: true, tag: "Lunch Favorite", desc: "Triple layered toasted sourdough bread loaded with turkey, crisp bacon, tomatoes, and leaf lettuce." },
  { id: 14, name: "Classic Artisan Grilled Cheese", category: "Sandwich", price: 129.00, rating: 4.7, reviewsCount: 154, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=600&auto=format&fit=crop", available: true, tag: "Comfort Food", desc: "Sourdough pan-toasted with a gooey blend of cheddar, Swiss, and fontina cheese." },
  { id: 15, name: "Pesto Avocado Toast", category: "Sandwich", price: 169.00, rating: 4.6, reviewsCount: 220, image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?q=80&w=600&auto=format&fit=crop", available: true, tag: "Brunch Special", desc: "Thick multigrain bread topped with fresh avocado mash, cherry tomatoes, and basil pesto drizzle." },

  // PASTA
  { id: 16, name: "Pesto Penne Caprese", category: "Pasta", price: 249.00, rating: 4.4, reviewsCount: 81, image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=600&auto=format&fit=crop", available: true, tag: "Fresh", desc: "Penne tossed in fragrant sweet basil pesto sauce, layered with mozzarella spheres and roasted nuts." },
  { id: 17, name: "White Sauce Fettuccine", category: "Pasta", price: 279.00, rating: 4.7, reviewsCount: 189, image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=600&auto=format&fit=crop", available: true, tag: "Rich Taste", desc: "Fettuccine pasta folded into double cream parmesan alfredo base with fresh herbs." },
  { id: 18, name: "Spaghetti Bolognese", category: "Pasta", price: 299.00, rating: 4.8, reviewsCount: 210, image: "https://images.unsplash.com/photo-1598866539377-f9d2d0c5a7bb?q=80&w=600&auto=format&fit=crop", available: true, tag: "Traditional", desc: "Classic spaghetti with slowly simmered beef ragout sauce, ground herbs, and freshly shaved parmesan." },

  // CAKE
  { id: 19, name: "Fudge Chocolate Truffle", category: "Cake", price: 149.00, rating: 4.9, reviewsCount: 420, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop", available: true, tag: "Indulgent", desc: "Decadent dark chocolate layers iced with bittersweet fudge and chocolate ganache shavings." },
  { id: 20, name: "Velvety Red Velvet Slice", category: "Cake", price: 129.00, rating: 4.6, reviewsCount: 145, image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd324?q=80&w=600&auto=format&fit=crop", available: true, tag: "Popular", desc: "Crimson cocoa cake slices dressed in a velvety, sweet and tart cream cheese frosting." },
  { id: 21, name: "Salted Caramel Cheesecake", category: "Cake", price: 169.00, rating: 4.8, reviewsCount: 168, image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=600&auto=format&fit=crop", available: true, tag: "Premium", desc: "New York baked cheesecake topped with flaky sea salt and homemade gooey caramel splash." },

  // DESSERTS
  { id: 22, name: "Espresso Tiramisu Bowl", category: "Desserts", price: 199.00, rating: 4.9, reviewsCount: 290, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=600&auto=format&fit=crop", available: true, tag: "Chef's Special", desc: "Espresso soaked ladyfingers layered with soft sweetened whipped mascarpone cheese and rich cocoa." },
  { id: 23, name: "Chocolate Fondant Lava", category: "Desserts", price: 179.00, rating: 4.7, reviewsCount: 232, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop", available: true, tag: "Warm", desc: "Mini chocolate cake baked to order, revealing a molten, bubbling warm chocolate liquid core." },
  { id: 24, name: "Rainbow Macaron Box", category: "Desserts", price: 249.00, rating: 4.5, reviewsCount: 112, image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=600&auto=format&fit=crop", available: true, tag: "Gift", desc: "Assorted box of six delicate almond meringue macarons: Pistachio, Raspberry, Lemon, Vanilla, Coconut, Coffee." },

  // SNACKS
  { id: 25, name: "Salted Potato Wedges", category: "Snacks", price: 99.00, rating: 4.5, reviewsCount: 178, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=600&auto=format&fit=crop", available: true, tag: "Crispy", desc: "House-cut red skin potato wedges baked and seasoned with garlic herb sea salt." },
  { id: 26, name: "Nacho Fiesta Skillet", category: "Snacks", price: 189.00, rating: 4.6, reviewsCount: 140, image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?q=80&w=600&auto=format&fit=crop", available: true, tag: "Sharing", desc: "Crisp yellow tortilla chips piled high with melted cheddar, black beans, jalapenos, and sour cream." },
  { id: 27, name: "Garlic Butter Baguette", category: "Snacks", price: 129.00, rating: 4.8, reviewsCount: 280, image: "https://images.unsplash.com/photo-1573140247614-25e24b7a13d7?q=80&w=600&auto=format&fit=crop", available: true, tag: "Popular", desc: "Warm stone-baked French baguette smeared inside with compound fresh parsley garlic butter." },

  // COLD DRINKS
  { id: 28, name: "Peach Green Iced Tea", category: "Cold Drinks", price: 149.00, rating: 4.6, reviewsCount: 145, image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?q=80&w=600&auto=format&fit=crop", available: true, tag: "Refresh", desc: "Iced organic green tea shaken vigorously with ripe peach nectar and mint leaves." },
  { id: 29, name: "Salted Caramel Cold Brew", category: "Cold Drinks", price: 189.00, rating: 4.8, reviewsCount: 310, image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?q=80&w=600&auto=format&fit=crop", available: true, tag: "Favorite", desc: "Slow steeped cold brew topped with salted caramel cream cold foam and biscuit crumbs." },
  { id: 30, name: "Berries and Beet Smoothie", category: "Cold Drinks", price: 199.00, rating: 4.5, reviewsCount: 79, image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=600&auto=format&fit=crop", available: true, tag: "Pure", desc: "Superfood blend of blueberries, strawberries, apple juice, honey, and fresh beetroot purée." }
];

const REVIEWS_DATA = [
  { name: "Jessica Sharma", role: "Coffee Critic", rating: 5, text: "The Signature Espresso is easily the best I've tasted in town. The online ordering process was super slick and delivery took barely 15 minutes! The coffee arrived piping hot as if I were sitting page side.", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop" },
  { name: "Amit Khanna", role: "Local Guide", rating: 5, text: "Their sourdough wood-fired pizza and Masala Chai brew have become my go-to weekend combo. A premium ordering dashboard with responsive screens that work perfectly on my phone when I'm on the run.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop" },
  { name: "Sarah K.", role: "Regular Customer", rating: 4, text: "Love the customized options for sugar and milk alternatives. The red velvet slices here are extremely fresh. Always friendly customer service and highly recommended admin workflows for tracking order statuses.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop" },
  { name: "Satish Tanwar", role: "Founder & Owner", rating: 5, text: "Welcome to The Comfort Corner Cafe. We serve premium organic brews, hand-made pizzas, and delightful snacks. Quality is our topmost focus.", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop" }
];

const CATEGORIES = [
  { name: "Coffee", icon: "bi-cup-hot" },
  { name: "Tea", icon: "bi-moisture" },
  { name: "Pizza", icon: "bi-disc" },
  { name: "Burger", icon: "bi-egg-fried" },
  { name: "Sandwich", icon: "bi-grid-1x2" },
  { name: "Pasta", icon: "bi-distribute-vertical" },
  { name: "Cake", icon: "bi-cake2" },
  { name: "Desserts", icon: "bi-brightness-high" },
  { name: "Snacks", icon: "bi-basket" },
  { name: "Cold Drinks", icon: "bi-cup-straw" }
];

// LocalStorage Databases Initialization
function initializeDatabase() {
  localStorage.setItem("food_db", JSON.stringify(FOOD_DATABASE));
  localStorage.setItem("reviews_db", JSON.stringify(REVIEWS_DATA));
  
  if (!localStorage.getItem("active_user")) {
    localStorage.setItem("active_user", null);
  }
  
  // Set Indian Addresses based on Indore road, Depalpur
  localStorage.setItem("addresses", JSON.stringify([
    { id: 1, name: "Home", street: "Indore Road", city: "Depalpur, Madhya Pradesh", zip: "453115", phone: "6263053446", isDefault: true },
    { id: 2, name: "Office", street: "AB Road, Vijay Nagar", city: "Indore, Madhya Pradesh", zip: "452010", phone: "6263053446", isDefault: false }
  ]));

  localStorage.setItem("orders", JSON.stringify([
    {
      orderId: "CAF-8930",
      date: "2026-07-05T14:32:00+05:30",
      items: [
        { id: 2, name: "Creamy Cappuccino", price: 150.00, quantity: 2 }
      ],
      subtotal: 300.00,
      tax: 15.00,
      delivery: 40.00,
      total: 355.00,
      status: "Delivered",
      payment: "Card",
      address: "Indore Road, Depalpur, Madhya Pradesh"
    },
    {
      orderId: "CAF-1049",
      date: "2026-07-07T09:15:00+05:30",
      items: [
        { id: 6, name: "Masala Chai Brew", price: 90.00, quantity: 2 }
      ],
      subtotal: 180.00,
      tax: 9.00,
      delivery: 40.00,
      total: 229.00,
      status: "Preparing",
      payment: "UPI",
      address: "AB Road, Vijay Nagar, Indore, Madhya Pradesh"
    }
  ]));

  if (!localStorage.getItem("users")) {
    localStorage.setItem("users", JSON.stringify([
      { fullName: "Test User", email: "user@example.com", phone: "6263053446", password: "password123" },
      { fullName: "Satish Tanwar", email: "admin@example.com", phone: "6263053446", password: "adminpassword" }
    ]));
  }
}

// Check logins and setup common user details on load
document.addEventListener("DOMContentLoaded", () => {
  initializeDatabase();
  stickyNavbarSetup();
  setupUserAuthMenu();
  setupModalGeolocation();
});

// Scroll Listener for Sticky Navbar
function stickyNavbarSetup() {
  const navbar = document.querySelector(".navbar-custom");
  if (navbar) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    }
  }
}

// Renders profile dropdown or Login/Signup buttons in the Navbar
function setupUserAuthMenu() {
  const authContainer = document.getElementById("navAuthSection");
  if (!authContainer) return;

  const activeUser = JSON.parse(localStorage.getItem("active_user"));

  if (activeUser) {
    const isClickAdmin = activeUser.email === "admin@example.com";
    authContainer.innerHTML = `
      <div class="dropdown">
        <a class="btn btn-outline-coffee dropdown-toggle d-flex align-items-center" href="#" role="button" id="userMenuDropdown" data-bs-toggle="dropdown" aria-expanded="false">
          <i class="bi bi-person-circle me-2"></i> ${activeUser.fullName.split(' ')[0]}
        </a>
        <ul class="dropdown-menu dropdown-menu-end shadow-sm border-0 mt-2" aria-labelledby="userMenuDropdown">
          <li><a class="dropdown-item py-2" href="profile.html"><i class="bi bi-person me-2"></i> My Profile</a></li>
          <li><a class="dropdown-item py-2" href="history.html"><i class="bi bi-clock-history me-2"></i> Order History</a></li>
          ${isClickAdmin ? '<li><hr class="dropdown-divider"></li><li><a class="dropdown-item py-2 text-danger" href="admin.html"><i class="bi bi-shield-lock me-2"></i> Admin Panel</a></li>' : ''}
          <li><hr class="dropdown-divider"></li>
          <li><a class="dropdown-item py-2" href="#" id="authSignOutBtn"><i class="bi bi-box-arrow-right me-2"></i> Logout</a></li>
        </ul>
      </div>
    `;

    document.getElementById("authSignOutBtn").addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.setItem("active_user", null);
      window.location.href = "index.html";
    });
  } else {
    authContainer.innerHTML = `
      <a href="login.html" class="btn btn-outline-coffee me-2">Login</a>
      <a href="register.html" class="btn btn-coffee">Register</a>
    `;
  }
}

// ================= DYNAMIC DIRECT ORDER MODAL FUNCTIONALITY =================

let currentOrderProduct = null;

window.openDirectOrderModal = function(productId) {
  const activeUser = JSON.parse(localStorage.getItem("active_user"));
  if (!activeUser) {
    alert("Please log in first to place your order.");
    window.location.href = "login.html";
    return;
  }

  const db = JSON.parse(localStorage.getItem("food_db") || "[]");
  currentOrderProduct = db.find(f => f.id === productId);

  if (!currentOrderProduct) return;
  if (!currentOrderProduct.available) {
    alert("This dish is currently out of stock!");
    return;
  }

  // Populate Modal Fields
  document.getElementById("modalFoodImg").src = currentOrderProduct.image;
  document.getElementById("modalFoodName").textContent = currentOrderProduct.name;
  document.getElementById("modalFoodCategory").textContent = currentOrderProduct.category;
  document.getElementById("modalFoodPrice").textContent = `₹${currentOrderProduct.price.toFixed(2)}`;
  
  // Set default form values from user details
  document.getElementById("modalName").value = activeUser.fullName;
  document.getElementById("modalPhone").value = activeUser.phone || "";
  
  // Try loading default address if exists
  const addresses = JSON.parse(localStorage.getItem("addresses") || "[]");
  const defAddr = addresses.find(a => a.isDefault) || addresses[0];
  if (defAddr) {
    document.getElementById("modalLocation").value = `${defAddr.street}, ${defAddr.city}`;
  } else {
    document.getElementById("modalLocation").value = "";
  }

  // Reset Quantity
  document.getElementById("modalQty").value = "1";

  // Reset Payment selection
  document.getElementById("mPayCod").checked = true;
  document.getElementById("modalCardInputs").classList.add("d-none");
  document.getElementById("modalUpiInputs").classList.add("d-none");

  // Perform Initial calculation
  recalculateDirectOrderCosts();

  // Show bootstrap modal
  const orderModal = new bootstrap.Modal(document.getElementById("directOrderModal"));
  orderModal.show();
}

function recalculateDirectOrderCosts() {
  if (!currentOrderProduct) return;

  const qty = parseInt(document.getElementById("modalQty").value) || 1;
  const price = currentOrderProduct.price;

  const subtotal = price * qty;
  const tax = subtotal * 0.05; // 5% GST
  const delivery = 40.00; // Flat delivery charges ₹40
  const total = subtotal + tax + delivery;

  document.getElementById("modalSubtotal").textContent = `₹${subtotal.toFixed(2)}`;
  document.getElementById("modalTax").textContent = `₹${tax.toFixed(2)}`;
  document.getElementById("modalDelivery").textContent = `₹${delivery.toFixed(2)}`;
  document.getElementById("modalTotal").textContent = `₹${total.toFixed(2)}`;
}

// Bind modal quantity selectors & calculations
document.addEventListener("DOMContentLoaded", () => {
  const qtyInput = document.getElementById("modalQty");
  const qtyMinus = document.getElementById("modalQtyMinus");
  const qtyPlus = document.getElementById("modalQtyPlus");

  if (qtyInput && qtyMinus && qtyPlus) {
    qtyMinus.addEventListener("click", () => {
      let val = parseInt(qtyInput.value) || 1;
      if (val > 1) {
        qtyInput.value = val - 1;
        recalculateDirectOrderCosts();
      }
    });

    qtyPlus.addEventListener("click", () => {
      let val = parseInt(qtyInput.value) || 1;
      qtyInput.value = val + 1;
      recalculateDirectOrderCosts();
    });
  }

  // Bind payment radio toggles inside modal
  const modalPaymentRadios = document.querySelectorAll(".modal-payment-radio");
  modalPaymentRadios.forEach(radio => {
    radio.addEventListener("change", function() {
      const cardInputs = document.getElementById("modalCardInputs");
      const upiInputs = document.getElementById("modalUpiInputs");
      
      if (this.value === "Card") {
        cardInputs.classList.remove("d-none");
        upiInputs.classList.add("d-none");
        setDirectOrderRequired("card", true);
        setDirectOrderRequired("upi", false);
      } else if (this.value === "UPI") {
        cardInputs.classList.add("d-none");
        upiInputs.classList.remove("d-none");
        setDirectOrderRequired("card", false);
        setDirectOrderRequired("upi", true);
      } else {
        cardInputs.classList.add("d-none");
        upiInputs.classList.add("d-none");
        setDirectOrderRequired("card", false);
        setDirectOrderRequired("upi", false);
      }
    });
  });

  function setDirectOrderRequired(type, status) {
    if (type === "card") {
      document.getElementById("mCardName").required = status;
      document.getElementById("mCardNumber").required = status;
      document.getElementById("mCardExpiry").required = status;
      document.getElementById("mCardCvv").required = status;
    } else if (type === "upi") {
      document.getElementById("mUpiVpa").required = status;
    }
  }

  // Handle direct order form submission
  const directOrderForm = document.getElementById("directOrderForm");
  if (directOrderForm) {
    directOrderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!currentOrderProduct) return;

      const qty = parseInt(document.getElementById("modalQty").value) || 1;
      const deliveryAddress = document.getElementById("modalLocation").value.trim();
      const contactPhone = document.getElementById("modalPhone").value.trim();
      const contactName = document.getElementById("modalName").value.trim();
      const paymentMode = document.querySelector('input[name="modalPaymentOption"]:checked').value;

      // Calculations
      const subtotal = currentOrderProduct.price * qty;
      const tax = subtotal * 0.05;
      const delivery = 40.00;
      const total = subtotal + tax + delivery;

      // 1. Build order details
      const rnd = Math.floor(1000 + Math.random() * 9000);
      const orderId = `CAF-${rnd}`;

      const newOrder = {
        orderId,
        date: new Date().toISOString(),
        items: [
          {
            id: currentOrderProduct.id,
            name: currentOrderProduct.name,
            category: currentOrderProduct.category,
            price: currentOrderProduct.price,
            image: currentOrderProduct.image,
            quantity: qty
          }
        ],
        subtotal: parseFloat(subtotal.toFixed(2)),
        tax: parseFloat(tax.toFixed(2)),
        delivery: parseFloat(delivery.toFixed(2)),
        total: parseFloat(total.toFixed(2)),
        status: "Pending",
        payment: paymentMode,
        address: deliveryAddress
      };

      // 2. Save to orders history
      const orders = JSON.parse(localStorage.getItem("orders") || "[]");
      orders.unshift(newOrder);
      localStorage.setItem("orders", JSON.stringify(orders));

      // 3. Hide Direct Order Modal
      const orderModalEl = document.getElementById("directOrderModal");
      const orderModal = bootstrap.Modal.getInstance(orderModalEl);
      if (orderModal) orderModal.hide();

      // 4. Trigger Success notification & Modal
      document.getElementById("successOrderId").textContent = orderId;
      const successModal = new bootstrap.Modal(document.getElementById("orderSuccessModal"));
      successModal.show();
    });
  }
});

// Setup GPS location detector
function setupModalGeolocation() {
  const gpsBtn = document.getElementById("modalGpsBtn");
  if (!gpsBtn) return;

  gpsBtn.addEventListener("click", () => {
    gpsBtn.classList.add("loading");
    gpsBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span> Detecting...`;

    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      resetGpsButton();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude.toFixed(6);
        const lon = position.coords.longitude.toFixed(6);
        document.getElementById("modalLocation").value = `Latitude: ${lat}, Longitude: ${lon} (Verified via GPS Location)`;
        resetGpsButton();
      },
      (error) => {
        let msg = "Unable to fetch location.";
        if (error.code === error.PERMISSION_DENIED) {
          msg = "Location request denied by user. Please type location details manually.";
        }
        alert(msg);
        resetGpsButton();
      },
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
    );
  });

  function resetGpsButton() {
    gpsBtn.classList.remove("loading");
    gpsBtn.innerHTML = `<i class="bi bi-geo-alt-fill me-1"></i> Detect Location`;
  }
}
