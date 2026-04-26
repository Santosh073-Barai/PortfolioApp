import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Code2, Palette, Zap, Globe, Layers, Smartphone } from 'lucide-react';

const services = [
  {
    icon: <Globe size={40} />,
    title: "Web Development",
    desc: "Building highly interactive, scalable, and secure full-stack web applications."
  },
  {
    icon: <Palette size={40} />,
    title: "UI/UX Design",
    desc: "Crafting visually stunning, user-centric interfaces and immersive 3D experiences."
  },
  {
    icon: <Smartphone size={40} />,
    title: "Mobile Apps",
    desc: "Cross-platform mobile applications that run smoothly on iOS and Android."
  },
  {
    icon: <Zap size={40} />,
    title: "Performance Optimization",
    desc: "Lightning fast loading speeds and smooth 60fps animations for web apps."
  },
  {
    icon: <Layers size={40} />,
    title: "Backend Systems",
    desc: "Robust architecture, APIs, and database design for enterprise applications."
  },
  {
    icon: <Code2 size={40} />,
    title: "Clean Code",
    desc: "Maintainable, tested, and highly scalable codebase following best practices."
  }
];

const ServiceCard = ({ svc, idx }) => {
  const cardRef = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    
    const mX = e.clientX - rect.left;
    const mY = e.clientY - rect.top;
    
    x.set((mX / width) - 0.5);
    y.set((mY / height) - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      className="advanced-service-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: idx * 0.1, duration: 0.5, type: 'spring', stiffness: 100 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <div 
        className="advanced-service-content"
        style={{ transform: 'translateZ(50px)' }}
      >
        <motion.div 
          className="service-icon"
          style={{ transform: 'translateZ(30px)' }}
          whileHover={{ scale: 1.2, rotate: 5 }}
        >
          {svc.icon}
        </motion.div>
        <motion.h3 
          className="service-name"
          style={{ transform: 'translateZ(20px)' }}
        >
          {svc.title}
        </motion.h3>
        <motion.p 
          className="service-desc"
          style={{ transform: 'translateZ(10px)' }}
        >
          {svc.desc}
        </motion.p>
      </div>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section className="services-section">
      <motion.h2 
        className="services-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Our Expertise
      </motion.h2>
      
      <div className="services-grid" style={{ perspective: '1000px' }}>
        {services.map((svc, idx) => (
          <ServiceCard key={idx} svc={svc} idx={idx} />
        ))}
      </div>
    </section>
  );
};

export default Services;
