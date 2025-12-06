import React from 'react';
import Layout from '@theme/Layout';
import Hero from '@site/src/components/Hero';

export default function Home() {
  return (
    <Layout
      title="Physical AI & Humanoid Robotics"
      description="Comprehensive guide to building intelligent humanoid robots with ROS 2, AI, and embodied intelligence">
      <Hero />
      <main>
        {/* Additional sections can be added here */}
      </main>
    </Layout>
  );
}
