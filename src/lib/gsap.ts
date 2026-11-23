import gsap from "gsap"
import { MotionPathPlugin } from "gsap/MotionPathPlugin"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, useGSAP)
gsap.defaults({ ease: "power3.out", duration: 0.7 })

/** Animations only run for people who haven't asked for reduced motion. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)"

export { gsap, ScrollTrigger, MotionPathPlugin, useGSAP }
