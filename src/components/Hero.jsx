import React from 'react';
import Link from '@docusaurus/Link';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <div className={styles.hero}>
      <div className={styles.heroContent}>
        <div className={styles.badge}>
          <span className={styles.badgeIcon}>🤖</span>
          <span>Embodied Intelligence</span>
        </div>

        <h1 className={styles.heroTitle}>
          Physical AI &amp; <br />
          <span className={styles.gradient}>Humanoid Robotics</span>
        </h1>

        <p className={styles.heroSubtitle}>
          Master the art of building intelligent robots that understand and interact with the real world.
          From ROS 2 fundamentals to voice-controlled manipulation.
        </p>

        <div className={styles.heroButtons}>
          <Link
            className={`button button--primary button--lg ${styles.heroButton}`}
            to="/docs/intro">
            Start Learning 🚀
          </Link>
          <Link
            className={`button button--secondary button--lg ${styles.heroButton}`}
            to="/docs/ros2-intro">
            Explore ROS 2
          </Link>
        </div>

        <div className={styles.features}>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>⚙️</div>
            <div className={styles.featureContent}>
              <h3>ROS 2 Mastery</h3>
              <p>Learn the backbone of modern robotics</p>
            </div>
          </div>

          <div className={styles.feature}>
            <div className={styles.featureIcon}>🎮</div>
            <div className={styles.featureContent}>
              <h3>Simulation First</h3>
              <p>Digital twins in Gazebo & Unity</p>
            </div>
          </div>

          <div className={styles.feature}>
            <div className={styles.featureIcon}>🧠</div>
            <div className={styles.featureContent}>
              <h3>AI Integration</h3>
              <p>Vision-Language-Action models</p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.heroBackground}>
        <div className={styles.gradientOrb1}></div>
        <div className={styles.gradientOrb2}></div>
        <div className={styles.gradientOrb3}></div>
      </div>
    </div>
  );
}
