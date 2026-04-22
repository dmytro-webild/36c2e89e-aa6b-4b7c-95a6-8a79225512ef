"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Monitor, TrendingUp, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="largeSmall"
        background="aurora"
        cardStyle="outline"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Results",
          id: "metrics",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CiH4Xfzp0lBwuHDPObJrWvrKZ6/uploaded-1776861372451-ecpobk6o.png"
      brandName="Flowly"
      button={{
        text: "Get Started",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "sparkles-gradient",
      }}
      title="Scale Your Growth with Flowly"
      description="Premium web development and high-converting performance marketing for modern brands ready to dominate the digital landscape."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beautiful-afro-american-woman_23-2148332136.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/experienced-senior-female-executive-eyeglasses_1262-5027.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/positive-middle-aged-business-leader-window_1262-5388.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-businessman-conference-room-thinking-about-future_482257-25787.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-wearing-pajamas-while-sitting-bed_273609-13213.jpg",
          alt: "Client 5",
        },
      ]}
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
        {
          text: "View Results",
          href: "#metrics",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "High Performance",
        },
        {
          type: "text",
          text: "Conversion Optimized",
        },
        {
          type: "text",
          text: "Scalable Growth",
        },
        {
          type: "text",
          text: "Data Driven",
        },
        {
          type: "text",
          text: "Modern Design",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="Turning Visions into Digital Reality"
      description="At Flowly, we don't just build websites and run ads; we craft digital ecosystems designed to accelerate your business growth and maximize your ROI."
      bulletPoints={[
        {
          title: "Data-Driven Strategy",
          description: "Every campaign is optimized based on real-time data analysis.",
        },
        {
          title: "Conversion-First Design",
          description: "Websites built with user psychology at their core.",
        },
        {
          title: "Sustainable Growth",
          description: "Strategies designed for long-term scalability and success.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/coworkers-working-office_23-2147807981.jpg?_wi=1"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Paid Ads Mastery",
          description: "High-performing Google and Social Ads.",
          bentoComponent: {
            bentoComponent: "reveal-icon",
            icon: Zap,
          },
          imageSrc: "http://img.b2bpic.net/free-photo/lights-prisms-effect-close-up_23-2148917880.jpg",
          imageAlt: "modern green digital abstract background",
        },
        {
          title: "Conversion Rate Optimization",
          description: "Turning traffic into loyal customers.",
          bentoComponent: {
            bentoComponent: "reveal-icon",
            icon: TrendingUp,
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CiH4Xfzp0lBwuHDPObJrWvrKZ6/uploaded-1776861372451-ecpobk6o.png",
          imageAlt: "modern green digital abstract background",
        },
        {
          title: "Custom Web Solutions",
          description: "Scalable sites for modern business.",
          bentoComponent: {
            bentoComponent: "reveal-icon",
            icon: Monitor,
          },
          imageSrc: "http://img.b2bpic.net/free-photo/coworkers-working-office_23-2147807981.jpg?_wi=2",
          imageAlt: "modern green digital abstract background",
        },
      ]}
      title="Our Core Services"
      description="Powerful capabilities to help your brand stand out in a crowded market."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "150+",
          title: "Completed Projects",
          description: "Websites built and optimized.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=39abp7",
        },
        {
          id: "m2",
          value: "4.5x",
          title: "Average ROAS",
          description: "For all active ad campaigns.",
          imageSrc: "http://img.b2bpic.net/free-vector/aesthetic-business-arrow-logo-template-minimal-graphic-vector_53876-156271.jpg",
        },
        {
          id: "m3",
          value: "200%",
          title: "Traffic Growth",
          description: "Average increase for our clients.",
          imageSrc: "http://img.b2bpic.net/free-psd/novacore-studio-business-card-design-template-template_23-2152009505.jpg",
        },
      ]}
      title="Proven Results"
      description="Numbers that speak for themselves."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          handle: "@sarahj",
          testimonial: "Flowly transformed our digital presence. Incredible results!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-man-smiling-portrait_23-2149280769.jpg",
        },
        {
          id: "t2",
          name: "Mark D.",
          handle: "@markd",
          testimonial: "Professional, data-driven, and highly effective. Highly recommended.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-young-businessman-looking-camera_23-2147839978.jpg",
        },
        {
          id: "t3",
          name: "Elena R.",
          handle: "@elenar",
          testimonial: "Our ROI skyrocketed within three months of working with them.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/person-indian-origin-having-fun_23-2150285285.jpg",
        },
        {
          id: "t4",
          name: "Tom K.",
          handle: "@tomk",
          testimonial: "Excellent service and deep understanding of our market.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-young-businessman_23-2149153813.jpg",
        },
        {
          id: "t5",
          name: "Lydia M.",
          handle: "@lydiam",
          testimonial: "Flowly is truly the best partner for digital growth.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg",
        },
      ]}
      showRating={true}
      title="Loved by Businesses"
      description="What our clients have to say about Flowly."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "TechCorp",
        "StartupXYZ",
        "InnovateLab",
        "GrowthCo",
        "MediaFlow",
        "NetVision",
        "DataPoint",
      ]}
      title="Trusted by Growing Brands"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How long does a website project take?",
          content: "Usually 4-6 weeks depending on complexity.",
        },
        {
          id: "f2",
          title: "Do you offer ongoing ad management?",
          content: "Yes, we specialize in high-converting ad management packages.",
        },
        {
          id: "f3",
          title: "How do you measure success?",
          content: "We focus on tangible metrics like ROI, conversion rates, and leads.",
        },
      ]}
      sideTitle="Questions?"
      sideDescription="Find answers here."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Ready to scale?"
      title="Let's Grow Your Flowly"
      description="Ready to start your digital growth journey? Let's connect."
      buttons={[
        {
          text: "Contact Us Now",
          href: "mailto:hello@flowly.agency",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CiH4Xfzp0lBwuHDPObJrWvrKZ6/uploaded-1776861372451-ecpobk6o.png"
      logoText="Flowly"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Results",
              href: "#metrics",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Web Development",
              href: "#features",
            },
            {
              label: "Paid Media",
              href: "#features",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
