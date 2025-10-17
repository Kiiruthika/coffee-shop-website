  // Create animated coffee beans background
    function createCoffeeBeans() {
      const container = document.getElementById('coffeeBeansContainer');
      const beanCount = 15;
      
      for (let i = 0; i < beanCount; i++) {
        const bean = document.createElement('div');
        bean.className = 'coffee-bean';
        
        // Random position and animation delay
        const left = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = 15 + Math.random() * 10;
        
        bean.style.left = `${left}vw`;
        bean.style.animationDelay = `${delay}s`;
        bean.style.animationDuration = `${duration}s`;
        
        container.appendChild(bean);
      }
    }

    // Cart functionality
    let cart = [];
    const cartIcon = document.getElementById('cartIcon');
    const cartCount = document.getElementById('cartCount');
    const cartModal = document.getElementById('cartModal');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCart = document.getElementById('closeCart');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const toast = document.getElementById('toast');

    // Sign In functionality
    const signInBtn = document.getElementById('signInBtn');
    const signinModal = document.getElementById('signinModal');
    const signinOverlay = document.getElementById('signinOverlay');
    const closeSignin = document.getElementById('closeSignin');
    const signinForm = document.getElementById('signinForm');

    // Order Online functionality
    const orderOnlineBtn = document.getElementById('orderOnlineBtn');
    const orderModal = document.getElementById('orderModal');
    const orderOverlay = document.getElementById('orderOverlay');
    const closeOrder = document.getElementById('closeOrder');
    const orderForm = document.getElementById('orderForm');

    // Open sign in modal
    signInBtn.addEventListener('click', (e) => {
      e.preventDefault();
      signinModal.classList.add('active');
      signinOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    // Close sign in modal
    closeSignin.addEventListener('click', () => {
      signinModal.classList.remove('active');
      signinOverlay.classList.remove('active');
      document.body.style.overflow = 'auto';
    });

    // Close sign in when clicking overlay
    signinOverlay.addEventListener('click', () => {
      signinModal.classList.remove('active');
      signinOverlay.classList.remove('active');
      document.body.style.overflow = 'auto';
    });

    // Sign in form submission
    signinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get form values
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const remember = document.getElementById('remember').checked;
      
      // In a real application, you would send this data to a server
      console.log('Sign in attempt:', { email, password, remember });
      
      // Simple validation
      if (email && password) {
        showToast('Sign in successful!');
        // Close modal after successful sign in
        setTimeout(() => {
          signinModal.classList.remove('active');
          signinOverlay.classList.remove('active');
          document.body.style.overflow = 'auto';
        }, 1500);
      } else {
        showToast('Please fill in all required fields.');
      }
    });

    // Social login buttons
    document.querySelectorAll('.social-btn').forEach(button => {
      button.addEventListener('click', function() {
        const platform = this.querySelector('span').textContent;
        showToast(`Sign in with ${platform} would be implemented here.`);
      });
    });

    // Open order online modal
    orderOnlineBtn.addEventListener('click', (e) => {
      e.preventDefault();
      orderModal.classList.add('active');
      orderOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    // Close order online modal
    closeOrder.addEventListener('click', () => {
      orderModal.classList.remove('active');
      orderOverlay.classList.remove('active');
      document.body.style.overflow = 'auto';
    });

    // Close order online when clicking overlay
    orderOverlay.addEventListener('click', () => {
      orderModal.classList.remove('active');
      orderOverlay.classList.remove('active');
      document.body.style.overflow = 'auto';
    });

    // Order form submission
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get form values
      const name = document.getElementById('name').value;
      const email = document.getElementById('orderEmail').value;
      const phone = document.getElementById('phone').value;
      const address = document.getElementById('address').value;
      const city = document.getElementById('city').value;
      const zip = document.getElementById('zip').value;
      const delivery = document.getElementById('delivery').value;
      
      // In a real application, you would send this data to a server
      console.log('Order placed:', { name, email, phone, address, city, zip, delivery });
      
      // Simple validation
      if (name && email && phone && address && city && zip && delivery) {
        showToast('Order placed successfully! You will receive a confirmation email shortly.');
        // Close modal after successful order
        setTimeout(() => {
          orderModal.classList.remove('active');
          orderOverlay.classList.remove('active');
          document.body.style.overflow = 'auto';
        }, 2000);
      } else {
        showToast('Please fill in all required fields.');
      }
    });

    // Open cart modal
    cartIcon.addEventListener('click', () => {
      cartModal.classList.add('active');
      cartOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    // Close cart modal
    closeCart.addEventListener('click', () => {
      cartModal.classList.remove('active');
      cartOverlay.classList.remove('active');
      document.body.style.overflow = 'auto';
    });

    // Close cart when clicking overlay
    cartOverlay.addEventListener('click', () => {
      cartModal.classList.remove('active');
      cartOverlay.classList.remove('active');
      document.body.style.overflow = 'auto';
    });

    // Add to cart buttons
    const addToCartButtons = document.querySelectorAll('.btn-cart');

    // Add to cart functionality
    addToCartButtons.forEach(button => {
      button.addEventListener('click', () => {
        const id = button.getAttribute('data-id');
        const name = button.getAttribute('data-name');
        const price = parseFloat(button.getAttribute('data-price'));
        const image = button.getAttribute('data-image');

        // Check if item already exists in cart
        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          cart.push({
            id,
            name,
            price,
            image,
            quantity: 1
          });
        }

        updateCart();
        showToast(`${name} added to cart!`);
      });
    });

    // Update cart UI
    function updateCart() {
      // Update cart count
      const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
      cartCount.textContent = totalItems;

      // Update cart items
      cartItems.innerHTML = '';

      if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        cartTotal.textContent = '$0.00';
        return;
      }

      let total = 0;

      cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
          <div class="cart-item-img">
            <img src="${item.image}" alt="${item.name}">
          </div>
          <div class="cart-item-details">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            <div class="cart-item-quantity">
              <button class="quantity-btn decrease" data-id="${item.id}">-</button>
              <span class="quantity-value">${item.quantity}</span>
              <button class="quantity-btn increase" data-id="${item.id}">+</button>
              <button class="remove-item" data-id="${item.id}">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        `;

        cartItems.appendChild(cartItem);
      });

      // Update total
      cartTotal.textContent = `$${total.toFixed(2)}`;

      // Add event listeners to quantity buttons
      document.querySelectorAll('.decrease').forEach(button => {
        button.addEventListener('click', () => {
          const id = button.getAttribute('data-id');
          decreaseQuantity(id);
        });
      });

      document.querySelectorAll('.increase').forEach(button => {
        button.addEventListener('click', () => {
          const id = button.getAttribute('data-id');
          increaseQuantity(id);
        });
      });

      document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', () => {
          const id = button.getAttribute('data-id');
          removeItem(id);
        });
      });
    }

    // Quantity functions
    function increaseQuantity(id) {
      const item = cart.find(item => item.id === id);
      if (item) {
        item.quantity += 1;
        updateCart();
      }
    }

    function decreaseQuantity(id) {
      const item = cart.find(item => item.id === id);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          removeItem(id);
          return;
        }
        updateCart();
      }
    }

    function removeItem(id) {
      cart = cart.filter(item => item.id !== id);
      updateCart();
      showToast('Item removed from cart');
    }

    // Toast notification
    function showToast(message) {
      toast.textContent = message;
      toast.classList.add('show');
      
      setTimeout(() => {
        toast.classList.remove('show');
      }, 3000);
    }

    // Scroll animation
    document.addEventListener('DOMContentLoaded', function() {
      // Create coffee beans background
      createCoffeeBeans();
      
      const animatedElements = document.querySelectorAll('.animate-on-scroll, .animate-on-scroll-left, .animate-on-scroll-right, .animate-on-scroll-zoom');
      
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
          }
        });
      }, {
        threshold: 0.1
      });
      
      animatedElements.forEach(element => {
        observer.observe(element);
      });
    });