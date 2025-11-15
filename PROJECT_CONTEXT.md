# RetailHub - Retail Business Website

## Project Overview
A modern, professional website for a retail business targeting general consumers. The website showcases services, pricing, testimonials, and provides easy contact methods for customers.

## Brand Identity
- **Industry**: Retail
- **Target Audience**: General consumers
- **Style**: Modern and professional
- **Color Scheme**: Blue (trust, professionalism) with white and gray neutrals
- **Typography**: Inter font family for clean, readable text

## Key Features

### 1. Social Discovery
- Social media links in header and footer
- Instagram, Facebook, Twitter, LinkedIn integration
- Share functionality for products and content

### 2. Services Showcase
- Quality Products: Curated selection from trusted brands
- Fast Delivery: Quick and reliable shipping
- Secure Payments: Safe payment processing
- 24/7 Support: Dedicated customer service

### 3. Pricing
- Premium Membership at $29/month
- Includes:
  - Free shipping on all orders
  - Exclusive discounts up to 20%
  - Priority support
  - Early access to new products
  - Extended 60-day returns
  - Monthly rewards program
- Stripe integration for secure payments

### 4. Contact Form
- Fields: name, email, phone, message
- Form submission to API endpoint
- Success confirmation message
- Contact information display
- Business hours information

### 5. Testimonials
- Carousel layout with customer reviews
- 6 testimonials with photos and ratings
- Auto-playing slideshow with manual controls

## Technical Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: TypeScript
- **Form Handling**: Native fetch API
- **Payment**: Stripe

## API Endpoints
- Form submissions: `https://deep-api-server-2moiw.kinsta.app/api/form-submissions`
- Payment link: `https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00`

## Design Principles
1. **Clean and Modern**: Generous white space, clear hierarchy
2. **Professional**: Blue color scheme conveys trust
3. **User-Friendly**: Easy navigation and clear CTAs
4. **Responsive**: Mobile-first design approach
5. **Accessible**: Semantic HTML and ARIA labels

## Sections
1. **Navigation**: Sticky header with smooth scroll
2. **Hero**: Full-screen with compelling headline and CTA
3. **Services**: 4-column grid showcasing key features
4. **Testimonials**: Carousel with customer reviews
5. **Pricing**: Single premium plan with detailed benefits
6. **Contact**: Form with contact information
7. **Footer**: Comprehensive links and information

## Conversion Goals
- Drive membership sign-ups
- Increase contact form submissions
- Build trust through testimonials
- Showcase service quality

## Content Strategy
- Clear value propositions
- Social proof through testimonials
- Transparent pricing
- Multiple contact methods
- Professional imagery from Unsplash

## Performance Considerations
- Optimized images from Unsplash
- Lazy loading for images
- Minimal JavaScript
- Fast page loads
- Smooth animations and transitions