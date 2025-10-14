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

    // Add to cart buttons
    const addToCartButtons = document.querySelectorAll('.btn-cart');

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
      const animatedElements = document.querySelectorAll('.animate-on-scroll');
      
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