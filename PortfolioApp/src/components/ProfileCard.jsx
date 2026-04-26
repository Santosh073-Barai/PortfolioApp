import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Github, Linkedin, Twitter } from 'lucide-react';

const ProfileCard = ({ name, role, details, image, accentColor }) => {
  const cardRef = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const card = cardRef.current;
    const box = card.getBoundingClientRect();
    
    const width = box.width;
    const height = box.height;
    
    const mX = e.clientX - box.left;
    const mY = e.clientY - box.top;
    
    x.set((mX / width) - 0.5);
    y.set((mY / height) - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div 
      className="tilt-card-wrapper"
      initial={{ opacity: 0, scale: 0.9, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", type: "spring", stiffness: 100 }}
    >
      <motion.div 
        ref={cardRef}
        className="tilt-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        <div className="profile-img-container" style={{ background: `linear-gradient(45deg, ${accentColor}, #222)` }}>
          <img src={image} alt={name} className="profile-img" />
        </div>
        
        <h2 className="profile-name">{name}</h2>
        <h3 className="profile-role" style={{ color: accentColor }}>{role}</h3>
        
        <p className="profile-details">
          {details}
        </p>

        <div className="social-links">
          <motion.div whileHover={{ scale: 1.2, rotate: 10 }}><Github className="social-icon" size={44} style={{ '--accent-1': accentColor }} /></motion.div>
          <motion.div whileHover={{ scale: 1.2, rotate: -10 }}><Linkedin className="social-icon" size={44} style={{ '--accent-1': accentColor }} /></motion.div>
          <motion.div whileHover={{ scale: 1.2, rotate: 10 }}><Twitter className="social-icon" size={44} style={{ '--accent-1': accentColor }} /></motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProfileCard;
