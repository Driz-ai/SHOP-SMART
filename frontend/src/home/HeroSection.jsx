
import pic from "../assets/jjj.png"

import { FaPlay } from "react-icons/fa6"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import "./HeroSection.css"

function CountUp({ end, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime = null
    let animationFrame

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      )

      const easeOut = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(easeOut * end))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration])

  return <>{count.toLocaleString()}{suffix}</>
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 }
  }
}

function HeroSection() {
  return (
    <section className="hero">

      <motion.div
        className="hero-image"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2 }}
      >
        <img src={pic} alt="Hero background" />
      </motion.div>

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <motion.div
          className="offer"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <span className="offer-dot"></span>
            LIMITED TIME OFFER — UP TO 30% OFF

        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          TAKE THE
          <span> LONG WAY</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
        >
          A little less routine. A little more you.
        </motion.p>

        <motion.div
          className="hero-buttons"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6 }}
        >
          <button className="shop-btn">
            Shop Now
          </button>

          <button className="explore-btn">
            <FaPlay />
            Explore Categories
          </button>
        </motion.div>

        <motion.p
          className="shipping"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.8 }}
        >
          FREE SHIPPING ON ORDERS OVER $100
        </motion.p>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div>
            <h2><CountUp end={1000} suffix="+" /></h2>
            <p>Registered Users</p>
          </div>

          <div>
            <h2><CountUp end={10000} suffix="+" /></h2>
            <p>Products Sold</p>
          </div>

          <div>
            <h2><CountUp end={500} suffix="+" /></h2>
            <p>Happy Customers</p>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default HeroSection
