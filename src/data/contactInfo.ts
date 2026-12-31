export interface ContactInfoConfig {
  brandName: string;
  shopName: string;
  tagline: string;
  logoSrc: string;
  logoAlt: string;
  /** Exact confirmed full business address */
  fullAddress: string;
  /** Street/locality portion for compact display */
  streetAddress: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  whatsappAriaLabel: string;
  googleMapsDirectionsHref: string;
  googleMapsEmbedSrc: string;
  googleMapsTitle: string;
}

/**
 * Central editable source of truth for Vini Cakes / The Vini Cake Shop contact,
 * WhatsApp click-to-chat, and Google Maps links using the confirmed business address.
 */
export const CONTACT_INFO: ContactInfoConfig = {
  brandName: 'Vini Cakes',
  shopName: 'The Vini Cake Shop',
  tagline: 'Fresh • Delicious • Made with Love',
  logoSrc: '/images/brand/vini-cakes-logo.png',
  logoAlt: 'Vini Cakes logo',
  fullAddress:
    'The Vini Cake Shop, Vijay Yadav CHL, near Axis ATM, Appa Pada, Malad East, Mumbai, Maharashtra 400097, India.',
  streetAddress:
    'Vijay Yadav CHL, near Axis ATM, Appa Pada, Malad East, Mumbai, Maharashtra 400097, India',
  phoneDisplay: '+91 99203 01823',
  phoneHref: 'tel:+919920301823',
  whatsappHref:
    'https://wa.me/919920301823?text=Hi%20Vini%20Cakes%2C%20I%27d%20like%20to%20enquire%20about%20your%20cakes%20and%20menu.',
  whatsappAriaLabel: 'Chat with Vini Cakes on WhatsApp',
  googleMapsDirectionsHref:
    'https://www.google.com/maps/search/?api=1&query=The+Vini+Cake+Shop%2C+Vijay+Yadav+CHL%2C+near+Axis+ATM%2C+Appa+Pada%2C+Malad+East%2C+Mumbai%2C+Maharashtra+400097%2C+India',
  googleMapsEmbedSrc:
    'https://maps.google.com/maps?q=The%20Vini%20Cake%20Shop%2C%20Vijay%20Yadav%20CHL%2C%20near%20Axis%20ATM%2C%20Appa%20Pada%2C%20Malad%20East%2C%20Mumbai%2C%20Maharashtra%20400097%2C%20India&output=embed',
  googleMapsTitle:
    'Google Maps location for The Vini Cake Shop, Vijay Yadav CHL, near Axis ATM, Appa Pada, Malad East, Mumbai, Maharashtra 400097, India',
};
