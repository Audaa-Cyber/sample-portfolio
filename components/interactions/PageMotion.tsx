"use client";

import { useEffect } from "react";

export default function PageMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const menuButton = document.querySelector<HTMLElement>(".menu-button-3");
    const menu = document.querySelector<HTMLElement>(".navigation-items-2");
    const navigation = document.querySelector<HTMLElement>(".navigation-2");
    const disclaimerTrigger = document.querySelector<HTMLElement>('[data-w-id="98945698-3998-2965-7e21-3766fbf0ff3c"]');
    const disclaimerModal = document.querySelector<HTMLElement>(".modalwrapper");
    const disclaimerClose = disclaimerModal?.querySelector<HTMLElement>(".closearea");
    const disclaimerCloseButton = disclaimerModal?.querySelector<HTMLElement>('[data-w-id="d0005b6c-eee8-acf9-eb8d-63e12db7693a"]');

    const heroWrapper = document.querySelector<HTMLElement>(".preloader-wrapper");
    const heroWordmark = document.querySelector<HTMLElement>(".spaceholder");
    const heroSocial = document.querySelector<HTMLElement>(".div-block-15");
    const heroLogo = document.querySelector<HTMLElement>(".preloader-logo-wrapper");
    const heroOverlay = document.querySelector<HTMLElement>(".overlay.tophero");
    const car = document.querySelector<HTMLElement>("#AboutScroll .topimage");
    const rocket = document.querySelector<HTMLElement>(".rocketcutout");
    const cliffside = document.querySelector<HTMLElement>(".cliffsidecutout");
    const yeti = document.querySelector<HTMLElement>(".yetichillin-cutout");

    let frame = 0;
    let closeTimer = 0;
    let targetHero = 0, currentHero = 0;
    let targetCar = 0, currentCar = 0;
    let targetRocket = 0, currentRocket = 0;
    let targetCliffside = 0, currentCliffside = 0;
    let targetYeti = 0, currentYeti = 0;

    const clamp = (value: number) => Math.max(0, Math.min(1, value));
    const setViewportHeight = () => {
      root.style.setProperty("--vh", `${window.innerHeight * 0.01}px`);
    };

    const setMenuOpen = (open: boolean) => {
      menuButton?.classList.toggle("w--open", open);
      menu?.classList.toggle("w--nav-menu-open", open);
      menu?.classList.toggle("w--open", open);
      menuButton?.setAttribute("aria-expanded", String(open));
      menuButton?.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      if (open) navigation?.setAttribute("data-nav-menu-open", "");
      else navigation?.removeAttribute("data-nav-menu-open");
    };
    const toggleMenu = () => setMenuOpen(!menu?.classList.contains("w--nav-menu-open"));
    const closeMenuFromLink = (event: Event) => {
      if ((event.target as HTMLElement | null)?.closest(".navigation-items-2 a")) setMenuOpen(false);
    };
    const closeMenuOnDesktop = () => {
      if (window.innerWidth > 991) setMenuOpen(false);
    };
    const closeMenuOnOutside = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (target && !menuButton?.contains(target) && !menu?.contains(target)) setMenuOpen(false);
    };

    const closeDisclaimer = () => {
      if (!disclaimerModal || getComputedStyle(disclaimerModal).display === "none") return;
      disclaimerModal.style.opacity = "0";
      closeTimer = window.setTimeout(() => {
        disclaimerModal.style.display = "none";
        document.body.style.overflow = "";
      }, 280);
    };
    const openDisclaimer = (event: Event) => {
      if (!disclaimerModal) return;
      event.preventDefault();
      window.clearTimeout(closeTimer);
      disclaimerModal.style.display = "flex";
      disclaimerModal.style.transition = "opacity 280ms ease";
      disclaimerModal.style.opacity = "0";
      disclaimerModal.setAttribute("role", "dialog");
      disclaimerModal.setAttribute("aria-modal", "true");
      document.body.style.overflow = "hidden";
      disclaimerCloseButton?.setAttribute("role", "button");
      disclaimerCloseButton?.setAttribute("aria-label", "Close disclaimers");
      disclaimerCloseButton?.setAttribute("tabindex", "0");
      window.requestAnimationFrame(() => {
        if (disclaimerModal) disclaimerModal.style.opacity = "1";
      });
    };
    const closeDisclaimerOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        closeDisclaimer();
      }
    };
    const closeDisclaimerFromOverlay = (event: Event) => {
      if (event.target === disclaimerClose) closeDisclaimer();
    };
    const closeDisclaimerOnButtonKey = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        closeDisclaimer();
      }
    };
    const openSwapDapp = (event: MouseEvent) => {
      const trigger = (event.target as HTMLElement | null)?.closest('[data-lofi-open="swap"]');
      if (!trigger) return;
      event.preventDefault();
      window.open("https://mysticyetissui.lofitheyeti.com/", "_blank", "noopener,noreferrer");
    };

    const measureScrollMotion = () => {
      if (heroWrapper) {
        const bounds = heroWrapper.getBoundingClientRect();
        targetHero = clamp(-bounds.top / Math.max(bounds.height, 1));
      }
      if (car) {
        const section = document.getElementById("AboutScroll");
        if (section) {
          const bounds = section.getBoundingClientRect();
          // Webflow action a-12: scroll progress between the viewport's 50% entry/exit lines.
          targetCar = clamp((window.innerHeight * 0.5 - bounds.top) / Math.max(bounds.height, 1));
        }
      }
      const enteringProgress = (element: HTMLElement | null) => {
        if (!element) return 0;
        const bounds = element.getBoundingClientRect();
        // Webflow actions a-13/a-15 start when the element reaches the viewport midpoint.
        return clamp((window.innerHeight * 0.5 - bounds.top) / Math.max(window.innerHeight * 0.5, 1));
      };
      targetRocket = enteringProgress(rocket);
      targetCliffside = enteringProgress(cliffside);
      targetYeti = enteringProgress(yeti);
      if (!frame) frame = window.requestAnimationFrame(animateScrollMotion);
    };

    const animateScrollMotion = () => {
      frame = 0;
      const ease = (current: number, target: number, factor: number) =>
        reduceMotion.matches ? target : current + (target - current) * factor;

      currentHero = ease(currentHero, targetHero, 0.1);
      currentCar = ease(currentCar, targetCar, 0.12);
      currentRocket = ease(currentRocket, targetRocket, 0.1);
      currentCliffside = ease(currentCliffside, targetCliffside, 0.2);
      currentYeti = ease(currentYeti, targetYeti, 0.1);

      // Webflow a-11: hero wordmark, social row, logo art and overlay exit together.
      heroWordmark?.style.setProperty("--hero-scroll-y", `${-200 * currentHero}px`);
      heroWordmark?.style.setProperty("--hero-scroll-blur", `${25 * currentHero}px`);
      heroWordmark?.style.setProperty("--hero-scroll-opacity", String(1 - 0.9 * currentHero));
      heroSocial?.style.setProperty("--hero-scroll-y", `${-5 * currentHero}%`);
      heroSocial?.style.setProperty("--hero-scroll-blur", `${20 * currentHero}px`);
      heroSocial?.style.setProperty("--hero-scroll-opacity", String(1 - 0.75 * currentHero));
      heroLogo?.style.setProperty("--hero-scroll-y", `${-200 * currentHero}px`);
      heroLogo?.style.setProperty("--hero-scroll-blur", `${20 * currentHero}px`);
      heroLogo?.style.setProperty("--hero-scroll-opacity", String(1 - 0.9 * currentHero));
      heroOverlay?.style.setProperty("--hero-overlay-opacity", String(1 - clamp(currentHero / 0.6)));

      // Webflow a-12: car travels diagonally across the About section.
      car?.style.setProperty("--car-x", `${-10 - 50 * currentCar}%`);
      car?.style.setProperty("--car-y", `${50 + 15 * currentCar}%`);
      car?.style.setProperty("--car-scale", String(0.75 + 0.25 * currentCar));

      // Webflow a-13: rocket rises and grows as it enters the viewport.
      rocket?.style.setProperty("--rocket-scroll-x", `${-10 + 10 * currentRocket}%`);
      rocket?.style.setProperty("--rocket-scroll-y", `${15 - 15 * currentRocket}%`);
      rocket?.style.setProperty("--rocket-scroll-scale", String(0.75 + 0.35 * currentRocket));

      // Webflow a-15: the two cutout images move in opposite sections of the scroll.
      cliffside?.style.setProperty("--parallax-y", `${10 - 16 * currentCliffside}%`);
      cliffside?.style.setProperty("--parallax-scale", String(1 + 0.2 * currentCliffside));
      yeti?.style.setProperty("--parallax-y", `${10 - 16 * currentYeti}%`);
      yeti?.style.setProperty("--parallax-scale", String(1 + 0.2 * currentYeti));

      const stillMoving =
        Math.abs(targetHero - currentHero) > 0.001 ||
        Math.abs(targetCar - currentCar) > 0.001 ||
        Math.abs(targetRocket - currentRocket) > 0.001 ||
        Math.abs(targetCliffside - currentCliffside) > 0.001 ||
        Math.abs(targetYeti - currentYeti) > 0.001;
      if (stillMoving) frame = window.requestAnimationFrame(animateScrollMotion);
    };

    const motionTargets = document.querySelectorAll<HTMLElement>(".rocketcutout, .waves-gallery-hero-1");
    const motionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle("is-motion-visible", entry.isIntersecting));
    }, { threshold: 0.12 });
    motionTargets.forEach((element) => motionObserver.observe(element));

    const lazyExchangeCards = Array.from(document.querySelectorAll<HTMLElement>("#HeroExchanges .exchange-logo-pending")).filter((card) => card.querySelector("img[data-src]"));
    const exchangeImageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const img = entry.target as HTMLImageElement;
        const source = img.dataset.src;
        if (!source) return;
        const revealCard = () => img.closest(".cexlink")?.classList.remove("exchange-logo-pending");
        img.addEventListener("load", revealCard, { once: true });
        img.addEventListener("error", revealCard, { once: true });
        img.loading = "eager";
        img.src = source;
        img.removeAttribute("data-src");
        if (img.complete && img.naturalWidth > 0) revealCard();
        exchangeImageObserver.unobserve(img);
      });
    }, { rootMargin: "0px 0px 180px 0px", threshold: 0.01 });
    lazyExchangeCards.forEach((card) => exchangeImageObserver.observe(card));

    setViewportHeight();
    setMenuOpen(false);
    measureScrollMotion();
    menuButton?.addEventListener("click", toggleMenu);
    menu?.addEventListener("click", closeMenuFromLink);
    disclaimerTrigger?.addEventListener("click", openDisclaimer);
    disclaimerClose?.addEventListener("click", closeDisclaimerFromOverlay);
    disclaimerCloseButton?.addEventListener("click", closeDisclaimer);
    disclaimerCloseButton?.addEventListener("keydown", closeDisclaimerOnButtonKey);
    document.addEventListener("keydown", closeDisclaimerOnEscape);
    document.addEventListener("click", openSwapDapp);
    document.addEventListener("click", closeMenuOnOutside);
    window.addEventListener("scroll", measureScrollMotion, { passive: true });
    document.addEventListener("scroll", measureScrollMotion, { passive: true, capture: true });
    window.addEventListener("resize", setViewportHeight, { passive: true });
    window.addEventListener("resize", measureScrollMotion, { passive: true });
    window.addEventListener("resize", closeMenuOnDesktop, { passive: true });
    window.addEventListener("orientationchange", setViewportHeight, { passive: true });
    window.visualViewport?.addEventListener("resize", setViewportHeight);
    reduceMotion.addEventListener?.("change", measureScrollMotion);

    const preloader = document.querySelector<HTMLElement>(".preloader");
    const fallbackTimer = window.setTimeout(() => {
      if (preloader && getComputedStyle(preloader).display !== "none") {
        preloader.style.opacity = "0";
        preloader.style.transition = "opacity 500ms ease";
        window.setTimeout(() => { preloader.style.display = "none"; }, 500);
      }
    }, 3000);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(closeTimer);
      motionObserver.disconnect();
      exchangeImageObserver.disconnect();
      menuButton?.removeEventListener("click", toggleMenu);
      menu?.removeEventListener("click", closeMenuFromLink);
      disclaimerTrigger?.removeEventListener("click", openDisclaimer);
      disclaimerClose?.removeEventListener("click", closeDisclaimerFromOverlay);
      disclaimerCloseButton?.removeEventListener("click", closeDisclaimer);
      disclaimerCloseButton?.removeEventListener("keydown", closeDisclaimerOnButtonKey);
      document.removeEventListener("keydown", closeDisclaimerOnEscape);
      document.removeEventListener("click", openSwapDapp);
      document.removeEventListener("click", closeMenuOnOutside);
      window.removeEventListener("scroll", measureScrollMotion);
      document.removeEventListener("scroll", measureScrollMotion, true);
      window.removeEventListener("resize", setViewportHeight);
      window.removeEventListener("resize", measureScrollMotion);
      window.removeEventListener("resize", closeMenuOnDesktop);
      window.removeEventListener("orientationchange", setViewportHeight);
      window.visualViewport?.removeEventListener("resize", setViewportHeight);
      reduceMotion.removeEventListener?.("change", measureScrollMotion);
      document.body.style.overflow = "";
    };
  }, []);

  return null;
}
