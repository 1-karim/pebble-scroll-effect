import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis();
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);
console.log("hello");
const revealLayers = document.querySelectorAll(".reveal-layers circle");
const revealSection = document.querySelector(".reveal");

const viewportWidth = window.innerWidth;
const viewportHeight = window.innerHeight;

const layerSpacing = Math.max(viewportWidth * 0.06875, 48);
const finalLayerIndex = revealLayers.length - 1;
const fullCoverRadius = Math.hypot(viewportWidth / 2, viewportHeight) + 2;
const outerLayerMaxRadius = fullCoverRadius + finalLayerIndex * layerSpacing;
const finalLayerStartProgress =
    (finalLayerIndex * layerSpacing) / outerLayerMaxRadius;

const revealEntryOffset = viewportHeight * 0.9;
const pinScrollDistance = revealEntryOffset / (1 - finalLayerStartProgress);
revealSection.style.marginTop = `${pinScrollDistance - viewportHeight}px`;

ScrollTrigger.create({
    trigger: ".pinned",
    start: "top top",
    end: `+=${pinScrollDistance}`,
    pin: true,
    pinSpacing: false,
    onUpdate: (self) => {
        const progress = self.progress;
        const outerLayerRadius = outerLayerMaxRadius * progress;

        revealLayers.forEach((layer, index) => {
            const layerRadius = Math.max(0, outerLayerRadius - index * layerSpacing);
            layer.setAttribute("r", layerRadius);

        });
    },
});