let countdownTimer = null;

document.addEventListener('DOMContentLoaded', () => {

	initOverlay();

	initMenu();

	initMenuLinks();

	initAnchorScroll();

	initCountdown();

	initProgramSelect();

	initGuestSelect();

	initLocations();

	initMap();

	initProgramLocationLinks();

	initGallery();

	initAos();

	initGuestFormNames();

});


// Меню
function initMenu() {

	const menuBtn = document.querySelector('.main__btn');
	const menu = document.querySelector('.menu');
	const menuClose = document.querySelector('.menu__close');


	if(!menuBtn || !menu) return;



	menuBtn.addEventListener('click', function(e){

		e.preventDefault();

		const isOpen = menu.classList.contains('active');


		if(isOpen){

			menu.classList.remove('active');

			window.closeOverlay();

		}
		else{

			menu.classList.add('active');

			window.openOverlay();

		}

	});



	menuClose?.addEventListener('click', function(e){

		e.preventDefault();

		menu.classList.remove('active');

		window.closeOverlay();

	});


}

// Закрытие меню по клику на пункт
function initMenuLinks() {


	const menu = document.querySelector('.menu');


	document
	.querySelectorAll('.menu li a.go_to')
	.forEach(link=>{


		link.addEventListener('click',()=>{


			menu?.classList.remove('active');

			window.closeOverlay();


		});


	});


}

// Плавный скролл
function initAnchorScroll() {
  document.querySelectorAll('.go_to').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');

      if (!href || !href.startsWith('#')) return;

      e.preventDefault();

      const target = document.querySelector(href);

      if (!target) return;

      const targetPosition =
        target.getBoundingClientRect().top + window.pageYOffset - 100;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    });
  });
}

// Таймер
function initCountdown() {
  const days = document.getElementById('days');
  const hours = document.getElementById('hours');
  const minutes = document.getElementById('minutes');
  const seconds = document.getElementById('seconds');

  if (!days || !hours || !minutes || !seconds) return;

  const targetDate = new Date('2026-10-19T00:00:00').getTime();

  function updateTimer() {
    const distance = targetDate - Date.now();

    if (distance <= 0) {
      days.textContent = '00';
      hours.textContent = '00';
      minutes.textContent = '00';
      seconds.textContent = '00';

      destroyCountdown();
      return;
    }

    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((distance % (1000 * 60)) / 1000);

    days.textContent = String(d).padStart(2, '0');
    hours.textContent = String(h).padStart(2, '0');
    minutes.textContent = String(m).padStart(2, '0');
    seconds.textContent = String(s).padStart(2, '0');
  }

  updateTimer();

  destroyCountdown();
  countdownTimer = setInterval(updateTimer, 1000);
}

function destroyCountdown() {
  if (countdownTimer !== null) {
    clearInterval(countdownTimer);
    countdownTimer = null;
  }
}

function initGuestSelect() {

	const select = document.querySelector('.guest-select');

	if (!select) return;

	const current = select.querySelector('.guest-select__current');
	const currentText = select.querySelector('.guest-select__text') || current;
	const items = select.querySelectorAll('.guest-select__item');

	const forms = document.querySelectorAll('.guest__content');

	const hiddenInput = document.getElementById('selectedGuest');

	current.addEventListener('click', () => {
		select.classList.toggle('active');
	});

	items.forEach((item, index) => {

		item.addEventListener('click', () => {

			const value = item.textContent.trim();

			currentText.textContent = value;

			if (hiddenInput) {
				hiddenInput.value = value;
			}

			items.forEach(el => el.classList.remove('active'));
			item.classList.add('active');

			forms.forEach(form => form.classList.remove('active'));
			forms[index]?.classList.add('active');

			select.classList.remove('active');

		});

	});

	document.addEventListener('click', e => {

		if (!select.contains(e.target)) {
			select.classList.remove('active');
		}

	});

}

function initGuestFormNames() {

	const forms = document.querySelectorAll('.guest__content');

	forms.forEach((form, guestIndex) => {

		const suffix = guestIndex + 1;

		// RADIO
		form.querySelectorAll('input[type="radio"]').forEach(input => {

			const originalName = input.dataset.originalName || input.name;

			input.dataset.originalName = originalName;

			input.name = `${originalName}_${suffix}`;

		});

		// CHECKBOX
		form.querySelectorAll('input[type="checkbox"]').forEach(input => {

			const originalName = input.dataset.originalName || input.name;

			input.dataset.originalName = originalName;

			input.name = `${originalName}_${suffix}`;

		});

		// TEXTAREA
		form.querySelectorAll('textarea').forEach(textarea => {

			const originalName = textarea.dataset.originalName || textarea.name;

			textarea.dataset.originalName = originalName;

			textarea.name = `${originalName}_${suffix}`;

		});

		// TEXT
		form.querySelectorAll('input[type="text"]').forEach(input => {

			const originalName = input.dataset.originalName || input.name || 'name';

			input.dataset.originalName = originalName;

			input.name = `${originalName}_${suffix}`;

		});

	});

}

function initProgramSelect() {

	const select = document.querySelector('.select');

	if (!select) return;

	const current = select.querySelector('.select__current');
	const currentText = current.querySelector('span') || current;
	const items = select.querySelectorAll('.select__item');
	const contents = document.querySelectorAll('.prog__content');

	current.addEventListener('click', () => {
		select.classList.toggle('active');
	});

	items.forEach(item => {

		item.addEventListener('click', () => {

			currentText.textContent = item.textContent.trim();

			items.forEach(el => el.classList.remove('active'));
			item.classList.add('active');

			contents.forEach(el => el.classList.remove('active'));

			const index = Number(item.dataset.day);

			contents[index]?.classList.add('active');

			select.classList.remove('active');

		});

	});

	document.addEventListener('click', e => {

		if (!select.contains(e.target)) {
			select.classList.remove('active');
		}

	});

}
function initLocations() {

	const menu = document.querySelector('.location-menu');
	const openBtn = document.querySelector('.location-select');
	const closeBtn = document.querySelector('.location-menu__close');

	if (!menu || !openBtn) return;


	const currentText =
		openBtn.querySelector('.location-select__text');


	const items =
		menu.querySelectorAll('.location-menu__item');


	const infos =
		document.querySelectorAll('.location__info');



	// открыть меню
	openBtn.addEventListener('click', () => {

		menu.classList.add('active');

		if(window.openOverlay){
			window.openOverlay();
		}

	});



	// закрыть меню
	closeBtn?.addEventListener('click', () => {

		menu.classList.remove('active');

		if(window.closeOverlay){
			window.closeOverlay();
		}

	});



	// выбор локации
	items.forEach((item,index)=>{


		item.addEventListener('click',()=>{


			selectLocation(index);


			menu.classList.remove('active');


			if(window.closeOverlay){
				window.closeOverlay();
			}


		});


	});



	// закрытие по клику вне меню
	document.addEventListener('click',(e)=>{


		if(
			!menu.contains(e.target) &&
			!openBtn.contains(e.target)
		){


			if(menu.classList.contains('active')){


				menu.classList.remove('active');


				if(window.closeOverlay){
					window.closeOverlay();
				}


			}


		}


	});



	// ESC
	document.addEventListener('keydown',(e)=>{


		if(e.key === 'Escape'){


			menu.classList.remove('active');


			if(window.closeOverlay){
				window.closeOverlay();
			}


		}


	});





	function selectLocation(index){


		// активный пункт меню
		items.forEach(el=>{

			el.classList.remove('active');

		});


		items[index].classList.add('active');



		// активный текст
		infos.forEach(el=>{

			el.classList.remove('active');

		});


		infos[index]?.classList.add('active');



		// ВАЖНО !!!
		// сюда идет короткое название из меню

		if(currentText){

			currentText.textContent =
				items[index].textContent.trim();

		}



		// двигаем карту

		if(window.changeMapLocation){

			window.changeMapLocation(index);

		}


	}



	window.selectLocation = selectLocation;



}
function initMap() {

	const mapElement = document.getElementById('map');

	if (!mapElement) return;

	// Если API Яндекс.Карт не загрузилось — просто выходим
	if (typeof ymaps === 'undefined') {
		console.warn('Yandex Maps API не загружено');
		return;
	}

	ymaps.ready(function () {

		const infos = [...document.querySelectorAll('.location__info')];

		if (!infos.length) return;

		const locations = infos.map(info => ({
			coords: [
				Number(info.dataset.lat),
				Number(info.dataset.lng)
			]
		}));

		const map = new ymaps.Map('map', {
			center: locations[0].coords,
			zoom: 15,
			controls: ['zoomControl']
		});

		map.behaviors.disable('drag');
		map.behaviors.disable('scrollZoom');
		map.behaviors.disable('dblClickZoom');
		map.behaviors.disable('rightMouseButtonMagnifier');
		map.behaviors.enable('multiTouch');

		const ground = map.panes.get('ground');

		if (ground) {
			const el = ground.getElement();

			if (el) {
				el.style.filter = 'saturate(.75) brightness(1.03)';
			}
		}

		const placemarks = [];

		locations.forEach((location, index) => {

			const placemark = new ymaps.Placemark(
				location.coords,
				{},
				{
					iconLayout: 'default#image',
					iconImageHref: index === 0
						? 'img/heart-active.svg'
						: 'img/heart.svg',

					iconImageSize: index === 0
						? [80, 80]
						: [48, 48],

					iconImageOffset: index === 0
						? [-40, -80]
						: [-24, -48]
				}
			);

			placemark.events.add('click', () => {
				window.changeMapLocation(index);
			});

			map.geoObjects.add(placemark);
			placemarks.push(placemark);

		});

		window.changeMapLocation = function (index) {

			map.panTo(locations[index].coords, {
				delay: 0,
				flying: true,
				duration: 400
			});

			setTimeout(() => {
				map.container.fitToViewport();
			}, 400);

			placemarks.forEach((mark, i) => {

				const active = i === index;

				mark.options.set({
					iconImageHref: active
						? 'img/heart-active.svg'
						: 'img/heart.svg',

					iconImageSize: active
						? [80, 80]
						: [48, 48],

					iconImageOffset: active
						? [-40, -80]
						: [-24, -48]
				});

			});

			document.querySelectorAll('.location__info').forEach((item, i) => {
				item.classList.toggle('active', i === index);
			});

			document.querySelectorAll('.location-menu__item').forEach((item, i) => {
				item.classList.toggle('active', i === index);
			});

			const selectText = document.querySelector('.location-select__text');

			if (selectText) {
				selectText.textContent =
					document.querySelectorAll('.location-menu__item')[index].textContent.trim();
			};

		};

	});

}

function initProgramLocationLinks() {


	const links = document.querySelectorAll('.prog-location-link');


	if (!links.length) return;


	links.forEach(link => {


		link.addEventListener('click', e => {


			e.preventDefault();



			const index = Number(
				link.dataset.location
			);



			if (
				window.changeMapLocation
			) {


				window.changeMapLocation(index);


			}

			const location = document.querySelector('#location');


			if (location) {


				location.scrollIntoView({

					behavior: 'smooth'

				});

			}


		});


	});


}

function initOverlay() {

	const overlay = document.querySelector('.site-overlay');

	if (!overlay) return;


	function lockScroll() {

		const scrollbarWidth =
			window.innerWidth - document.documentElement.clientWidth;


		document.body.style.paddingRight =
			scrollbarWidth + 'px';


		document.body.classList.add('no-scroll');

	}


	function unlockScroll() {

		document.body.classList.remove('no-scroll');

		document.body.style.paddingRight = '';

	}



	window.openOverlay = function(){


		overlay.classList.add('active');


		lockScroll();


	};



	window.closeOverlay = function(){


		overlay.classList.remove('active');


		unlockScroll();



		document
		.querySelectorAll(
			'.menu.active, .location-menu.active'
		)
		.forEach(item=>{


			item.classList.remove('active');


		});


	};



	overlay.addEventListener('click',()=>{


		window.closeOverlay();


	});



	document.addEventListener('keydown',e=>{


		if(
			e.key === 'Escape'
			&&
			overlay.classList.contains('active')
		){


			window.closeOverlay();


		}


	});


}
function initGallery() {

    const slider = document.querySelector('.swiper-gallery');

    if (!slider) return;

    new Swiper(slider, {
        slidesPerView: 2,
        spaceBetween: 34,
        speed: 700,

        breakpoints: {

            320:{
                spaceBetween: 15,
                slidesPerView: 1
            },
            
            568:{
                slidesPerView: 2,
                spaceBetween: 20,
            },
            768:{
                slidesPerView: 2
            },

            1200:{
                slidesPerView: 2
            }

        }

    });

    GLightbox({

        selector: '.glightbox',
        touchNavigation: true,
        loop: true,
        openEffect: 'zoom',
        closeEffect: 'fade'

    });

}
function initAos() {

	if(typeof AOS === 'undefined') return;

	AOS.init({
    duration: 900,
    once: true,
    offset: 80
  });

}
