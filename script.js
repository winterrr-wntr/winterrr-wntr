document.addEventListener('DOMContentLoaded', () => {

    /* 1. EFEK NAVBAR SAAT SCROLL */
    const navbar = document.querySelector('.crystal-nav');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(10, 10, 10, 0.95)';
                navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.6)';
                navbar.style.backdropFilter = 'blur(16px)';
            } else {
                navbar.style.background = 'rgba(19, 19, 19, 0.4)';
                navbar.style.boxShadow = 'none';
                navbar.style.backdropFilter = 'blur(24px)';
            }
        });
    }

    /* 2. INTERAKSI TOMBOL FILTER UMUM */
    const filterButtons = document.querySelectorAll('.btn-filter, .btn-filter-outline');
    filterButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const parentGroup = this.parentElement;
            parentGroup.querySelectorAll('.active').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            this.style.transform = 'scale(0.95)';
            setTimeout(() => this.style.transform = 'scale(1)', 150);
            
            setTimeout(filterGames, 50);
            setTimeout(filterMedia, 50);
        });
    });

    /* 3. LOGIKA FILTER HALAMAN GAMES */
    const genreFilterDropdown = document.getElementById('genreFilter');
    if(genreFilterDropdown) {
        genreFilterDropdown.addEventListener('change', filterGames);
    }

    function filterGames() {
        const gameItems = document.querySelectorAll('.game-item');
        if(!gameItems.length) return;

        const activePlatformBtn = document.querySelector('.btn-filter.active[data-filter]');
        const platform = activePlatformBtn ? activePlatformBtn.getAttribute('data-filter').toLowerCase() : 'all';
        const genre = genreFilterDropdown ? genreFilterDropdown.value.toLowerCase() : 'all';

        gameItems.forEach(item => {
            const itemPlatforms = item.getAttribute('data-platform').toLowerCase();
            const itemGenre = item.getAttribute('data-genre').toLowerCase();

            const matchPlatform = platform === 'all' || itemPlatforms.includes(platform);
            const matchGenre = genre === 'all' || itemGenre.includes(genre);

            if (matchPlatform && matchGenre) {
                item.style.display = 'block';
                item.style.animation = 'none';
                item.offsetHeight; 
                item.style.animation = 'fadeInLoad 0.5s ease forwards';
            } else {
                item.style.display = 'none';
            }
        });
    }

    /* 4. LOGIKA FILTER HALAMAN MEDIA (DIPERBARUI UNTUK WALLPAPER) */
    function filterMedia() {
        const activeMediaBtn = document.querySelector('.btn-filter-outline.active[data-filter]');
        if(!activeMediaBtn) return;

        const filterVal = activeMediaBtn.getAttribute('data-filter');
        const videoSection = document.getElementById('video-section');
        const conceptSection = document.getElementById('concept-section');
        const wallpaperSection = document.getElementById('wallpaper-section');

        // Sembunyikan semuanya dulu
        if(videoSection) videoSection.style.display = 'none';
        if(conceptSection) conceptSection.style.display = 'none';
        if(wallpaperSection) wallpaperSection.style.display = 'none';

        // Munculkan sesuai filter
        if(filterVal === 'all') {
            if(videoSection) videoSection.style.display = 'block';
            if(conceptSection) conceptSection.style.display = 'block';
            if(wallpaperSection) wallpaperSection.style.display = 'block';
        } else if (filterVal === 'video') {
            if(videoSection) videoSection.style.display = 'block';
        } else if (filterVal === 'concept') {
            if(conceptSection) conceptSection.style.display = 'block';
        } else if (filterVal === 'wallpaper') {
            if(wallpaperSection) wallpaperSection.style.display = 'block';
        }
    }

    /* 5. FITUR "MUAT LEBIH BANYAK" (GAMES & MEDIA) */
    const allButtons = document.querySelectorAll('button');
    
    const moreGames = [
        { title: "Octopath Traveler II", img: "assets/MV5BMTU1ZWFlNjEtODI0OC00ZDhiLTg4YjMtNDJiZTM1N2E1YTY3XkEyXkFqcGc@._V1_.jpg", platforms: ["PC", "PS5", "SWITCH"], genre: "jrpg" },
        { title: "Final Fantasy VII Remake", img: "assets/FFVIIREMAKE.png", platforms: ["PC", "PS5"], genre: "action rpg" },
        { title: "Life is Strange", img: "assets/LIS-GamePage_Header_Portrait.jpg", platforms: ["PC", "PS5", "XBOX"], genre: "action rpg" },
        { title: "Bravely Default II", img: "assets/MV5BNTIxMzViZWItMjk3YS00M2FkLTljMjQtMTlhMTFiNjdkYzA2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", platforms: ["SWITCH", "PC"], genre: "jrpg" }
    ];

    const moreArt = [
        "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?q=80&w=400&auto=format&fit=crop"
    ];

    allButtons.forEach(btn => {
        if (btn.innerText.toLowerCase().includes('muat lebih banyak')) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const originalText = this.innerHTML;
                
                this.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span> MEMUAT...`;
                this.disabled = true;

                setTimeout(() => {
                    const gridContainer = this.parentElement.previousElementSibling;

                    if (document.title.includes('Games')) {
                        moreGames.forEach(game => {
                            let platformTags = game.platforms.map(p => `<span class="platform-tag">${p}</span>`).join('');
                            let pData = game.platforms.join(' ').toLowerCase();
                            let gameHTML = `
                            <div class="col game-item" data-platform="${pData}" data-genre="${game.genre}" style="animation: fadeInLoad 0.6s ease forwards;">
                                <div class="game-poster-card rounded-md position-relative overflow-hidden">
                                    <img src="${game.img}" class="w-100 h-100 object-fit-cover">
                                    <div class="poster-overlay position-absolute bottom-0 start-0 w-100 p-3 d-flex flex-column justify-content-end">
                                        <div class="d-flex gap-1 mb-2">${platformTags}</div>
                                        <h5 class="text-white font-sora mb-0">${game.title}</h5>
                                    </div>
                                </div>
                            </div>`;
                            
                            if(document.getElementById('games-grid')) {
                                document.getElementById('games-grid').insertAdjacentHTML('beforeend', gameHTML);
                            } else {
                                gridContainer.insertAdjacentHTML('beforeend', gameHTML);
                            }
                        });
                        if(typeof filterGames === 'function') filterGames();
                    } 
                    
                    else if (document.title.includes('Media')) {
                        // Cari kontainer concept-art (Grid concept art)
                        const conceptGrid = document.querySelector('#concept-section .row');
                        if (conceptGrid) {
                            moreArt.forEach(artUrl => {
                                let artHTML = `
                                <div class="col" style="animation: fadeInLoad 0.6s ease forwards;">
                                    <div class="concept-art-card rounded-md position-relative overflow-hidden h-100">
                                        <img src="${artUrl}" class="w-100 h-100 object-fit-cover">
                                        <div class="art-overlay position-absolute inset-0 d-flex align-items-center justify-content-center opacity-0">
                                            <i class="bi bi-arrows-fullscreen text-white fs-4"></i>
                                        </div>
                                    </div>
                                </div>`;
                                conceptGrid.insertAdjacentHTML('beforeend', artHTML);
                            });
                        }
                    }

                    this.parentElement.style.display = 'none';

                }, 1000); 
            });
        }
    });

    /* 6. EFEK LAIN-LAIN */
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); 
            const submitBtn = this.querySelector('button[type="submit"]');
            if (submitBtn && (submitBtn.innerText.includes('MASUK') || submitBtn.innerText.includes('SELANJUTNYA'))) {
                const originalText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span> MEMPROSES...`;
                submitBtn.style.opacity = '0.8';
                setTimeout(() => {
                    submitBtn.disabled = false; submitBtn.innerHTML = originalText; submitBtn.style.opacity = '1';
                    alert('Berhasil! Identitas terkonfirmasi.');
                }, 2000);
            }
        });
    });

    document.querySelectorAll('.play-btn-glass').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            this.style.transform = 'translate(-50%, -50%) scale(0.9)';
            setTimeout(() => { this.style.transform = 'translate(-50%, -50%) scale(1.1)'; }, 150);
        });
    });

    document.querySelectorAll('.input-icon-wrapper input, .support-search').forEach(input => {
        input.addEventListener('focus', function() {
            const icon = this.parentElement.querySelector('i');
            if(icon) { icon.style.color = 'var(--primary)'; icon.style.textShadow = '0 0 8px rgba(165, 216, 255, 0.5)'; }
        });
        input.addEventListener('blur', function() {
            const icon = this.parentElement.querySelector('i');
            if(icon) { icon.style.color = ''; icon.style.textShadow = 'none'; }
        });
    });
});