document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const htmlElement = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIconContainer = document.getElementById('theme-icon-container');
  const navButtons = document.querySelectorAll('.nav-btn');
  const sections = document.querySelectorAll('.page-section');
  const videoCards = document.querySelectorAll('.video-card');
  const scrollIndicator = document.getElementById('scroll-indicator');
  const heroVideo = document.getElementById('hero-video');

  // --- Theme Management (Dark & Light Mode) ---
  const getPreferredTheme = () => {
    const savedTheme = localStorage.getItem('mts-theme');
    if (savedTheme) return savedTheme;
    // Default to dark mode for active action sports feel
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  };

  const setTheme = (theme) => {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('mts-theme', theme);
    updateThemeIcon(theme);
  };

  const updateThemeIcon = (theme) => {
    if (theme === 'dark') {
      // Sun icon for dark mode (click to switch to light)
      themeIconContainer.innerHTML = `
        <svg viewBox="0 0 24 24">
          <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.01c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z"/>
        </svg>`;
    } else {
      // Moon icon for light mode (click to switch to dark)
      themeIconContainer.innerHTML = `
        <svg viewBox="0 0 24 24">
          <path d="M12.3 22c5.05 0 9.14-4.1 9.14-9.14 0-3.1-1.55-5.85-3.92-7.5-.47-.33-1.12.1-1 .66a8 8 0 0 1-9.28 9.28c.56.12.99-.53.66-1A9.15 9.15 0 0 0 12.3 22z"/>
        </svg>`;
    }
  };

  // Initialize Theme
  setTheme(getPreferredTheme());

  // Toggle Theme Event
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });


  // --- Hero Sequential Video Playback ---
  if (heroVideo) {
    const heroVideos = [
      'Videos/Double_MTS.mp4',
      'Videos/PXL_20260522_184818915.mp4',
      'Videos/dji_export_20260509_173404_1778340844103_editor.mp4',
      'Videos/dji_mimo_20260509_172506_0_1778340897754_video.mp4'
    ];
    let currentHeroVideoIndex = 0;

    heroVideo.addEventListener('ended', () => {
      currentHeroVideoIndex = (currentHeroVideoIndex + 1) % heroVideos.length;
      heroVideo.src = heroVideos[currentHeroVideoIndex];
      heroVideo.load();
      heroVideo.play().catch(err => console.log('Hero transition autoplay prevented:', err));
    });
  }


  // --- SPA Tab Management ---
  const switchTab = (targetTabId) => {
    // Update active nav button
    navButtons.forEach(btn => {
      if (btn.getAttribute('data-tab') === targetTabId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Handle sections visibility with smooth transition
    sections.forEach(section => {
      if (section.id === targetTabId) {
        section.style.display = 'block';
        // Timeout to let DOM register display before transition opacity
        setTimeout(() => {
          section.classList.add('active');
        }, 50);
      } else {
        section.classList.remove('active');
        // Let CSS opacity transition finish before hiding completely
        setTimeout(() => {
          if (!section.classList.contains('active')) {
            section.style.display = 'none';
          }
        }, 400);
      }
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  navButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTab = button.getAttribute('data-tab');
      switchTab(targetTab);
    });
  });

  // Handle CTA buttons that jump to contact tab
  document.querySelectorAll('.js-go-to-contact').forEach(btn => {
    btn.addEventListener('click', () => {
      switchTab('contact-tab');
    });
  });

  // Scroll to Showcase trigger
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
      const showcaseSection = document.querySelector('.showcase-container');
      if (showcaseSection) {
        showcaseSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }


  // --- Hover Video Playback & Inline Player ---
  videoCards.forEach(card => {
    const video = card.querySelector('.video-card-player');
    if (!video) return; // Skip if it's the TikTok iframe card (Card 5)

    // On Desktop: Play muted preview on hover
    card.addEventListener('mouseenter', () => {
      if (window.innerWidth > 768) {
        if (!card.classList.contains('playing')) {
          video.play().catch(err => console.log('Autoplay blocked:', err));
        }
      }
    });

    card.addEventListener('mouseleave', () => {
      if (window.innerWidth > 768) {
        if (!card.classList.contains('playing')) {
          video.pause();
        }
      }
    });

    // On Click: Unmute, show controls, and play directly on the page
    card.addEventListener('click', (e) => {
      // Prevent click triggers if user clicks standard video control elements directly
      if (e.target.tagName === 'VIDEO' && video.controls) {
        return;
      }

      const isTiktok = card.id === 'card-video-5';

      if (isTiktok) {
        // TikTok card: plays silently in a loop, toggle play/pause, no native controls (100% GEMA copyright safe!)
        if (!card.classList.contains('playing')) {
          card.classList.add('playing');
          video.muted = true;
          video.play().catch(err => console.log('Playback failed:', err));
        } else {
          card.classList.remove('playing');
          video.pause();
        }
      } else {
        // Standard cards: unmute, show controls and play
        if (!card.classList.contains('playing')) {
          card.classList.add('playing');
          video.muted = false; // Unmute sound
          video.controls = true; // Show native player controls
          video.play().catch(err => console.log('Playback failed:', err));
        }
      }
    });

    // Reset overlay when video ends
    video.addEventListener('ended', () => {
      card.classList.remove('playing');
      video.controls = false;
      video.muted = true;
      video.load(); // Reload preview state
    });
  });
});
