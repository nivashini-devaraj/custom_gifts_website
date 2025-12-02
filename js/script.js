document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  // always safe to run
  initCommon();

  // run page-specific JS only when needed
  if (page === "home") initHome();
  if (page === "products") initProducts();
  if (page === "cart") initCart();
  if (page === "payment") initPayment();
  if (page === "myaccount") initMyAccount();
  if (page === "product-description") initProductDescription();
  if (page ==="personal-category") initCategory();
  if (page ==="category") initCategory();
});
	//Login using local storage
	
	// Desktop elements
	const registerBtnDesktop = document.getElementById("registerBtnDesktop");
	const userIconsDesktop = document.getElementById("userIconsDesktop");
	

	// Mobile elements
	const mobileRegister = document.getElementById("mobileRegister");
	const mobileUserIcons = document.getElementById("mobileUserIcons");
	
	// Update navbar view based on login state
	function updateNavbar() {
		const loggedIn = localStorage.getItem("loggedIn") === "true";

		// Desktop view
		if (registerBtnDesktop && userIconsDesktop) {
		registerBtnDesktop.classList.toggle("d-none", loggedIn);
		userIconsDesktop.classList.toggle("d-none", !loggedIn);
		}

		// Mobile view
		if (mobileRegister && mobileUserIcons) {
		mobileRegister.classList.toggle("d-none", loggedIn);
		mobileUserIcons.classList.toggle("d-none", !loggedIn);
		}
	}
function initCommon() {
  
	// Initialize on page load
	updateNavbar();

	// Listen for "Login" button inside modal
	const loginBtn = document.getElementById("loginBtn");
	if (loginBtn) {
		loginBtn.addEventListener("click", () => {
		localStorage.setItem("loggedIn", "true");
        updateNavbar();

        // Hide the register form
        const registerForm = document.querySelector(".registermodal");
        registerForm?.classList.add("d-none");

        // Show the success message
        const successMsg = document.querySelector(".login-successful-msg");
        successMsg?.classList.remove("d-none");

        // Automatically close modal after 1 second
        setTimeout(() => {
            const modal = bootstrap.Modal.getInstance(document.getElementById("registerModal"));
            modal?.hide();
        }, 1000);
		});
	}

	// Signup button 
	const signupBtn = document.getElementById("signup-btn");
	if (signupBtn) {
		signupBtn.addEventListener("click", () => {
		localStorage.setItem("loggedIn", "true");
		updateNavbar();	
		// Hide the register form
        const registerForm = document.querySelector(".loginmodal");
        registerForm?.classList.add("d-none");

        // Show the success message
        const successMsg = document.querySelector(".signup-successful-msg");
        successMsg?.classList.remove("d-none");

		  // Automatically close modal after 1 second
        setTimeout(() => {
            const modal = bootstrap.Modal.getInstance(document.getElementById("loginModal"));
            modal?.hide();
        }, 1000);
		});
	}


	

	// To fill input fields on focus
	document.querySelectorAll(".focus-fill").forEach(input => {
    
    input.addEventListener("focus", function () {
        this.value = this.dataset.fill;  
    });
	});

}

function initHome(){
	 //To toggle wishlist selection image
    const wishlistIcons = document.querySelectorAll(".wishlist-icon img");

    wishlistIcons.forEach((icon) => {
      icon.addEventListener("click", (event) => {
        event.stopPropagation();
        event.preventDefault();

        const isLiked = icon.dataset.state === "liked";

        icon.src = isLiked
          ? icon.dataset.unliked
          : icon.dataset.liked;

        icon.dataset.state = isLiked ? "unliked" : "liked";
      });
    });

	// To upload image and show preview
  	const custom_photo = document.getElementById('custom-photo');
	custom_photo.style.display = 'none';
	const upload_icon = document.getElementById('upload-icon');
	upload_icon.style.display = 'block';
	upload_icon.addEventListener('click', () => {
		upload_icon.style.display = 'none';
		custom_photo.style.display = 'block';
	});

	// To display submission message in customization modal
   	const customSubmitBtn = document.getElementById("custom-submit-btn");
	const customModalContent = document.getElementById("custom-modal-content");
	const submitSuccessfulMsg = document.getElementById("custom-update-success");
		customModalContent.style.display = "grid";
		submitSuccessfulMsg.style.display = "none";
	customSubmitBtn.addEventListener("click", () => {
		customModalContent.style.display = "none";
		submitSuccessfulMsg.style.display = "flex";
	});
		
}


function initPayment() {
  	// To fill input fields on focus
	document.querySelectorAll(".focus-fill").forEach(input => {
    
    input.addEventListener("focus", function () {
        this.value = this.dataset.fill;  
    });
	});

	// To handle payment completion
	const paymnet = document.getElementById("payment-complete");
	const paymentContainer = document.getElementById('payment-details-wrapper')
	const paymentSuccessfull = document.getElementById("payment-successfull");
	paymentContainer.style.display = "flex";
	paymentSuccessfull.style.display = "none";
	paymnet.addEventListener("click", () => {
		paymentContainer.style.display = "none";
		paymentSuccessfull.style.display = "flex";
		setInterval(() => {
			window.location.href = "ordercompleted.html";
		}, 1000);
	});
}

function initMyAccount() {


	const logoutBtnDesktop = document.getElementById("logoutBtnDesktop");

	document.querySelectorAll(".focus-fill").forEach(input => {
    
	input.addEventListener("focus", function () {
			this.value = this.dataset.fill;  
		});
	});

	// Logout buttons
	logoutBtnDesktop?.addEventListener("click", () => {
		
		localStorage.removeItem("loggedIn");
		updateNavbar();
		window.location.href = "index.html";
		 // show the register form
        const registerForm = document.querySelector(".registermodal");
        registerForm?.classList.remove("d-none");

        // hide the success message
        const successMsg = document.querySelector(".login-successful-msg");
        successMsg?.classList.add("d-none");

		
	});

}

function initProductDescription() {
	 //To toggle wishlist selection image
    const wishlistIcons = document.querySelectorAll(".wishlist-icon img");

    wishlistIcons.forEach((icon) => {
      icon.addEventListener("click", (event) => {
        event.stopPropagation();
        event.preventDefault();

        const isLiked = icon.dataset.state === "liked";

        icon.src = isLiked
          ? icon.dataset.unliked
          : icon.dataset.liked;

        icon.dataset.state = isLiked ? "unliked" : "liked";
      });
    });
	// Quantity
   		const qtyInput = document.getElementById("quantity");
        const btnIncrease = document.getElementById("increase");
        const btnDecrease = document.getElementById("decrease");

        btnIncrease.addEventListener("click", () => {
        qtyInput.value = parseInt(qtyInput.value) + 1;
        });

        btnDecrease.addEventListener("click", () => {
        let currentValue = parseInt(qtyInput.value);
        if (currentValue > 1) { 
            qtyInput.value = currentValue - 1;
        }
        });

		// To upload image and show preview
  	const custom_photo = document.getElementById('custom-photo');
	custom_photo.style.display = 'none';
	const upload_icon = document.getElementById('upload-icon');
	upload_icon.style.display = 'block';
	upload_icon.addEventListener('click', () => {
		upload_icon.style.display = 'none';
		custom_photo.style.display = 'block';
	});

	// To display submission message in customization modal
   	const customSubmitBtn = document.getElementById("custom-submit-btn");
	const customModalContent = document.getElementById("custom-modal-content");
	const submitSuccessfulMsg = document.getElementById("custom-update-success");
		customModalContent.style.display = "grid";
		submitSuccessfulMsg.style.display = "none";
	customSubmitBtn.addEventListener("click", () => {
		customModalContent.style.display = "none";
		submitSuccessfulMsg.style.display = "flex";
	});

	
}


function initCategory() {
	 //To toggle wishlist selection image
    const wishlistIcons = document.querySelectorAll(".wishlist-icon img");

    wishlistIcons.forEach((icon) => {
      icon.addEventListener("click", (event) => {
        event.stopPropagation();
        event.preventDefault();

        const isLiked = icon.dataset.state === "liked";

        icon.src = isLiked
          ? icon.dataset.unliked
          : icon.dataset.liked;

        icon.dataset.state = isLiked ? "unliked" : "liked";
      });
    });
	
	// To upload image and show preview
  	const custom_photo = document.getElementById('custom-photo');
	custom_photo.style.display = 'none';
	const upload_icon = document.getElementById('upload-icon');
	upload_icon.style.display = 'block';
	upload_icon.addEventListener('click', () => {
		upload_icon.style.display = 'none';
		custom_photo.style.display = 'block';
	});

	// To display submission message in customization modal
   	const customSubmitBtn = document.getElementById("custom-submit-btn");
	const customModalContent = document.getElementById("custom-modal-content");
	const submitSuccessfulMsg = document.getElementById("custom-update-success");
		customModalContent.style.display = "grid";
		submitSuccessfulMsg.style.display = "none";
	customSubmitBtn.addEventListener("click", () => {
		customModalContent.style.display = "none";
		submitSuccessfulMsg.style.display = "flex";
	});

	
}


function initCart() {
	// Quantity
   		const qtyInput = document.getElementById("quantity");
        const btnIncrease = document.getElementById("increase");
        const btnDecrease = document.getElementById("decrease");

        btnIncrease.addEventListener("click", () => {
        qtyInput.value = parseInt(qtyInput.value) + 1;
        });

        btnDecrease.addEventListener("click", () => {
        let currentValue = parseInt(qtyInput.value);
        if (currentValue > 1) { 
            qtyInput.value = currentValue - 1;
        }
        });
  
}







  
	
