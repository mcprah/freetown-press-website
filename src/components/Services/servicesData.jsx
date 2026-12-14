const img = (path, alt) => ({ src: `/images/${path}`, alt })

const stationeryGallery = [
  img('bayport-notebook-freetown.webp', 'Bayport branded notebooks'),
  img('bayport-pens-wooden.webp', 'Bayport branded wooden pens'),
  img('awla/awla-conference-power-bank-notebooks.jpeg', 'AWLA conference notebooks'),
  img('ghana-bar/ghana-bar-association-executive-notebook-set.jpeg', 'Ghana Bar Association executive notebook set'),
  img('ghana-bar/ghana-bar-association-branded-notebook-interior.jpeg', 'Interior of a branded notebook'),
  img('national-investment-bank-pen copy.webp', 'National Investment Bank branded pen'),
]

const packagingGallery = [
  img('gift-set/corporate-gift-sets-collection-10.jpeg', 'Packaged corporate gift sets'),
  img('awla/awla-gift-bag-gold-black.jpeg', 'AWLA gift bag with a gold and black border'),
  img('awla/awla-gift-bag-kente-zigzag.jpeg', 'AWLA gift bag with a zigzag kente border'),
  img('awla/awla-gift-bag-kente-classic.jpeg', 'AWLA gift bag with a classic kente border'),
  img('awla/awla-conference-gift-set.jpeg', 'AWLA conference gift box, bag and gift set'),
  img('ghana-bar/ghana-bar-association-conference-souvenir-set.jpeg', 'Ghana Bar Association souvenir box and bag'),
  img('gift-set/corporate-gift-sets-black-collection.jpeg', 'Black corporate gift sets'),
  img('gift-set/corporate-gift-sets-blue-collection.jpeg', 'Blue corporate gift sets'),
]

const eventSuppliesGallery = [
  img('bayport-gazebo-freepress.webp', 'Bayport branded event gazebo'),
  img('dennislaw-backdrop-freetown.webp', 'DennisLaw event backdrop'),
  img('dennislaw-pullup-banner.webp', 'DL Campus pull-up banner'),
  img('dennislaw-teardrop.webp', 'DennisLaw teardrop flag'),
  img('sic-insurance-pullups.webp', 'SIC Insurance pull-up banners'),
  img('sic/sic-insurance-branded-popup-banner.jpeg', 'SIC Insurance pop-up banner'),
]

const bulkOrdersGallery = [
  img('sic/sic-insurance-branded-print-materials.jpeg', 'SIC Insurance print materials ready for delivery'),
  img('awla/awla-conference-power-bank-notebooks.jpeg', 'A batch of AWLA conference notebooks'),
  img('sic/sic-insurance-branded-red-umbrellas.jpeg', 'A batch of SIC Insurance umbrellas'),
  img('kfc/kfc-branded-t-shirt-screen-printing.jpeg', 'KFC T-shirts being screen printed'),
]

const umbrellaGallery = [
  img('umbrellas/branded-golf-umbrella-black.jpeg', 'Black branded golf umbrella'),
  img('umbrellas/branded-umbrella-tricolour.jpeg', 'Tricolour branded umbrella'),
  img('umbrellas/branded-folding-umbrella-black.jpeg', 'Black branded folding umbrella'),
  img('umbrellas/compact-umbrellas-colour-range.jpeg', 'Compact umbrellas in a range of colours'),
  img('umbrellas/compact-umbrellas-hook-handle.jpeg', 'Compact umbrellas with hook handles'),
  img('kfc-umbrella .webp', 'KFC branded umbrella'),
  img('sic/sic-insurance-branded-folding-umbrella.jpeg', 'SIC Insurance folding umbrella'),
  img('sic/sic-insurance-branded-red-umbrellas.jpeg', 'SIC Insurance red umbrellas'),
  img('multichoice/multichoice-dstv-ghana-branded-umbrellas.jpeg', 'DStv Ghana branded umbrellas'),
]

export const services = [
  {
    id: 'branding-marketing',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>,
    title: 'Corporate Branding & Marketing',
    desc: 'We build strong, memorable brands through strategic design and marketing support that communicate clearly and confidently.',
    previewImage: '/images/impact/impact-life-insurance-office-glass-branding.jpeg',
    previewAlt: 'Impact Life Insurance office glass branding',
    tagPreviews: [
      { slug: 'logo-design', label: 'Logo Design', image: '/images/Company Logos/Dennislaw Logo.webp', alt: 'DennisLaw logo design', portfolioId: 'dennislaw', imageFit: 'contain' },
      { slug: 'brand-identity', label: 'Brand Identity', image: '/images/hero-image-printing.webp', alt: 'A coordinated collection of Freetown Press branded materials' },
      { slug: 'brochures', label: 'Brochures', image: '/images/company-souvenirs.webp', alt: 'Printed corporate collateral arranged with branded merchandise', imagePosition: '32% center' },
      { slug: 'social-media', label: 'Social Media', image: '/images/kfc/kfc-coffee-promotional-graphic.jpeg', alt: 'KFC promotional campaign graphic', portfolioId: 'kfc' },
      { slug: 'event-branding', label: 'Event Branding', image: '/images/dennislaw-backdrop-freetown.webp', alt: 'DennisLaw branded event backdrop', portfolioId: 'dennislaw' },
      { slug: 'rebranding', label: 'Rebranding', image: '/images/impact/impact-life-insurance-office-glass-branding.jpeg', alt: 'Impact Life Insurance office glass branding', portfolioId: 'impact' },
    ],
  },
  {
    id: 'printing-merchandise',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="6" y="3" width="12" height="18" rx="1"/><path d="M6 7h12M6 11h12M6 15h12"/></svg>,
    title: 'Premium Printing & Corporate Merchandise',
    desc: 'High-quality printing and customised corporate items crafted to leave a lasting impression.',
    previewImage: '/images/ghana-bar/ghana-bar-association-conference-gift-set.jpeg',
    previewAlt: 'Ghana Bar Association conference gift set',
    tagPreviews: [
      { slug: 'business-cards', label: 'Business Cards', image: '/images/dstv-callcard-mock.webp', alt: 'Printed DStv call cards arranged as a branded card mockup', imagePosition: '20% 72%' },
      { slug: 'banners', label: 'Banners', image: '/images/sic-insurance-pullups.webp', alt: 'SIC Insurance branded pull-up banner', portfolioId: 'sic' },
      { slug: 'branded-apparel', label: 'Branded Apparel', image: '/images/brand-apparel/dstv-for-business-branded-polo-shirt.jpeg', alt: 'DStv for Business branded polo shirt', portfolioId: 'branded-apparel' },
      { slug: 'gift-sets', label: 'Gift Sets', image: '/images/ghana-bar/ghana-bar-association-conference-gift-set.jpeg', alt: 'Ghana Bar Association conference gift set', portfolioId: 'gba' },
      { slug: 'stationery', label: 'Stationery', image: '/images/bayport-notebook-freetown.webp', alt: 'Bayport branded corporate notebook', gallery: stationeryGallery },
      { slug: 'packaging', label: 'Packaging', image: '/images/gift-set/corporate-gift-sets-collection-10.jpeg', alt: 'Collection of packaged corporate gift sets', gallery: packagingGallery },
      { slug: 'annual-reports', label: 'Annual Reports' },
      { slug: 'id-cards', label: 'ID Cards' },
    ],
  },
  {
    id: 'professional-training',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
    title: 'Professional Training',
    desc: 'Practical, industry-relevant programs designed to build skills that stick.',
    previewImage: '/images/who-we-are.webp',
    previewAlt: 'Team reviewing brand materials together',
    tagPreviews: [
      { slug: 'branding-strategy', label: 'Branding Strategy' },
      { slug: 'customer-service', label: 'Customer Service' },
      { slug: 'leadership', label: 'Leadership' },
      { slug: 'sales-skills', label: 'Sales Skills' },
      { slug: 'communication', label: 'Communication' },
    ],
  },
  {
    id: 'business-supplies',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4a2 2 0 012 2v9a2 2 0 01-2 2H6a2 2 0 01-2-2v-1"/></svg>,
    title: 'Business Supplies',
    desc: 'Reliable procurement and supply of high-quality operational materials with consistency and seamless fulfillment.',
    previewImage: '/images/bayport-gazebo-freepress.webp',
    previewAlt: 'Bayport branded event gazebo',
    tagPreviews: [
      { slug: 'event-supplies', label: 'Event Supplies', image: '/images/bayport-gazebo-freepress.webp', alt: 'Bayport branded event gazebo', gallery: eventSuppliesGallery },
      { slug: 'bulk-orders', label: 'Bulk Orders', image: '/images/sic/sic-insurance-branded-print-materials.jpeg', alt: 'SIC Insurance branded print materials prepared as a coordinated order', gallery: bulkOrdersGallery },
      { slug: 'umbrellas', label: 'Umbrellas', image: '/images/umbrellas/branded-golf-umbrella-black.jpeg', alt: 'Black branded golf umbrella', gallery: umbrellaGallery },
    ],
  },
]
