document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('.nav-item');
    const modalOverlay = document.getElementById('modalOverlay');
    const modals = {
        about: document.getElementById('aboutModal'),
        contact: document.getElementById('contactModal')
    };
    const closeButtons = document.querySelectorAll('.modal-close');

    function hideAllModals() {
        Object.values(modals).forEach(modal => {
            modal.style.display = 'none';
        });
    }

    function showModal(modalId) {
        hideAllModals();
        modalOverlay.classList.add('active');
        if (modals[modalId]) {
            modals[modalId].style.display = 'block';
        }
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        setTimeout(hideAllModals, 300);
    }

    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const modalType = this.getAttribute('data-modal');
            
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');

            if (modalType === 'main') {
                closeModal();
            } else {
                showModal(modalType);
            }
        });
    });

    closeButtons.forEach(button => {
        button.addEventListener('click', closeModal);
    });

    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
});