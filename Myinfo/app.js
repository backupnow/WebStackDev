// Existing mobile menu functionality
const hamburger = document.querySelector('.header .nav-bar .nav-list .hamburger');
const mobile_menu = document.querySelector('.header .nav-bar .nav-list ul');
const menu_item = document.querySelectorAll('.header .nav-bar .nav-list ul li a');
const header = document.querySelector('.header.container');

hamburger.addEventListener('click', () => {
	hamburger.classList.toggle('active');
	mobile_menu.classList.toggle('active');
});

document.addEventListener('scroll', () => {
	var scroll_position = window.scrollY;
	if (scroll_position > 250) {
		header.style.backgroundColor = '#29323c';
	} else {
		header.style.backgroundColor = 'transparent';
	}
});

menu_item.forEach((item) => {
	item.addEventListener('click', () => {
		hamburger.classList.toggle('active');
		mobile_menu.classList.toggle('active');
	});
});

// Load content from JSON
let contentData = {};

async function loadContent() {
    try {
        const response = await fetch('./data/content.json');
        contentData = await response.json();
        populateContent();
    } catch (error) {
        console.error('Error loading content:', error);
    }
}

function populateContent() {
    // Header
    document.querySelector('.brand h1').innerHTML = `<span>${contentData.header.brand.charAt(0).toLowerCase()}</span>${contentData.header.brand.substring(1).split(' ')[0]} <span>${contentData.header.brand.split(' ')[1].charAt(0)}</span>${contentData.header.brand.split(' ')[1].substring(1)}`;
    
    // Navigation
    const navList = document.querySelector('.nav-list ul');
    navList.innerHTML = '';
    contentData.header.navigation.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `<a href="${item.href}" data-after="${item.label}">${item.label}</a>`;
        navList.appendChild(li);
    });

    // Hero Section
    const heroContent = document.querySelector('#hero .hero div');
    heroContent.innerHTML = `
        <h1>${contentData.hero.greeting} <span></span></h1>
        <h1>${contentData.hero.nameIntro} <span></span></h1>
        <h1>${contentData.hero.name} <span></span></h1>
        <a href="#read" type="button" class="cta">${contentData.hero.ctaButton}</a>
    `;

    // Services Section
    document.querySelector('#services .service-top h1').innerHTML = `${contentData.services.title.substring(0, 4)}<span>${contentData.services.title.charAt(4)}</span>${contentData.services.title.substring(5)}`;
    document.querySelector('#services .service-top p').textContent = contentData.services.description;

    const serviceBottom = document.querySelector('#services .service-bottom');
    serviceBottom.innerHTML = '';
    contentData.services.items.forEach(item => {
        const serviceItem = document.createElement('div');
        serviceItem.className = 'service-item';
        serviceItem.innerHTML = `
            <div class="icon"><img src="https://img.icons8.com/bubbles/100/000000/drum-set.png" alt="Drum-Set" /></div>
            <h2>${item.title}</h2>
            <p>${item.description}</p>
        `;
        serviceBottom.appendChild(serviceItem);
    });

    // Read Section
    document.querySelector('#read .read-header h1').innerHTML = `${contentData.read.title.substring(0, 9)} <span>${contentData.read.title.substring(10)}</span>`;
    
    const allRead = document.querySelector('#read .all-read');
    allRead.innerHTML = '';
    contentData.read.articles.forEach(article => {
        const readingItem = document.createElement('div');
        readingItem.className = 'reading-item';
        readingItem.innerHTML = `
            <div class="reading-info">
                <h1>${article.title}</h1>
                <h2>${article.subtitle}</h2>
                <p>${article.content}</p>
            </div>
            <div class="reading-img">
                <img src="../img/read-item/drum.jpg" alt="img">
            </div>
        `;
        allRead.appendChild(readingItem);
    });

    // About Section
    document.querySelector('#about .col-right h1').innerHTML = `${contentData.about.title.substring(0, 6)} <span>${contentData.about.title.substring(7)}</span>`;
    document.querySelector('#about .col-right h2').textContent = contentData.about.subtitle;
    document.querySelector('#about .col-right p').textContent = contentData.about.content;
    document.querySelector('#about .col-right a').textContent = "FOLLOW ME MORE";

    // Contact Section
    document.querySelector('#contact .section-title').innerHTML = `${contentData.contact.title.substring(0, 8)} <span>${contentData.contact.title.substring(9)}</span>`;
    
    const contactItems = document.querySelector('#contact .contact-items');
    contactItems.innerHTML = '';
    contentData.contact.items.forEach(item => {
        const contactItem = document.createElement('div');
        contactItem.className = 'contact-item';
        contactItem.innerHTML = `
            <div class="icon"><img src="https://img.icons8.com/bubbles/100/000000/${item.type.toLowerCase()}.png" /></div>
            <div class="contact-info">
                <h1>${item.type}</h1>
                <h2>${item.value}</h2>
            </div>
        `;
        contactItems.appendChild(contactItem);
    });

    // Footer
    document.querySelector('#footer .brand h1').innerHTML = `<span>${contentData.footer.brand.charAt(0)}</span>${contentData.footer.brand.substring(1).split(' ')[0]} <span>${contentData.footer.brand.split(' ')[1].charAt(0)}</span>${contentData.footer.brand.split(' ')[1].substring(1)}`;
    document.querySelector('#footer h2').textContent = contentData.footer.tagline;
    
    const socialIcon = document.querySelector('#footer .social-icon');
    socialIcon.innerHTML = '';
    contentData.footer.social.forEach(social => {
        const socialItem = document.createElement('div');
        socialItem.className = 'social-item';
        socialItem.innerHTML = `<a href="${social.url}" target="_blank"><img src="https://img.icons8.com/bubbles/100/000000/${social.icon}"/></a>`;
        socialIcon.appendChild(socialItem);
    });
    
    document.querySelector('#footer p').textContent = contentData.footer.copyright;

    // Re-attach event listeners for new menu items
    const newMenuItems = document.querySelectorAll('.header .nav-bar .nav-list ul li a');
    newMenuItems.forEach((item) => {
        item.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobile_menu.classList.toggle('active');
        });
    });
}

// Initialize content when DOM is loaded
document.addEventListener('DOMContentLoaded', loadContent);
