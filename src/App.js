import React, { useEffect } from 'react';
import $ from 'jquery'
import './App.css';
import Swiper from 'swiper';
import 'swiper/css';
import Header from './components/header/Header';
import Banner from './components/banner/Banner';
import Footer from './components/footer/Footer';
import Plan from './components/plan/Plan';
import TeamNeeds from './components/team-needs/TeamNeeds';
import Manage from './components/manage/Manage';
import Benefits from './components/benefits/Benefits';
import Faq from './components/faq/Faq';
import BusinessWorkspace from './components/business-workspace/BusinessWorkspace';
function App() {
  useEffect(() => {
    // FIX HEADER ON SCROLL
    const handleHeaderScroll = () => {
      if ($(window).scrollTop() > 0) {
        $('.g_header').addClass('g_shrink');
      } else {
        $('.g_header').removeClass('g_shrink');
      }
    };
    $(window).on('scroll', handleHeaderScroll);
    handleHeaderScroll();
    // MEGA MENU DROPDOWN
    const handleDropdownEnter = function () {
      $(this).find('.dropdown-menu').first().stop(true, true).fadeIn(800);
    };
    const handleDropdownLeave = function () {
      $(this).find('.dropdown-menu').first().stop(true, true).fadeOut(500);
    };
    $('.navbar .navbar-nav .dropdown').on(
      'mouseenter',
      handleDropdownEnter
    );
    $('.navbar .navbar-nav .dropdown').on(
      'mouseleave',
      handleDropdownLeave
    );
    const handleResize = () => {
      if ($(window).width() >= 980) {
        $('.navbar .navbar-nav .dropdown-toggle')
          .off('mouseenter.mega')
          .on('mouseenter.mega', function () {
            $(this).parent().addClass('show');
            $(this).parent().find('.dropdown-menu').addClass('show');
          });
        $('.navbar .navbar-nav .dropdown-menu')
          .off('mouseleave.mega')
          .on('mouseleave.mega', function () {
            $(this).removeClass('show');
            $(this).parent().removeClass('show');
          });
      } else {
        $('.navbar .navbar-nav .dropdown-toggle').off('.mega');
        $('.navbar .navbar-nav .dropdown-menu').off('.mega');
      }
    };
    $(window).on('resize', handleResize);
    handleResize();
    // SCROLL TO TOP
    const handleScrollTop = () => {
      if ($(window).scrollTop() >= 50) {
        $('#return-to-top').stop(true, true).fadeIn(200);
      } else {
        $('#return-to-top').stop(true, true).fadeOut(200);
      }
    };
    const handleReturnClick = () => {
      $('html, body').animate({ scrollTop: 0 }, 200);
    };
    $(window).on('scroll', handleScrollTop);
    $('#return-to-top').on('click', handleReturnClick);
    handleScrollTop();
    // ANIMATION REVEAL
    const animationElements = document.querySelectorAll(
      '.animateThis, .revealText'
    );
    function checkIfInView() {
      const windowHeight = window.innerHeight;
      const windowTopPosition = window.scrollY || window.pageYOffset;
      const windowBottomPosition = windowTopPosition + windowHeight;
      animationElements.forEach((element) => {
        const elementTopPosition =
          element.getBoundingClientRect().top +
          windowTopPosition + 100;
        if (elementTopPosition <= windowBottomPosition) {
          element.classList.add('in-view');
        } else {
          element.classList.remove('in-view');
        }
      });
    }
    window.addEventListener('scroll', checkIfInView);
    window.addEventListener('resize', checkIfInView);
    checkIfInView();
    // REVEAL TEXT ANIMATION
    document.querySelectorAll('.revealText').forEach((el) => {
      if (el.dataset.processed === 'true') return;
      el.dataset.processed = 'true';
      let wordIndex = 0;
      const processNode = (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const words = node.textContent.split(/(\s+)/);
          const fragment = document.createDocumentFragment();
          words.forEach((word) => {
            if (word.trim() === '') {
              fragment.appendChild(
                document.createTextNode(word)
              );
            } else {
              const wordSpan = document.createElement('span');
              wordSpan.className = 'word';
              const innerSpan = document.createElement('span');
              innerSpan.className = 'word-inner';
              innerSpan.textContent = word;
              innerSpan.style.transitionDelay =
                `${wordIndex * 100}ms`;
              wordSpan.appendChild(innerSpan);
              fragment.appendChild(wordSpan);
              wordIndex++;
            }
          });
          node.parentNode.replaceChild(fragment, node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          Array.from(node.childNodes).forEach(processNode);
        }
      };
      Array.from(el.childNodes).forEach(processNode);
    });
    // COUNTER ANIMATION
    const counterBlocks = document.querySelectorAll(
      '.counters-section .security-stay-stats, .counters-section .trust-metrics'
    );
    const reduceCounterMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    function formatCounterValue(value, decimals, grouped) {
      const fixed = decimals
        ? value.toFixed(decimals)
        : String(Math.round(value));
      if (!grouped) return fixed;
      const parts = fixed.split('.');
      const whole = Number(parts[0]).toLocaleString('en-US');
      return parts[1]
        ? whole + '.' + parts[1]
        : whole;
    }
    function buildCounter(strong) {
      const original = strong.textContent;
      const targets = [];
      const pattern = /\d[\d,]*(?:\.\d+)?/g;
      let match;
      while ((match = pattern.exec(original))) {
        const raw = match[0];
        targets.push({
          start: match.index,
          raw: raw,
          value: parseFloat(raw.replace(/,/g, '')),
          decimals: (raw.split('.')[1] || '').length,
          grouped: raw.indexOf(',') !== -1
        });
      }
      function render(progress) {
        if (!targets.length) return;
        let output = '';
        let cursor = 0;
        targets.forEach((target) => {
          const current = target.value * progress;
          output += original.slice(cursor, target.start);
          output += formatCounterValue(
            current,
            target.decimals,
            target.grouped
          );
          cursor = target.start + target.raw.length;
        });
        strong.textContent = output + original.slice(cursor);
      }
      return {
        render,
        finish: () => render(1)
      };
    }
    function playCounters(block) {
      const counters = Array.from(
        block.querySelectorAll('strong')
      ).map(buildCounter);
      const duration = 1800;
      const start = performance.now();
      function frame(now) {
        const progress = Math.min(
          1,
          (now - start) / duration
        );
        const eased = 1 - Math.pow(1 - progress, 3);
        counters.forEach((counter) => {
          counter.render(eased);
        });
        if (progress < 1) {
          requestAnimationFrame(frame);
        } else {
          counters.forEach((counter) => counter.finish());
        }
      }
      counters.forEach((counter) => counter.render(0));
      requestAnimationFrame(frame);
    }
    let counterObserver;
    if (
      counterBlocks.length &&
      !reduceCounterMotion &&
      'IntersectionObserver' in window
    ) {
      counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          playCounters(entry.target);
          counterObserver.unobserve(entry.target);
        });
      }, { threshold: 0.4 });
      counterBlocks.forEach((block) => {
        counterObserver.observe(block);
      });
    }
    // FOOTER MOBILE ACCORDION
    const footerQuery = window.matchMedia(
      '(max-width: 768px)'
    );
    const handleFooterClick = (e) => {
      const title = e.target.closest('.site-footer-title');
      if (!title || !footerQuery.matches) return;
      const col = title.closest('.site-footer-col');
      if (!col) return;
      const isOpen = col.classList.toggle('is-open');
      title.setAttribute(
        'aria-expanded',
        isOpen ? 'true' : 'false'
      );
    };
    function syncFooterDropdowns() {
      document.querySelectorAll('.site-footer-col').forEach((col) => {
        const title = col.querySelector('.site-footer-title');
        if (!title) return;
        if (footerQuery.matches) {
          title.setAttribute(
            'aria-expanded',
            col.classList.contains('is-open') ? 'true' : 'false'
          );
        } else {
          col.classList.remove('is-open');
          title.removeAttribute('aria-expanded');
        }
      });
    }
    document.addEventListener('click', handleFooterClick);
    footerQuery.addEventListener(
      'change',
      syncFooterDropdowns
    );
    syncFooterDropdowns();
    // WORKSPACE APPS SLIDER
  let workspaceAppsSwiper;
  const initWorkspaceAppsSlider = () => {
    const sliderElement = document.querySelector('.workspace-apps-slider');
    if (!sliderElement) return;
    if (workspaceAppsSwiper) {
      workspaceAppsSwiper.destroy(true, true);
    }
    workspaceAppsSwiper = new Swiper('.workspace-apps-slider', {
      slidesPerView: 8,
      spaceBetween: 30,
      loop: true,
      speed: 2000,
  
      autoplay: {
          delay: 1000,
          disableOnInteraction: false,
          reverseDirection: true,
      },
  
      breakpoints: {
          0: {
              slidesPerView: 4,
              spaceBetween: 10,
          },
          576: {
              slidesPerView: 2,
              spaceBetween: 10,
          },
          768: {
              slidesPerView: 3,
              spaceBetween: 15,
          },
          991: {
              slidesPerView: 4,
              spaceBetween: 20,
          },
          1200: {
              slidesPerView: 6,
              spaceBetween: 25,
          },
          1480: {
              slidesPerView: 8,
              spaceBetween: 30,
          },
      },
  });
  };
  initWorkspaceAppsSlider();
    // CLEANUP EVENT LISTENERS
    return () => {
      $(window).off('scroll', handleHeaderScroll);
      $(window).off('scroll', handleScrollTop);
      $(window).off('resize', handleResize);
      $('#return-to-top').off('click', handleReturnClick);
      $('.navbar .navbar-nav .dropdown').off(
        'mouseenter',
        handleDropdownEnter
      );
      $('.navbar .navbar-nav .dropdown').off(
        'mouseleave',
        handleDropdownLeave
      );
      $('.navbar .navbar-nav .dropdown-toggle').off('.mega');
      $('.navbar .navbar-nav .dropdown-menu').off('.mega');
      window.removeEventListener(
        'scroll',
        checkIfInView
      );
      window.removeEventListener(
        'resize',
        checkIfInView
      );
      document.removeEventListener(
        'click',
        handleFooterClick
      );
      footerQuery.removeEventListener(
        'change',
        syncFooterDropdowns
      );
      if (counterObserver) {
        counterObserver.disconnect();
      }
    };
  }, []);
  return (
    <div className="App">
      <Header />
      <Banner />
      <Plan />
      <TeamNeeds />
      <Manage />
      <Benefits />
      <Faq />
      <BusinessWorkspace />
      <Footer />
    </div>
  );
}
export default App;
