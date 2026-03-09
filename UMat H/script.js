/**
 * UMaT Hostels Hub - Main JavaScript
 */

// Mock data structured clearly for easy updates
const hostelsData = [
    {
        id: 1,
        name: "Evandy Hostel",
        type: "Mixed Hostel",
        location: "Cyanide Area, Tarkwa",
        price: "GHS 2,800",
        rating: 4.8,
        reviews: 124,
        image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800",
        verified: true
    },
    {
        id: 2,
        name: "Kings & Queens",
        type: "Female Hostel",
        location: "Kwakrom, near UMaT Main",
        price: "GHS 3,200",
        rating: 4.5,
        reviews: 98,
        image: "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800",
        verified: true
    },
    {
        id: 3,
        name: "Victory Towers",
        type: "Male Hostel",
        location: "Akoon Road",
        price: "GHS 2,500",
        rating: 4.2,
        reviews: 56,
        image: "https://images.pexels.com/photos/1743227/pexels-photo-1743227.jpeg?auto=compress&cs=tinysrgb&w=800",
        verified: false
    },
    {
        id: 4,
        name: "Crystal Rose Annex",
        type: "Mixed Hostel",
        location: "Cyanide Extension",
        price: "GHS 3,500",
        rating: 4.9,
        reviews: 210,
        image: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800",
        verified: true
    },
    {
        id: 5,
        name: "Liberty House",
        type: "Mixed Hostel",
        location: "New Atuabo",
        price: "GHS 2,000",
        rating: 4.0,
        reviews: 45,
        image: "https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800",
        verified: false
    },
    {
        id: 6,
        name: "Golden Star Executive",
        type: "Mixed Hostel",
        location: "Tarkwa township",
        price: "GHS 4,500",
        rating: 4.7,
        reviews: 88,
        image: "https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=800",
        verified: true
    }
];

const testimonialsData = [
    {
        id: 1,
        text: "Finding a hostel was always a headache until I used this platform. I booked Crystal Rose Annex in 10 minutes and moved in smoothly.",
        name: "Sarah Osei",
        course: "BSc Mining Engineering, Year 3",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        id: 2,
        text: "The verification badge gave me peace of mind. The hostel looked exactly like the pictures, no surprises!",
        name: "Kwame Mensah",
        course: "BSc Computer Science, Year 2",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        id: 3,
        text: "Excellent service! I recommend UMaT Hostels Hub to all freshers. It saves so much time walking around in the sun.",
        name: "Joycelyn Addo",
        course: "BSc Environmental Engineering, Year 1",
        avatar: "https://randomuser.me/api/portraits/women/68.jpg"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // 1. Populate the Featured Hostels grid
    renderHostels();

    // 2. Populate Testimonials
    renderTestimonials();

    // 3. Setup form submission prevention for demo
    setupSearchForm();

    // 4. Setup FAQ Accordion
    setupAccordion();
});

/**
 * Creates and injects hostel cards into the DOM
 */
function renderHostels() {
    const grid = document.getElementById('hostelGrid');

    if (!grid) return;

    // Clear loading state if any
    grid.innerHTML = '';

    // Create cards
    const cardsHTML = hostelsData.map(hostel => {
        // Create verified badge if applicable
        const badgeHTML = hostel.verified
            ? `<div class="hostel-badge"><i class="ph-fill ph-check-circle"></i> Verified</div>`
            : '';

        return `
            <article class="hostel-card">
                <div class="hostel-img-container">
                    ${badgeHTML}
                    <img src="${hostel.image}" alt="${hostel.name}" class="hostel-img" loading="lazy">
                </div>
                
                <div class="hostel-info">
                    <div class="card-top">
                        <span class="hostel-type">${hostel.type}</span>
                        <div class="hostel-rating">
                            <i class="ph-fill ph-star"></i>
                            <span>${hostel.rating}</span>
                            <span style="color: var(--text-light); font-weight: 400; font-size: 0.8rem;">(${hostel.reviews})</span>
                        </div>
                    </div>
                    
                    <h3 class="hostel-name">${hostel.name}</h3>
                    
                    <div class="hostel-location">
                        <i class="ph ph-map-pin"></i>
                        <span>${hostel.location}</span>
                    </div>
                    
                    <div class="card-divider"></div>
                    
                    <div class="card-bottom">
                        <div class="hostel-price">
                            <span class="price-label">Starts from</span>
                            <span class="price-value">${hostel.price} <span style="font-size: 0.8rem; font-weight: 400; color: var(--text-light)">/yr</span></span>
                        </div>
                        <button class="btn-card">View details</button>
                    </div>
                </div>
            </article>
        `;
    }).join('');

    grid.innerHTML = cardsHTML;
}

/**
 * Creates and injects testimonial cards into the DOM
 */
function renderTestimonials() {
    const slider = document.getElementById('testimonialSlider');

    if (!slider) return;

    const testimonialsHTML = testimonialsData.map(testimonial => {
        return `
            <div class="testimonial-card">
                <div class="quote-icon"><i class="ph-fill ph-quotes"></i></div>
                <p class="testimonial-text">"${testimonial.text}"</p>
                <div class="student-info">
                    <img src="${testimonial.avatar}" alt="${testimonial.name}" class="student-avatar" loading="lazy">
                    <div class="student-details">
                        <h4>${testimonial.name}</h4>
                        <p>${testimonial.course}</p>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    slider.innerHTML = testimonialsHTML;
}

/**
 * Setup search form demo functionality
 */
function setupSearchForm() {
    const form = document.getElementById('searchForm');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Gather input values for a realistic demo log
            const inputs = form.querySelectorAll('input, select');
            let searchData = {};

            inputs.forEach(input => {
                if (input.value) {
                    searchData[input.placeholder || input.selectedOptions[0].parentElement.name || 'field'] = input.value;
                }
            });

            console.log('Search Initiated:', searchData);

            // Provide user feedback
            const btn = form.querySelector('.search-btn');
            const originalText = btn.innerHTML;

            btn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Searching...';
            btn.style.opacity = '0.8';
            btn.disabled = true;

            // Simulate network request
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.opacity = '1';
                btn.disabled = false;

                // Optional: Scroll to results
                const hostelsSection = document.querySelector('.featured-hostels');
                if (hostelsSection) {
                    hostelsSection.scrollIntoView({ behavior: 'smooth' });
                }
            }, 800);
        });
    }
}

/**
 * Setup FAQ Accordion functionality
 */
function setupAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = item.querySelector('.accordion-content');

            // Toggle active class on item
            item.classList.toggle('active');

            // Animate max-height
            if (item.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                content.style.maxHeight = '0';
            }

            // Close other items (optional, accordion style)
            accordionHeaders.forEach(otherHeader => {
                if (otherHeader !== header) {
                    const otherItem = otherHeader.parentElement;
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.accordion-content').style.maxHeight = '0';
                }
            });
        });
    });
}
