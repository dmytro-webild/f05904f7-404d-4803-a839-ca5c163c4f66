"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Award, Clock, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumLargeSizeLargeTitles"
        background="grid"
        cardStyle="gradient-radial"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Kunafa World Hyderabad"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "gradient-bars",
      }}
      title="Authentic Middle Eastern Kunafa in Hyderabad"
      description="Freshly baked, crispy, cheesy and loaded with premium flavors. Experience the taste of authentic Kunafa at Kunafa World Hyderabad."
      tag="As seen on Shark Tank India"
      buttons={[
        {
          text: "Order Now",
          href: "#",
        },
        {
          text: "Visit Us",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/turkish-dessert-kadayif-plate-blue-table_114579-90035.jpg",
          imageAlt: "Authentic Kunafa",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-female-cook-mixing-eggs-dough-dark-pastry-cake-pie-worker-hotcake-dough-cuisine-job_179666-43859.jpg",
          imageAlt: "Live Preparation",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/belgian-waffle-kadayif-corn-rings-plate-marble_114579-70953.jpg",
          imageAlt: "Belgian waffle, kadayif and corn rings on plate on marble.",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/turkish-dessert-kadayif-plate-blue_114579-70930.jpg",
          imageAlt: "Turkish dessert kadayif on a plate on blue.",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-cake-slice-yummy-baked-inside-plate_140725-27802.jpg",
          imageAlt: "A top view cake slice yummy and baked inside plate",
        },
      ]}
      rating={5}
      ratingText="Top rated dessert spot"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="About Kunafa World"
      description="Kunafa World Hyderabad brings the rich taste of Middle Eastern desserts to food lovers across Hyderabad. From classic cheese kunafa to Nutella and Lotus Biscoff specials, every dessert is freshly prepared with premium ingredients and authentic flavors. 100% Vegetarian • Freshly Made • Premium Desserts"
      imageSrc="http://img.b2bpic.net/free-photo/cheese-cake-with-cup-hot-coffee-coffee-shop_1150-6438.jpg"
      imageAlt="Our Cafe"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Classic",
          name: "Classic Cheese Kunafa",
          price: "Delicious",
          rating: 5,
          reviewCount: "1k+",
          imageSrc: "http://img.b2bpic.net/free-photo/turkish-traditional-kunefe-plate_140725-1429.jpg",
        },
        {
          id: "p2",
          brand: "Special",
          name: "Nutella Kunafa",
          price: "Premium",
          rating: 5,
          reviewCount: "800+",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-turkish-dessert-fried-ice-cream-covered-with-chocolate-syrup-table_140725-10336.jpg",
        },
        {
          id: "p3",
          brand: "Special",
          name: "Lotus Biscoff Kunafa",
          price: "Trending",
          rating: 5,
          reviewCount: "900+",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-caramel-peanut-cake-with-peanuts-caramel-candies-top-view_114579-9702.jpg",
        },
        {
          id: "p4",
          brand: "Classic",
          name: "Crunchy Kunafa",
          price: "Standard",
          rating: 4,
          reviewCount: "500+",
          imageSrc: "http://img.b2bpic.net/free-photo/eastern-sweets-assorted-traditional-turkish-delight-with-nuts_114579-18895.jpg",
        },
        {
          id: "p5",
          brand: "Cone",
          name: "Mini Kunafa Cones",
          price: "Snack",
          rating: 5,
          reviewCount: "600+",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-chocolate-cake-along-with-crackers-cookies-colorful-background-cookie-biscuit-sugar-sweet-color_140725-22263.jpg",
        },
        {
          id: "p6",
          brand: "Special",
          name: "Chocolate Kunafa",
          price: "Rich",
          rating: 5,
          reviewCount: "750+",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-delicious-chocolate-cake_23-2148549963.jpg",
        },
      ]}
      title="Our Best Sellers"
      description="Indulge in our range of freshly prepared premium desserts."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNineteen
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          tag: "Fresh",
          title: "Freshly baked",
          subtitle: "Live Prep",
          description: "Prepared fresh to order for ultimate crispiness.",
          imageSrc: "http://img.b2bpic.net/free-photo/fresh-kunefe-table_140725-8238.jpg",
          imageAlt: "Fresh",
        },
        {
          tag: "Quality",
          title: "Premium Ingredients",
          subtitle: "100% Veg",
          description: "We only use the finest ingredients for our desserts.",
          imageSrc: "http://img.b2bpic.net/free-photo/crop-woman-holding-bowl-with-macaroons_23-2147787055.jpg",
          imageAlt: "Premium",
        },
        {
          tag: "Hygiene",
          title: "Safe Service",
          subtitle: "Hygienic",
          description: "High standards of kitchen cleanliness.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-female-cook-pouring-sugar-powder-dried-pineapple-rings-dark-fruit-job-pastry-cake-pie-bakery-cooking_179666-43882.jpg",
          imageAlt: "Clean",
        },
      ]}
      title="Why Customers Love Us"
      description="Authentic Middle Eastern dessert experience in the heart of Hyderabad."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          icon: Star,
          title: "Rating",
          value: "4.8/5",
        },
        {
          id: "m2",
          icon: Award,
          title: "Shark Tank",
          value: "Featured",
        },
        {
          id: "m3",
          icon: Clock,
          title: "Open Daily",
          value: "10+ hrs",
        },
      ]}
      title="Serving Smiles Daily"
      description="Established in 2019, bringing joy to our customers."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Rahul P.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-taking-photos_23-2149250044.jpg",
        },
        {
          id: "t2",
          name: "Ananya S.",
          imageSrc: "http://img.b2bpic.net/free-photo/friendly-coffee-shop-waiter-standing-with-raised-hands-place-your-sign-logo-standing-yellow-background_1258-41035.jpg",
        },
        {
          id: "t3",
          name: "Vikram K.",
          imageSrc: "http://img.b2bpic.net/free-photo/curly-haired-beautiful-woman-bites-lips-looks-appetizing-piece-cake-with-raspberries-has-sweet-tooth-feels-temptation-eat-delicious-dessert-isolated-blue-background-sugar-addiction_273609-61590.jpg",
        },
        {
          id: "t4",
          name: "Sneha R.",
          imageSrc: "http://img.b2bpic.net/free-photo/elevated-view-brown-herbal-tea-cups-saucer-neon-backdrop_23-2148091827.jpg",
        },
        {
          id: "t5",
          name: "Manoj V.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-african-american-woman-cafe_273609-5054.jpg",
        },
      ]}
      cardTitle="Customer Reviews"
      cardTag="What they say"
      cardAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Visit Us"
      title="Kunafa World Hyderabad"
      description="📍 Tolichowki, Hyderabad | 📞 +91 98441 43964 | 🕒 Open Daily: 1:30 PM – 12 Midnight"
      buttons={[
        {
          text: "Get Directions",
          href: "#",
        },
        {
          text: "Call Now",
          href: "tel:+919844143964",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Kunafa World"
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Follow Us",
          items: [
            {
              label: "Instagram",
              href: "https://www.instagram.com",
            },
            {
              label: "Order on Swiggy",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2026 Kunafa World Hyderabad | All Rights Reserved"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
