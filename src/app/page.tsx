"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Sparkles, User, Code, Star, Mail, Linkedin, Twitter, Github } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="smallMedium"
      sizing="largeSmallSizeMediumTitles"
      background="noiseDiagonalGradient"
      cardStyle="gradient-bordered"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Portfolio"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Work", id: "features" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitTestimonial
          title="Creative Designer & Developer"
          description="Crafting beautiful, functional digital experiences that make an impact. Specialized in web design, UI/UX, and digital strategy."
          tag="Welcome to my portfolio"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "glowing-orb" }}
          imageSrc="http://img.b2bpic.net/free-psd/autumn-concept-landing-page-template_23-2148644913.jpg"
          imageAlt="Portfolio hero image"
          imagePosition="right"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
          testimonials={[
            {
              name: "Sarah Johnson",              handle: "CEO, TechCorp",              testimonial: "Outstanding work on our brand redesign. Delivered beyond expectations.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-bearded-black-man-wool-suit_613910-16435.jpg?_wi=1",              imageAlt: "Sarah Johnson"
            },
            {
              name: "Michael Chen",              handle: "Founder, Innovation Lab",              testimonial: "Exceptional creativity and attention to detail. Highly recommended.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/business-woman-posing-street_23-2148213468.jpg?_wi=1",              imageAlt: "Michael Chen"
            },
            {
              name: "Emma Rodriguez",              handle: "Marketing Director, GrowthCo",              testimonial: "Professional, creative, and delivered exactly what we needed.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/attractive-blond-business-woman-white-shirt-grey-background_613910-11739.jpg?_wi=1",              imageAlt: "Emma Rodriguez"
            },
            {
              name: "David Kim",              handle: "Product Manager, StartupXYZ",              testimonial: "Best designer we've worked with. Transformed our digital presence.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-modern-male_23-2148514900.jpg?_wi=1",              imageAlt: "David Kim"
            }
          ]}
          testimonialRotationInterval={5000}
          buttons={[
            { text: "Explore Projects", href: "features" },
            { text: "Get In Touch", href: "contact" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          tag="About Me"
          tagIcon={User}
          tagAnimation="slide-up"
          title="Passionate About Creating Digital Excellence"
          description="With 8+ years of experience in digital design and development, I specialize in creating intuitive user experiences and building brands that resonate. I combine strategic thinking with creative execution to deliver solutions that drive real business results. My expertise spans Figma for UI/UX design, React and modern JavaScript frameworks for web development, Webflow for rapid prototyping and CMS-based sites, alongside proficiency in HTML/CSS, design systems, and brand strategy. I've successfully guided clients through complete digital transformations, from concept to launch, ensuring every solution balances aesthetics with functionality."
          metrics={[
            { value: "50+", title: "Projects Completed" },
            { value: "100%", title: "Client Satisfaction" }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/female-entrepreneur-using-laptop-while-having-business-meeting-with-her-colleague-office_637285-6957.jpg"
          imageAlt="About section image"
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardNineteen
          title="Featured Projects"
          description="Explore a selection of my recent work across web design, branding, and digital strategy"
          tag="My Work"
          tagIcon={Code}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              id: 1,
              tag: "Web Design",              title: "E-Commerce Platform Redesign",              subtitle: "Modern, user-centric redesign that increased conversions by 45%",              description: "Led comprehensive UX research and design overhaul of a major e-commerce platform. Implemented new design system, improved navigation, and optimized checkout flow resulting in significant conversion improvements.",              imageSrc: "http://img.b2bpic.net/free-psd/online-expo-web-design-template_23-2149146612.jpg",              imageAlt: "E-Commerce Platform Redesign"
            },
            {
              id: 2,
              tag: "Branding",              title: "Tech Startup Brand Identity",              subtitle: "Complete brand identity including logo, guidelines, and digital assets",              description: "Developed comprehensive brand identity for innovative tech startup. Created modern visual language, brand guidelines, website design, and marketing collateral that positioned the company for successful market launch.",              imageSrc: "http://img.b2bpic.net/free-photo/desk-real-estate-office_23-2147653310.jpg",              imageAlt: "Tech Startup Brand Identity"
            },
            {
              id: 3,
              tag: "Digital Strategy",              title: "Digital Transformation Initiative",              subtitle: "Strategic digital overhaul for traditional retail business",              description: "Designed and implemented digital transformation strategy for established retail company. Created omnichannel experience, mobile app, and enhanced web presence connecting 200k+ customers.",              imageSrc: "http://img.b2bpic.net/free-photo/empowered-business-woman-working-city_23-2149589098.jpg",              imageAlt: "Digital Transformation Initiative"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="What Clients Say"
          description="Trusted by leading brands and startups worldwide"
          tag="Testimonials"
          tagIcon={Star}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "1",              title: "Transformed Our Digital Presence",              quote: "The team completely transformed our digital strategy. Their creative approach combined with technical expertise delivered results we didn't think were possible.",              name: "Sarah Johnson",              role: "CEO, TechCorp",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-bearded-black-man-wool-suit_613910-16435.jpg?_wi=2",              imageAlt: "Sarah Johnson"
            },
            {
              id: "2",              title: "Exceptional Attention to Detail",              quote: "Every pixel was carefully considered. The level of professionalism and attention to detail in every project has been exceptional.",              name: "Michael Chen",              role: "Founder, Innovation Lab",              imageSrc: "http://img.b2bpic.net/free-photo/business-woman-posing-street_23-2148213468.jpg?_wi=2",              imageAlt: "Michael Chen"
            },
            {
              id: "3",              title: "Partner We Can Rely On",              quote: "A true partner who understands our business goals and translates them into beautiful, functional designs. Highly recommended.",              name: "Emma Rodriguez",              role: "Marketing Director, GrowthCo",              imageSrc: "http://img.b2bpic.net/free-photo/attractive-blond-business-woman-white-shirt-grey-background_613910-11739.jpg?_wi=2",              imageAlt: "Emma Rodriguez"
            },
            {
              id: "4",              title: "Game-Changer for Our Brand",              quote: "Working on this project was a pleasure. The designer brought fresh perspectives and executed with precision and creativity.",              name: "David Kim",              role: "Product Manager, StartupXYZ",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-modern-male_23-2148514900.jpg?_wi=2",              imageAlt: "David Kim"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Let's Collaborate"
          tagIcon={Mail}
          tagAnimation="slide-up"
          title="Ready to Start Your Next Project?"
          description="Have a project in mind? I'd love to hear about it. Let's create something amazing together."
          buttons={[
            { text: "Send Me an Email", href: "mailto:hello@portfolio.com" },
            { text: "Schedule a Call", href: "#" }
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Portfolio"
          copyrightText="© 2025 Portfolio. All rights reserved."
          socialLinks={[
            { icon: Linkedin, href: "https://linkedin.com", ariaLabel: "LinkedIn" },
            { icon: Twitter, href: "https://twitter.com", ariaLabel: "Twitter" },
            { icon: Github, href: "https://github.com", ariaLabel: "GitHub" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}