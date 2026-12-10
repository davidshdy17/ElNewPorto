const stackWindow = document.querySelector('#stack-window');
const stackItems = Array.from(document.querySelectorAll('.stack-item'));

if (stackWindow && stackItems.length > 0) {
	// Mulai dari indeks 2 (JavaScript) agar tampilan awal persis: C# (kiri), JS (tengah), MySQL (kanan)
	// Catatan: pastikan urutan item di HTML atau ubah activeIndex sesuai urutan yang diinginkan
	let activeIndex = 2;
	const total = stackItems.length;

	const renderCarousel = () => {
		const prevIndex = (activeIndex - 1 + total) % total;
		const nextIndex = (activeIndex + 1) % total;

		stackItems.forEach((item, index) => {
			item.classList.remove('is-prev', 'is-active', 'is-next', 'is-hidden-left', 'is-hidden-right');

			if (index === activeIndex) {
				item.classList.add('is-active');
			} else if (index === prevIndex) {
				item.classList.add('is-prev');
			} else if (index === nextIndex) {
				item.classList.add('is-next');
			} else {
				// Tentukan arah keluar terdekat agar transisi melingkar tetap halus
				const diff = (index - activeIndex + total) % total;
				if (diff > total / 2) {
					item.classList.add('is-hidden-left');
				} else {
					item.classList.add('is-hidden-right');
				}
			}
		});
	};

	const moveCarousel = (dir) => {
		activeIndex = (activeIndex + dir + total) % total;
		renderCarousel();
	};

	// Klik tombol panah kiri / kanan
	document.querySelectorAll('.stack-arrow').forEach((button) => {
		button.addEventListener('click', () => {
			moveCarousel(Number(button.dataset.dir));
		});
	});

	// Klik langsung pada ikon kiri atau kanan untuk memindahkannya ke tengah
	stackItems.forEach((item) => {
		item.addEventListener('click', () => {
			if (item.classList.contains('is-prev')) moveCarousel(-1);
			if (item.classList.contains('is-next')) moveCarousel(1);
		});
	});

	// Dukungan geser (drag / swipe)
	let startX = null;
	stackWindow.addEventListener('pointerdown', (event) => {
		if (event.pointerType === 'mouse' && event.button !== 0) return;
		startX = event.clientX;
		stackWindow.classList.add('is-dragging');
		stackWindow.setPointerCapture(event.pointerId);
	});

	const endDrag = (event) => {
		if (startX === null) return;
		const deltaX = event.clientX - startX;
		if (Math.abs(deltaX) > 35) {
			moveCarousel(deltaX < 0 ? 1 : -1);
		}
		startX = null;
		stackWindow.classList.remove('is-dragging');
	};

	stackWindow.addEventListener('pointerup', endDrag);
	stackWindow.addEventListener('pointercancel', () => {
		startX = null;
		stackWindow.classList.remove('is-dragging');
	});

	// Dukungan tombol panah keyboard saat fokus di carousel
	stackWindow.addEventListener('keydown', (event) => {
		if (event.key === 'ArrowLeft') moveCarousel(-1);
		if (event.key === 'ArrowRight') moveCarousel(1);
	});

	renderCarousel();
}
// Data & Kontrol Modal Detail Proyek
const projectDetails = {
	gamehub: {
		tag: 'INTERNSHIP PROJECT • FULL ARCHITECTURE & DEPLOY',
		title: 'GameHub',
		desc: 'A centralized game directory and deal-tracking web application built in a cross-functional team to help gamers compare discounts across Steam and Epic Games and inspect historical lowest prices.',
		points: [
			'Data Ingestion Pipeline: Consumed external store APIs (Steam & CheapShark) to fetch game catalogs, active discounts, and historical lowest-price records.',
			'Database & REST API: Stored normalized game and pricing data in MySQL and exposed structured endpoints via Laravel REST API controllers.',
			'Cross-Stack Collaboration: Integrated backend endpoints seamlessly with the React frontend developed by frontend teammates.',
			'Containerized Deployment: Configured and deployed the application to a production server using Docker.'
		],
		tech: ['PHP', 'Laravel', 'REST API', 'MySQL', 'React', 'Docker']
	},
	comipara: {
		tag: 'INTERNSHIP PROJECT • BACKEND MAINTENANCE & DEPLOY',
		title: 'Comipara',
		desc: 'A community and event management platform dedicated to local creators (cosplayers, illustrators, and traditional artists) with role-based access for administrators and creators.',
		points: [
			'Role-Based Workflows: Supported Admin event creation and booth rental approval workflows alongside Creator booth applications and artwork/cosplay showcases.',
			'Social Features: Maintained backend endpoints powering creator interactions including likes, comments, and user follow systems.',
			'Backend Bug Resolution: Investigated, debugged, and resolved server-side issues to improve platform stability and data consistency.',
			'Production Deployment: Handled server deployment to keep the platform live and accessible.'
		],
		tech: ['PHP', 'Laravel', 'MySQL', 'REST API', 'Server Deployment']
	}
};

const modal = document.querySelector('#project-modal');
if (modal) {
	const modalTag = document.querySelector('#modal-tag');
	const modalTitle = document.querySelector('#modal-title');
	const modalDesc = document.querySelector('#modal-desc');
	const modalList = document.querySelector('#modal-list');
	const modalTech = document.querySelector('#modal-tech');

	document.querySelectorAll('.btn-detail').forEach((btn) => {
		btn.addEventListener('click', () => {
			const data = projectDetails[btn.dataset.project];
			if (!data) return;

			modalTag.textContent = data.tag;
			modalTitle.textContent = data.title;
			modalDesc.textContent = data.desc;
			modalList.innerHTML = data.points.map((item) => `<li>${item}</li>`).join('');
			modalTech.innerHTML = data.tech.map((t) => `<span>${t}</span>`).join('');

			modal.classList.add('is-open');
			modal.setAttribute('aria-hidden', 'false');
		});
	});

	modal.querySelectorAll('[data-close-modal]').forEach((el) => {
		el.addEventListener('click', () => {
			modal.classList.remove('is-open');
			modal.setAttribute('aria-hidden', 'true');
		});
	});
}
