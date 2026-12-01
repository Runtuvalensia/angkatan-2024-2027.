
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =====================================================
       1. MENU NAVIGASI
    ===================================================== */

    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    function closeMenu() {
        if (!menuBtn || !navLinks) return;

        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    }

    window.toggleMenu = function () {
        if (!menuBtn || !navLinks) return;

        const isOpen = navLinks.classList.toggle("active");

        menuBtn.textContent = isOpen ? "✕" : "☰";
        menuBtn.setAttribute("aria-expanded", String(isOpen));
    };

    if (menuBtn && navLinks) {
        menuBtn.setAttribute("aria-expanded", "false");

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", event => {
            if (
                navLinks.classList.contains("active") &&
                !navLinks.contains(event.target) &&
                !menuBtn.contains(event.target)
            ) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 800) {
                closeMenu();
            }
        });
    }


    /* =====================================================
       2. FILTER ANGGOTA BERDASARKAN JURUSAN
    ===================================================== */

    window.filterMembers = function (jurusan, button) {
        const cards = document.querySelectorAll(".member-card");
        const filterButtons = document.querySelectorAll(".filter-btn");

        cards.forEach(card => {
            const kelas = (
                card.dataset.jurusan || ""
            ).toLowerCase();

            const cocok =
                jurusan === "all" ||
                kelas === jurusan.toLowerCase();

            card.hidden = !cocok;
        });

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        if (button) {
            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");
        }
    };


    /* =====================================================
       3. DATA FOTO GALERI
       Pastikan file tersedia di folder images.
    ===================================================== */

    const galleryPhotos = [
        {
            src: "images/gallery01.jpg",
            number: "01",
            title: "Our Beginning"
        },
        {
            src: "images/gallery02.jpg",
            number: "02",
            title: "Our Story"
        },
        {
            src: "images/gallery03.jpg",
            number: "03",
            title: "Together"
        },
        {
            src: "images/gallery04.jpg",
            number: "04",
            title: "Good Times"
        },
        {
            src: "images/gallery05.jpg",
            number: "05",
            title: "School Days"
        },
        {
            src: "images/gallery06.jpg",
            number: "06",
            title: "Forever Remembered"
        },
        {
            src: "images/gallery07.jpg",
            number: "07",
            title: "Our Memories"
        },
        {
            src: "images/gallery08.jpg",
            number: "08",
            title: "Moments Together"
        },
        {
            src: "images/gallery09.jpg",
            number: "09",
            title: "Unforgettable Days"
        },
        {
            src: "images/gallery10.jpg",
            number: "10",
            title: "Our Journey"
        },
        {
            src: "images/gallery11.jpg",
            number: "11",
            title: "One Generation"
        },
        {
            src: "images/gallery12.jpg",
            number: "12",
            title: "The Story Continues"
        }
    ];


    /* =====================================================
       4. SLIDESHOW GALERI
       Aktif jika elemen slideshow tersedia di HTML.
    ===================================================== */

    const slideImage = document.getElementById("gallerySlideImage");
    const slideNumber = document.getElementById("gallerySlideNumber");
    const slideTitle = document.getElementById("gallerySlideTitle");
    const galleryCounter = document.getElementById("galleryCounter");
    const progressBar = document.getElementById("galleryProgressBar");

    const prevBtn = document.getElementById("galleryPrev");
    const nextBtn = document.getElementById("galleryNext");
    const firstBtn = document.getElementById("galleryFirst");
    const lastBtn = document.getElementById("galleryLast");

    let currentPhoto = 0;

    function showPhoto(index) {
        if (!slideImage) return;

        currentPhoto =
            (index + galleryPhotos.length) % galleryPhotos.length;

        const photo = galleryPhotos[currentPhoto];

        slideImage.src = photo.src;
        slideImage.alt = photo.title;

        if (slideNumber) {
            slideNumber.textContent = photo.number;
        }

        if (slideTitle) {
            slideTitle.textContent = photo.title;
        }

        if (galleryCounter) {
            galleryCounter.textContent =
                `${currentPhoto + 1} / ${galleryPhotos.length}`;
        }

        if (progressBar) {
            progressBar.style.width =
                `${((currentPhoto + 1) / galleryPhotos.length) * 100}%`;
        }
    }

    if (slideImage) {
        slideImage.addEventListener("error", () => {
            console.warn(
                "Foto slideshow tidak ditemukan:",
                slideImage.src
            );
        });

        if (prevBtn) {
            prevBtn.addEventListener("click", () => {
                showPhoto(currentPhoto - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                showPhoto(currentPhoto + 1);
            });
        }

        if (firstBtn) {
            firstBtn.addEventListener("click", () => {
                showPhoto(0);
            });
        }

        if (lastBtn) {
            lastBtn.addEventListener("click", () => {
                showPhoto(galleryPhotos.length - 1);
            });
        }

        document.addEventListener("keydown", event => {
            const tag = event.target.tagName;

            if (
                tag === "INPUT" ||
                tag === "TEXTAREA" ||
                event.target.isContentEditable
            ) {
                return;
            }

            const gallery = slideImage.closest("section");

            if (!gallery || !gallery.contains(document.activeElement)) {
                return;
            }

            if (event.key === "ArrowLeft") {
                showPhoto(currentPhoto - 1);
            } else if (event.key === "ArrowRight") {
                showPhoto(currentPhoto + 1);
            }
        });

        showPhoto(0);
    }


    /* =====================================================
       5. MODAL PROFIL ANGGOTA
       Membutuhkan struktur .member-modal di HTML.
    ===================================================== */

    const memberModal = document.querySelector(".member-modal");
    const modalContent = document.querySelector(".member-modal-content");
    const modalClose = document.querySelector(".modal-close");
    const modalPhoto = document.querySelector(".modal-photo img");
    const modalClass = document.querySelector(".modal-info > span");
    const modalName = document.querySelector(".modal-info h2");
    const modalDescription = document.querySelector(".modal-info > p");

    let previousFocus = null;

    function openMemberModal(card) {
        if (
            !memberModal ||
            !modalPhoto ||
            !modalClass ||
            !modalName ||
            !modalDescription
        ) {
            return;
        }

        const photo = card.querySelector(".member-photo img");
        const name = card.querySelector(".member-info h3");
        const kelas = card.querySelector(".member-class");
        const description = card.querySelector(".member-info p");

        if (!photo || !name || !kelas || !description) return;

        previousFocus = card;

        modalPhoto.src = photo.src;
        modalPhoto.alt = photo.alt || name.textContent.trim();

        modalClass.textContent = kelas.textContent.trim();
        modalName.textContent = name.textContent.trim();
        modalDescription.textContent = description.textContent.trim();

        memberModal.classList.add("active");
        memberModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");

        if (modalClose) {
            modalClose.focus();
        }
    }

    function closeMemberModal() {
        if (!memberModal) return;

        memberModal.classList.remove("active");
        memberModal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");

        if (previousFocus) {
            previousFocus.focus();
        }
    }

    if (memberModal) {
        memberModal.setAttribute("aria-hidden", "true");

        document.querySelectorAll(".member-card").forEach(card => {
            card.setAttribute("tabindex", "0");
            card.setAttribute("role", "button");

            const name = card.querySelector(".member-info h3");

            if (name) {
                card.setAttribute(
                    "aria-label",
                    `Lihat profil ${name.textContent.trim()}`
                );
            }

            card.addEventListener("click", () => {
                openMemberModal(card);
            });

            card.addEventListener("keydown", event => {
                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {
                    event.preventDefault();
                    openMemberModal(card);
                }
            });
        });

        if (modalClose) {
            modalClose.addEventListener("click", closeMemberModal);
        }

        memberModal.addEventListener("click", event => {
            if (event.target === memberModal) {
                closeMemberModal();
            }
        });

        document.addEventListener("keydown", event => {
            if (
                event.key === "Escape" &&
                memberModal.classList.contains("active")
            ) {
                closeMemberModal();
            }
        });

        if (modalContent) {
            modalContent.addEventListener("click", event => {
                event.stopPropagation();
            });
        }
    }


    /* =====================================================
       6. GAMBAR ANGGOTA
       Beri peringatan jika file foto belum ada.
    ===================================================== */

    document.querySelectorAll(".member-photo img").forEach(img => {
        img.addEventListener("error", () => {
            console.warn(
                "Foto anggota tidak ditemukan:",
                img.getAttribute("src")
            );
        });
    });


    /* =====================================================
       7. GALERI GRID
       Membuka gambar dalam modal jika modal gambar tersedia.
    ===================================================== */

    document.querySelectorAll(".gallery-item").forEach(item => {
        item.addEventListener("click", () => {
            const img = item.querySelector("img");

            if (!img) return;

            // Jika ada slideshow, arahkan ke foto yang sesuai.
            if (slideImage) {
                const index = galleryPhotos.findIndex(photo => {
                    return photo.src === img.getAttribute("src");
                });

                if (index !== -1) {
                    showPhoto(index);
                    slideImage.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });
                }
            }
        });
    });


    /* =====================================================
       8. SMOOTH SCROLL NAVIGASI
    ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            if (history.replaceState) {
                history.replaceState(null, "", targetId);
            }
        });
    });


    /* =====================================================
       9. TOMBOL KEMBALI KE ATAS
       Aktif jika tombol #backToTop tersedia di HTML.
    ===================================================== */

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        function updateBackToTop() {
            backToTop.classList.toggle(
                "visible",
                window.scrollY > 400
            );
        }

        window.addEventListener("scroll", updateBackToTop, {
            passive: true
        });

        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

        updateBackToTop();
    }


    /* =====================================================
       10. TAHUN DAN JUMLAH ANGGOTA
       Tidak mengubah isi HTML secara otomatis.
    ===================================================== */

    console.log("Website Angkatan 2024–2027 berhasil dimuat.");
    console.log(
        "Jumlah kartu anggota:",
        document.querySelectorAll(".member-card").length
    );
});
