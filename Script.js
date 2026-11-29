/* ==========================================================================
   Homestay Daddy — Interactive Portfolio, Sliders, Deep-Links & Inquiry Modal
   ========================================================================== */

// Direct Host Contact Constants
const DIRECT_WHATSAPP_NUMBER = '918437753264';
const RESERVATIONS_EMAIL = 'Bookings@Homestaydaddy.com';
const INSTAGRAM_WEB_URL = 'https://www.instagram.com/homestay_daddy/';
const INSTAGRAM_APP_URL = 'instagram://user?username=homestay_daddy';

// Open Gmail Compose Window (Mobile Gmail App / Gmail Web Compose)
function openGmailCompose(event, subject = '', body = '') {
    if (event) event.preventDefault();

    const params = new URLSearchParams({
        view: 'cm',
        fs: '1',
        to: RESERVATIONS_EMAIL
    });
    if (subject) params.set('su', subject);
    if (body) params.set('body', body);

    const gmailWebUrl = `https://mail.google.com/mail/?${params.toString()}`;
    const isAndroid = /Android/i.test(navigator.userAgent);
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isAndroid) {
        const intentUrl = `intent://co?to=${encodeURIComponent(RESERVATIONS_EMAIL)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}#Intent;scheme=mailto;package=com.google.android.gm;end`;
        window.location.href = intentUrl;
        return;
    }

    if (isIOS) {
        const gmailIosUrl = `googlegmail:///co?to=${encodeURIComponent(RESERVATIONS_EMAIL)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        const start = Date.now();
        window.location.href = gmailIosUrl;
        setTimeout(() => {
            if (!document.hidden && Date.now() - start < 2000) {
                window.location.href = gmailWebUrl;
            }
        }, 900);
        return;
    }

    window.open(gmailWebUrl, '_blank', 'noopener,noreferrer');
}

// Mobile-Friendly Instagram Redirect (App Deep-Link + Web Fallback)
function openInstagramProfile(event) {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (!isMobile) return; // Standard target="_blank" web navigation on desktop

    event.preventDefault();
    const start = Date.now();
    window.location.href = INSTAGRAM_APP_URL;

    setTimeout(() => {
        if (!document.hidden && Date.now() - start < 2000) {
            window.location.href = INSTAGRAM_WEB_URL;
        }
    }, 900);
}

// Ordered Destinations Configuration: Kasauli, HP > Shimla, HP > Goa > Mussoorie
const destinations = [
    {
        id: 'kasauli',
        name: 'Kasauli, HP',
        subtitle: 'Pine-scented ridges, sunset valley balconies, and serene Himalayan escapes in Himachal Pradesh.',
        icon: 'trees'
    },
    {
        id: 'shimla',
        name: 'Shimla, HP',
        subtitle: 'Colonial hill charm, cedar-lined slopes, and panoramic mountain retreats in the Queen of Hills.',
        icon: 'mountain-snow'
    },
    {
        id: 'goa',
        name: 'Goa',
        subtitle: 'Sun-drenched coastal stays, breezy verandas, and laid-back tropical living near iconic beaches.',
        icon: 'sun'
    },
    {
        id: 'mussoorie',
        name: 'Mussoorie',
        subtitle: 'Misty Doon Valley overlooks, cozy hillside residences, and tranquil Uttarakhand getaways.',
        icon: 'cloud-sun'
    }
];

// Curated Properties Portfolio
const properties = [
    {
        id: 'marcus-2bhk-jacuzzi',
        destination: 'kasauli',
        name: 'The Marcus 2BHK AC Flat · Indoor Heated Jacuzzi · Homestay Daddy',
        badge: 'Indoor Heated Jacuzzi',
        location: 'Dharampur · Kasauli, HP',
        rating: '4.95',
        price: 7500,
        cleaningFee: 1000,
        guests: 4,
        bedrooms: 2,
        bathrooms: 2,
        specsText: '4 Guests • 2 Bedrooms • 2 Washrooms • Elevator & Parking',
        tagline: 'Pine-scented 2 BHK AC apartment in Dharampur (10 km from Kasauli Mall Road) featuring an ₹11 Lakh Jaquar indoor heated jacuzzi, wide hill-view balcony, elevator access, and in-room dining.',
        description: 'Located amidst nature, where wind is pine scented and chirping of birds feels like a melody. This beautiful home offers an elegant 2 Bedroom Space with an Indoor Heated Jacuzzi, stylish decor and Modern Amenities. Relax indoors in your private heated Jaquar jacuzzi or step out onto the wide balcony to embrace the marvelous beauty of the hills. Apartments are air conditioned. Welcome Home away from away!',
        airbnbUrl: 'https://www.airbnb.co.in/rooms/1747781979003847889?adults=4&check_in=2026-12-11&check_out=2026-12-13&children=0&infants=0&pets=0&wishlist_item_id=11006720524502&source_impression_id=p3_1795865362_P3QCyWmuHhTC0pAQ&previous_page_section_name=1000',
        images: [
            'https://a0.muscache.com/im/pictures/hosting/Hosting-1747781979003847889/original/44717945-5f2c-4657-adf7-106f903e1750.png?im_w=1680',
            'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80'
        ],
        imageCaptions: [
            'The Marcus 2BHK AC Flat · Indoor Heated Jacuzzi & Hill Views',
            'Pine-Scented Hills & Wide Balcony View',
            'Reheating Kitchenette (Microwave & Refrigerator)',
            'Air-Conditioned Bedroom Suite'
        ],
        amenities: [
            'Indoor Heated Jacuzzi (Jaquar Company — ₹11 Lakh luxury installation)',
            'Air-conditioned 2 BHK apartment with tastefully designed living area & wide hill-view balcony',
            'Brand-new building accessible by both Elevator (Lift) and stairs',
            'In-room dining (à la carte menu service) & daily housekeeping',
            'Kitchenette for reheating food (Microwave, refrigerator & basic crockery; no active cooking)',
            'Geysers, fresh towels, toiletries & ample dedicated parking space'
        ],
        guestAccess: 'Entire 2 BHK apartment, Lobby/Reception Area, Lifts, staircase, and dedicated Parking.',
        rules: [
            'Location: Dharampur, 1.5 km from the main Highway (motorable lock-tiled approach road accessible by any car; narrow stretch) and 10 km from Kasauli Mall Road. Caretaker available to guide you.',
            'Dining & Kitchenette: Microwave, fridge, and basic crockery provided for reheating only (no provision for cooking inside). À la carte in-room dining available.',
            'Strict No-Smoking Indoors: Smoking (including hookah) is strictly prohibited inside the apartment due to handpicked articles and upholstered furniture. Smokers may use the balcony with an ashtray only.'
        ]
    },
    {
        id: 'manifest-3bhk-penthouse',
        destination: 'kasauli',
        name: 'The Manifest 3BHK Penthouse · Indoor Heated Jacuzzi · Homestay Daddy',
        badge: '3BHK Penthouse · Indoor Jacuzzi',
        location: 'Dharampur · Kasauli, HP',
        rating: '4.97',
        price: 9500,
        cleaningFee: 1200,
        guests: 6,
        bedrooms: 3,
        bathrooms: 3,
        specsText: '6 Guests • 3 Bedrooms • 3 Washrooms • Penthouse w/ Elevator',
        tagline: 'Modern 3 BHK air-conditioned penthouse in Dharampur (10 km from Kasauli Mall Road) featuring an ₹11 Lakh Jaquar indoor heated jacuzzi, wide hill-view balcony, elevator access, and in-room dining.',
        description: 'Located amidst nature, where wind is pine scented and chirping of birds feels like a melody. This beautiful home offers an elegant 3 Bedroom Space with an Indoor Heated Jacuzzi, stylish decor and Modern Amenities. Unwind indoors in your private heated Jaquar jacuzzi or sit out on the wide balcony to embrace the marvelous beauty of the hills. Apartments are air conditioned. Welcome Home away from away!',
        airbnbUrl: 'https://www.airbnb.co.in/rooms/1747729505825563430',
        images: [
            'https://a0.muscache.com/im/pictures/hosting/Hosting-1747729505825563430/original/c2c01071-7247-469c-98eb-5ea23ce47cd8.png?im_w=1680',
            'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80'
        ],
        imageCaptions: [
            'The Manifest 3BHK Penthouse · Indoor Heated Jacuzzi & Hill Views',
            'Wide Balcony & Pine-Scented Valley Panorama',
            'Reheating Kitchenette (Microwave & Refrigerator)',
            'Air-Conditioned Penthouse Bedroom Suite'
        ],
        amenities: [
            'Indoor Heated Jacuzzi (Jaquar Company — ₹11 Lakh luxury installation)',
            'Air-conditioned 3 BHK penthouse with tastefully designed living area & wide hill-view balcony',
            'Brand-new building accessible by both Elevator (Lift) and stairs',
            'In-room dining (à la carte menu service) & daily housekeeping',
            'Kitchenette for reheating food (Microwave, refrigerator & basic crockery; no active cooking)',
            'Geysers, fresh towels, toiletries & ample dedicated parking space'
        ],
        guestAccess: 'Guests can access the entire 3 BHK penthouse apartment, Lobby/Reception Area, Lifts, staircase, and dedicated Parking.',
        rules: [
            'Jacuzzi Use: Shampoo or any foam is strictly not allowed in the jacuzzi to prevent damage to its filters. Jacuzzi use is permitted from 10:00 AM to 10:30 PM (no attendant available to assist after 10:30 PM).',
            'Location: Dharampur, 1.5 km from the main Highway (motorable lock-tiled approach road accessible by any car; narrow stretch) and 10 km from Kasauli Mall Road. Caretaker available to guide you.',
            'Dining & Kitchenette: Microwave, refrigerator, and basic crockery provided for reheating only (no provision for cooking inside). À la carte meals served on a menu basis.',
            'Strict No-Smoking Indoors: Smoking (including hookah) is strictly prohibited inside the premises due to handpicked articles and upholstered furniture. Smokers may use the balcony with an ashtray only.'
        ]
    },
    {
        id: 'the-orchard-5bhk-shimla',
        destination: 'shimla',
        name: 'The Orchard · 5BHK House Shimla · Homestay Daddy',
        badge: '5BHK Single-Floor · Scenic Views',
        location: 'Shimla, Himachal Pradesh',
        rating: '4.95',
        price: 13500,
        cleaningFee: 1500,
        guests: 10,
        bedrooms: 5,
        bathrooms: 5,
        specsText: '10 Guests • 5 Bedrooms • 5 En-Suite Baths • Ground Parking',
        tagline: 'Single-floor 5 BHK house amidst nature in Shimla featuring huge toughened-glass valley windows, King-size bedrooms with Smart TVs, attached balconies, and on-site chef service.',
        description: 'Located amidst nature, The ORCHARD is a 5 Bedroom House in Shimla. Enjoy the scenic views the house offers through its windows and balconies. No home in the hills feels like one without being able to rejoice in a bonfire—relax with the whole family at this peaceful place to stay.',
        airbnbUrl: 'https://www.airbnb.co.in/rooms/687424712958169241',
        images: [
            'https://a0.muscache.com/im/pictures/miso/Hosting-687424712958169241/original/2a6f9cc9-3412-49fe-8ad0-ec496672f8c3.jpeg?im_w=1680',
            'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80'
        ],
        imageCaptions: [
            'The Orchard 5BHK House · Shimla Valley View',
            'Huge Toughened-Glass Panorama',
            'Living Area & Dining Lounge',
            'King-Size Bedroom with En-Suite Bath'
        ],
        amenities: [
            'Entire 5 BHK house set on a single floor with ground-floor parking space',
            '5 bedrooms with King-size beds, Smart TVs, full-length mirrors, wardrobes & 5 en-suite bathrooms',
            'Attached balconies in 3 bedrooms + main living room with huge toughened-glass valley views',
            'Living area with Smart TV, refrigerator, RO water, microwave & basic crockery',
            'Professional staff, room service, housekeeping, table fans, geysers, towels & toiletries',
            'Separate on-site professional kitchen serving à la carte meals + optional bonfire (₹1,500)'
        ],
        guestAccess: 'Guests can access the entire single-floor 5 BHK house and ground-floor parking space.',
        rules: [
            'Food & Dining: RO, microwave, refrigerator, and basic crockery are provided. Self-cooking inside the house is not allowed—our separate professional kitchen serves fresh meals on a menu basis, and nearby restaurants also deliver.',
            'Bonfire & Hygiene: Bonfire can be arranged on an extra chargeable basis of ₹1,500. Every home is sanitized prior to guest arrival.',
            'Home Truths: The caretaker stays on the premises of the same property to assist you. Jio and Airtel mobile networks work fairly well at the location.'
        ]
    },
    {
        id: 'the-mulberry-5bhk-shimla',
        destination: 'shimla',
        name: 'The Mulberry · 5BHK House Shimla · Homestay Daddy',
        badge: '5BHK · 6 Balconies & Valley View',
        location: '4.7 km from Mall Road Lift · Shimla, HP',
        rating: '4.96',
        price: 14000,
        cleaningFee: 1500,
        guests: 10,
        bedrooms: 5,
        bathrooms: 5,
        specsText: '10 Guests • 5 Bedrooms • 5 En-Suite Baths • All-Room Balconies',
        tagline: 'Registered 5 BHK entire 2nd-floor retreat 4.7 km from Shimla Mall Road Lift, featuring toughened-glass mountain views, attached balconies in all 5 rooms + living area, and on-site dining.',
        description: 'We are a Registered Homestay Brand named "Homestay DaDDy", committed to providing the Best Homestay Experience. The MULBERRY is located in a peaceful and scenic location, 4.7 km from Mall Road Lift by road and 6 km from The Ridge, offering stunning views of mountains and plantations along with the luxury of a hotel and comfort of a home.',
        airbnbUrl: 'https://www.airbnb.co.in/rooms/696980080821187955',
        images: [
            'https://a0.muscache.com/im/pictures/miso/Hosting-696980080821187955/original/da18c7cc-1a5a-4334-a3a6-a7ff3b9938d7.jpeg?im_w=1680',
            'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80'
        ],
        imageCaptions: [
            'The Mulberry 5BHK House · Shimla Plantation & Mountain View',
            'Toughened-Glass Mountain & Plantation Panorama',
            '2nd Floor Living Lounge & Balcony',
            'King-Size Bedroom with En-Suite Bath'
        ],
        amenities: [
            'Entire 2nd-floor 5 BHK residence (single-level living via stairs; ground-floor parking with caretaker assistance)',
            '5 bedrooms with King-size beds, Smart TVs, table fans, full-length mirrors, wardrobes & 5 en-suite baths',
            'Attached balconies in all 5 bedrooms PLUS the living room with huge toughened-glass mountain views',
            'Smart TV in lobby & all bedrooms, refrigerator, RO water, microwave & basic crockery',
            'Professional staff, room service, housekeeping, geysers, towels & toiletries',
            'Separate on-site professional kitchen serving à la carte meals + optional bonfire (₹1,500)'
        ],
        guestAccess: 'Guests can access the entire 2nd-floor 5 BHK space and ground-floor parking area (guests must climb stairs to reach the 2nd floor; caretaker assists with ground-floor car parking).',
        rules: [
            'Access & Location: Located 4.7 km from Shimla Mall Road Lift by road and 6 km from The Ridge. Guests climb stairs to the 2nd-floor residence; ground-floor parking available with caretaker help.',
            'Food & Bonfire: RO, microwave, refrigerator, and basic crockery provided (no self-cooking inside). Our separate professional kitchen serves à la carte meals, or you may order from nearby restaurants. Bonfire available at ₹1,500 extra.',
            'Home Truths & Hygiene: Sanitized prior to every arrival. Caretaker stays on the premises of the same property. Jio and Airtel mobile networks work fairly well.'
        ]
    },
    {
        id: 'nostalgia-3bhk-goa',
        destination: 'goa',
        name: 'Nostalgia · 3BHK Jacuzzi · Baga Beach 3KM · Homestay Daddy',
        badge: '3BHK · Jacuzzi & Pool',
        location: 'Near Baga Beach (2.5–3 KM) · Goa',
        rating: '4.92',
        price: 8500,
        cleaningFee: 1200,
        guests: 6,
        bedrooms: 3,
        bathrooms: 3,
        specsText: '6 Guests • 3 Bedrooms • 3 Washrooms • 4th Floor w/ Lift',
        tagline: '3 BHK apartment 2.5–3 km from Baga Beach featuring a private non-heated jacuzzi, society swimming pool & gym access, 4-seater dining, and full generator/inverter backup.',
        description: 'We are a Registered Homestay Brand named "HomestayDaddy" committed to providing the Best Homestay Experience. Beautifully designed 3 BHK Apartment with private Jacuzzi (Non-Heated)—a home away from home with a vacation feel. Enjoy the fun vibes of Goa and relaxing pool time with your loved ones just 2.5–3 km from Baga Beach, Fort Aguada Beach, and St. Alex Church.',
        airbnbUrl: 'https://www.airbnb.co.in/rooms/40445234',
        images: [
            'https://a0.muscache.com/im/pictures/hosting/Hosting-40445234/original/faa0b990-8861-4fd6-b867-526914494bc7.png?im_w=960',
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80'
        ],
        imageCaptions: [
            'Nostalgia 3BHK · Private Jacuzzi & Living Area',
            'Goa Retreat Living Space',
            'Society Swimming Pool & Open Grounds',
            'Air-Conditioned Bedroom Suite'
        ],
        amenities: [
            'Private Jacuzzi (Non-Heated — operate in 30–45 min intervals with a 15 min rest gap)',
            'Access to Society Swimming Pool (10:00 AM – 8:00 PM), Gym & open walking areas',
            'Kitchen with induction, microwave, kettle & basic utensils + 4-chair dining table (self-service, no cook)',
            '4th Floor apartment with Elevator (Lift) access & sanitized prior to every check-in',
            'Full Generator backup (10–20 sec switchover for entire flat incl. AC) + 2-hour inverter backup',
            'Daily cleaning on request (subject to caretaker availability); linen/towel refresh every 2+ days on request'
        ],
        guestAccess: 'Guests have exclusive access to the Entire 3 BHK Apartment (4th floor with lift) plus shared society Gym, Swimming Pool (10:00 AM – 8:00 PM), and open walking areas. Note: Dining table seats 4 guests only; one bedroom features an interior lockable glass door with thick privacy curtains.',
        rules: [
            'Pool & Jacuzzi Rules: Pool hours 10:00 AM – 8:00 PM; proper swimwear mandatory (no T-shirts, jeans, or salwaar); shower before entering; no lifeguard (adult supervision required under 14 yrs). Drinking/alcohol, food, loud music, diving, or pets are strictly prohibited at the pool & jacuzzi area (₹5,000 society fine).',
            'Strict No-Smoking Indoors: Smoking is strictly prohibited inside the apartment (₹10,000 fine; use balcony only and protect sofa upholstery).',
            'Check-Out & Care: Uninformed/unsanctioned late check-out invites a half-day rent penalty. Mild daytime renovation noise from nearby apartments may occasionally occur.'
        ]
    },
    {
        id: 'sandcastle-3bhk-goa',
        destination: 'goa',
        name: 'SandCastle · 3BHK Jacuzzi · Baga Beach 3KM · Homestay Daddy',
        badge: '3BHK · Private Jacuzzi & Pool',
        location: 'Near Baga Beach (2.5–3 KM) · Goa',
        rating: '4.94',
        price: 8500,
        cleaningFee: 1200,
        guests: 6,
        bedrooms: 3,
        bathrooms: 3,
        specsText: '6 Guests • 3 Bedrooms • 3 Washrooms • 5th Floor w/ Lift',
        tagline: 'Classic 3 BHK apartment 2.5–3 km from Baga Beach featuring a private non-heated jacuzzi, well-equipped kitchen, society swimming pool & gym access, and full generator/inverter backup.',
        description: 'We are a Registered Homestay Brand named "HomestayDaddy" committed to providing the Best Homestay Experience. Classic 3 BHK House with Non-Heated Private Jacuzzi—a home away from home with a vacation feel. Enjoy the fun vibes of Goa and relaxing pool time with your loved ones just 2.5–3 km from Baga Beach, Fort Aguada Beach, and St. Alex Church.',
        airbnbUrl: 'https://www.airbnb.co.in/rooms/51836371',
        images: [
            'https://a0.muscache.com/im/pictures/hosting/Hosting-51836371/original/4e668cd2-e5f2-492e-8770-06a45feef432.jpeg?im_w=1680',
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80'
        ],
        imageCaptions: [
            'SandCastle 3BHK · Private Jacuzzi & Living Area',
            'Classic Living & Dining Space',
            'Society Swimming Pool & Open Grounds',
            'Air-Conditioned Bedroom Suite'
        ],
        amenities: [
            'Private Jacuzzi (Non-Heated — room-temperature water; turn off after every 30 minutes)',
            'Well-equipped Kitchen & spacious living area in a 5th-floor apartment with Elevator (Lift) access',
            'Access to Society Swimming Pool (10:00 AM – 8:00 PM), Gym & open walking areas',
            'Full Generator power backup (10–20 sec switchover for entire house incl. AC) + 2-hour inverter backup',
            'Sanitized before every guest arrival; daily cleaning on request (subject to caretaker availability)',
            'Fresh bedsheets & towels changed on guest request (minimum 2-day gap between linen changes)'
        ],
        guestAccess: 'Guests can access the Entire 3 BHK Place (5th floor with lift) along with society Gym, Swimming Pool (10:00 AM – 8:00 PM), and open walking areas.',
        rules: [
            'Pool & Jacuzzi Guidelines: Pool timings 10:00 AM – 8:00 PM; proper swimwear mandatory (no T-shirts, jeans, or salwaar); shower before entering; no lifeguard (adult supervision mandatory under 14 yrs). Smoking, vaping, alcohol/drinking, food, loud music, diving, or pets are strictly prohibited at the pool & jacuzzi area (₹5,000 society fine). Turn off jacuzzi after every 30 min.',
            'Strict No-Smoking Indoors: Smoking is strictly prohibited inside the house (₹10,000 fine; no cigarette ash, smell, or sofa marks tolerated).',
            'Check-Out Policy: Uninformed and non-sanctioned late check-out invites a penalty of half-day rent.'
        ]
    },
    {
        id: 'azalea-home-3bhk-mussoorie',
        destination: 'mussoorie',
        name: 'Azalea Home · Fancy 3BHK Mall Road · Homestay Daddy',
        badge: 'Mall Road · Registered Homestay',
        location: 'Mall Road (Adjacent to Hotel Ramada) · Mussoorie',
        rating: '4.96',
        price: 9000,
        cleaningFee: 1200,
        guests: 6,
        bedrooms: 3,
        bathrooms: 3,
        specsText: '6 Guests • 3 Bedrooms • 3 Attached Baths • 1 Car Parking',
        tagline: 'Registered 3 BHK apartment on Mall Road Mussoorie adjacent to Hotel Ramada, offering Dehradun valley views from a glassed deck & terrace, private balcony, and 1-car parking.',
        description: '@Homestay_Daddy — This is a brand-new modern private property on Mall Road of Mussoorie with private parking (1 car only), located right adjacent to Ramada Hotel and under 1 km from Picture Palace. Experience sweeping views of Dehradun from the glassed deck and open terrace, recharge in three cozy bedrooms with attached baths, and unwind in the stylish living area with a scenic balcony.',
        airbnbUrl: 'https://www.airbnb.co.in/rooms/32175710',
        images: [
            'https://a0.muscache.com/im/pictures/hosting/Hosting-32175710/original/f07f47ff-345c-4089-bb6f-8f67b4104d9f.png?im_w=960',
            'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80'
        ],
        imageCaptions: [
            'Azalea Home 3BHK · Mall Road Mussoorie',
            'Dehradun Valley View from Glassed Deck & Terrace',
            'Kitchen & Dining Area',
            'Cozy Bedroom with Attached Bath'
        ],
        amenities: [
            'Registered Homestay on Mall Road Mussoorie (adjacent to Hotel Ramada, <1 km from Picture Palace)',
            '3 cozy bedrooms with 3 attached bathrooms, stylish living area, kitchen & private balcony',
            'Dehradun valley views from the glassed deck and open terrace',
            'Dedicated private parking space for 1 car only',
            'Inverter power backup supporting lights, internet & one charging socket during outages',
            'Heaters and bonfire arrangements available on an extra chargeable basis'
        ],
        guestAccess: 'Guests have exclusive access to the Entire 3 BHK Place and private parking for 1 car only. Enter Mall Road from Picture Palace (<1 km away) and turn left toward Hotel Ramada (sloped approach down from Mall Road).',
        rules: [
            'Mall Road Vehicle & Timing Rules: Mall Road is closed to vehicles from 4:00 PM to 10:00 PM. Private cars must enter before 4:00 PM (₹150 one-time Mall Road entry fee) or after 10:00 PM (park outside Mall Road if arriving between 4:00 PM – 10:00 PM). NO TAXIS are permitted onto Mall Road at any time.',
            'Parking & Caretaker: Dedicated parking is strictly for 1 car only. Caretaker is available during daytime check-in hours to assist with arrival; food can be ordered from nearby Mall Road restaurants.',
            'Add-Ons & Power Backup: Heaters and bonfire can be arranged on an extra chargeable basis. Inverter backup powers lights, Wi-Fi, and one charging plug during power cuts.'
        ]
    },
    {
        id: 'the-bonneville-2bhk-mussoorie',
        destination: 'mussoorie',
        name: 'The Bonneville · 2BHK Mall Road · Homestay Daddy',
        badge: 'Mall Road · Glassed Deck',
        location: 'Mall Road (Near Hotel Honeymoon Inn) · Mussoorie',
        rating: '4.93',
        price: 7500,
        cleaningFee: 1000,
        guests: 5,
        bedrooms: 2,
        bathrooms: 2,
        specsText: '5 Guests • 2 Bedrooms • 2 Attached Baths • 1 Car Parking',
        tagline: 'Vintage-styled 2 BHK on Mall Road Mussoorie near Hotel Honeymoon Inn (~300m incline) with Dehradun valley views from a glassed deck & open terrace, well-equipped kitchen, and 1-car parking.',
        description: 'We are a Homestay brand named "HomestayDaDDy". Experience the mesmerizing view of Dehradun from the glassed deck and open Terrace. Located on Mall Road Mussoorie, near Hotel Honeymoon Inn, this 2 BHK vintage home offers two cozy bedrooms with attached baths, vintage furniture, a living area, and a well-equipped kitchen—just perfect to enjoy Mussoorie.',
        airbnbUrl: 'https://www.airbnb.co.in/rooms/48703840',
        images: [
            'https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6NDg3MDM4NDA=/original/c9e40d77-557d-4004-9654-9ad1e97777cc.jpeg?im_w=1680',
            'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80'
        ],
        imageCaptions: [
            'The Bonneville 2BHK · Mall Road Mussoorie',
            'Dehradun Valley View from Glassed Deck & Terrace',
            'Vintage Living & Well-Equipped Kitchen',
            'Cozy Bedroom with Attached Bath'
        ],
        amenities: [
            '2 BHK vintage home on Mall Road Mussoorie near Hotel Honeymoon Inn (~300 mtr extreme incline)',
            '2 cozy bedrooms with 2 attached bathrooms, vintage living area, glassed deck & open terrace with Dehradun views',
            'Well-equipped kitchen (caretaker meal prep available at ₹500/meal for up to 5 guests + supplies, 6 hrs advance notice, up to 7:00 PM)',
            'Dedicated parking space for 1 car only (no driver accommodation available)',
            'Inverter power backup supporting lights, internet & one charging plug during power outages',
            'Heaters (₹500/night) and Bonfire (₹2,000, inform 1 day in advance, subject to local wood depot availability)'
        ],
        guestAccess: 'Guests can access the entire 2 bedroom home (2 attached baths, living area, glassed deck, and kitchen), sitout area, and parking area (1 car only). Located near Hotel Honeymoon Inn (~300 mtr extreme incline).',
        rules: [
            'Mall Road Entry & Taxis: NO TAXIS are allowed to enter Mall Road (use cycle rickshaws instead). Private vehicle entry is paid as per Govt rules and prohibited between 4:00 PM and 10:30 PM.',
            'Parking & Caretaker: Parking available for 1 car only; no accommodation provided for drivers. Caretaker lady assists during daytime check-in and cleaning only (no permanent stay-in caretaker). Cooking service available till 7:00 PM max at ₹500 per meal (up to 5 guests + supplies; inform 6 hours in advance).',
            'Chargeable Add-Ons & Backup: Room heaters available at ₹500/night. Bonfire available at ₹2,000 if informed 1 day in advance (subject to wood availability at local depot). Inverter backup covers lights, Wi-Fi, and one charging plug.'
        ]
    }
];

let activeProperty = null;
let currentDestinationFilter = 'all';
let toastTimeout = null;

// Mobile Navigation Drawer Handlers
function toggleMobileMenu() {
    const drawer = document.getElementById('mobile-nav-drawer');
    const btn = document.getElementById('mobile-menu-btn');
    const icon = document.getElementById('mobile-menu-icon');
    if (!drawer || !btn) return;

    const isHidden = drawer.classList.contains('hidden');
    if (isHidden) {
        drawer.classList.remove('hidden');
        btn.setAttribute('aria-expanded', 'true');
        if (icon) icon.setAttribute('data-lucide', 'x');
    } else {
        drawer.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
        if (icon) icon.setAttribute('data-lucide', 'menu');
    }
    lucide.createIcons();
}

function closeMobileMenu() {
    const drawer = document.getElementById('mobile-nav-drawer');
    const btn = document.getElementById('mobile-menu-btn');
    const icon = document.getElementById('mobile-menu-icon');
    if (drawer) drawer.classList.add('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (icon) icon.setAttribute('data-lucide', 'menu');
    lucide.createIcons();
}

// Toast Notification Helper
function showToast(message) {
    const banner = document.getElementById('toast-banner');
    const msgEl = document.getElementById('toast-message');
    if (!banner || !msgEl) return;

    msgEl.textContent = message;
    banner.classList.remove('hidden');
    banner.classList.add('flex');

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        banner.classList.add('hidden');
        banner.classList.remove('flex');
    }, 3500);
}

// Update Destination Filter Tabs with Dynamic Property Counts
function renderDestinationFilterTabs(activeFilter = 'all') {
    const filterContainer = document.getElementById('destination-filter-tabs');
    if (!filterContainer) return;

    const allBtnClass = activeFilter === 'all'
        ? 'dest-btn active min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-pine text-white shadow-sm transition-all active:scale-95 touch-manipulation whitespace-nowrap'
        : 'dest-btn min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-white text-charcoal-muted border border-sand-dark hover:border-pine/30 transition-all active:scale-95 touch-manipulation whitespace-nowrap';

    const tabsHtml = [
        `<button onclick="filterDestinations('all')" data-destination="all" class="${allBtnClass}">
            All Destinations (${properties.length})
        </button>`,
        ...destinations.map(dest => {
            const count = properties.filter(p => p.destination === dest.id).length;
            const btnClass = activeFilter === dest.id
                ? 'dest-btn active min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-pine text-white shadow-sm transition-all active:scale-95 touch-manipulation whitespace-nowrap'
                : 'dest-btn min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-white text-charcoal-muted border border-sand-dark hover:border-pine/30 transition-all active:scale-95 touch-manipulation whitespace-nowrap';

            return `<button onclick="filterDestinations('${dest.id}')" data-destination="${dest.id}" class="${btnClass}">
                ${dest.name} (${count})
            </button>`;
        })
    ];

    filterContainer.innerHTML = tabsHtml.join('');
}

// Destination Filter Bar Handler
function filterDestinations(destinationId) {
    currentDestinationFilter = destinationId;
    renderDestinationFilterTabs(destinationId);
    renderDestinations(destinationId);
}

// Render Destination Sections in Exact Order: Kasauli, HP > Shimla, HP > Goa > Mussoorie
function renderDestinations(filter = 'all') {
    renderDestinationFilterTabs(filter);

    const totalBadge = document.getElementById('total-listings-badge');
    if (totalBadge) {
        totalBadge.textContent = `${properties.length} Active ${properties.length === 1 ? 'Listing' : 'Listings'}`;
    }

    const container = document.getElementById('destinations-container');
    if (!container) return;

    const visibleDestinations = filter === 'all'
        ? destinations
        : destinations.filter(d => d.id === filter);

    container.innerHTML = visibleDestinations.map(dest => {
        const destProperties = properties.filter(p => p.destination === dest.id);
        const countLabel = `${destProperties.length} ${destProperties.length === 1 ? 'Property' : 'Properties'}`;

        const gridContent = destProperties.length === 0
            ? `
                <div class="w-full bg-white rounded-2xl border border-dashed border-pine/25 p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                    <div class="flex items-start gap-4">
                        <div class="w-11 h-11 rounded-xl bg-brand-soft text-brand flex items-center justify-center shrink-0 mt-0.5">
                            <i data-lucide="${dest.icon}" class="w-5 h-5"></i>
                        </div>
                        <div>
                            <div class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-brand mb-1">
                                <span>Coming Soon</span>
                            </div>
                            <p class="font-serif text-lg font-bold text-pine">
                                Curated Stays in ${dest.name} Launching Soon
                            </p>
                            <p class="text-xs sm:text-sm text-charcoal-muted mt-1">
                                We are finalizing our handpicked homestays in ${dest.name}. Check back shortly for live availability and direct rates.
                            </p>
                        </div>
                    </div>
                    <span class="inline-flex items-center gap-1.5 bg-sand text-pine text-xs font-semibold px-4 py-2 rounded-full border border-sand-dark shrink-0">
                        <i data-lucide="sparkles" class="w-3.5 h-3.5 text-brand"></i>
                        <span>Coming Soon</span>
                    </span>
                </div>
            `
            : destProperties.map(prop => {
                const coverImg = (prop.images && prop.images.length > 0)
                    ? prop.images[0]
                    : `https://placehold.co/800x550/1E2923/FAF8F5?text=${encodeURIComponent(prop.name)}`;
                const specsDisplay = prop.specsText || `${prop.guests || 4} Guests • ${prop.bedrooms || 2} Bedrooms • ${prop.bathrooms || 2} Washrooms`;

                return `
                <article class="slide-card-item snap-start shrink-0 w-[86%] sm:w-[460px] lg:w-[495px] group bg-white rounded-3xl overflow-hidden border border-sand-dark luxury-card-shadow transition-all duration-300 hover:-translate-y-1 flex flex-col">
                    <!-- Card Image -->
                    <div class="relative aspect-[16/11] overflow-hidden bg-sand-dark">
                        <img
                            src="${coverImg}"
                            onerror="this.src='https://placehold.co/800x550/1E2923/FAF8F5?text=${encodeURIComponent(prop.name)}'"
                            alt="${prop.name}"
                            onclick="openPropertyModal('${prop.id}')"
                            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out cursor-pointer"
                        >
                        <div class="absolute inset-0 bg-gradient-to-t from-pine-dark/55 via-transparent to-black/15 pointer-events-none"></div>
                        <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
                            <span class="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/95 backdrop-blur-md text-brand shadow-sm">
                                ${prop.badge}
                            </span>
                            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-pine-dark/80 text-white backdrop-blur-md border border-white/10">
                                <i data-lucide="star" class="w-3 h-3 fill-brand text-brand"></i>
                                <span>${prop.rating || '4.95'}</span>
                            </span>
                        </div>

                        ${prop.images && prop.images.length > 1 ? `
                        <div class="absolute bottom-3 left-3.5 pointer-events-none">
                            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-pine-dark/80 text-white backdrop-blur-md border border-white/10">
                                <i data-lucide="images" class="w-3 h-3"></i>
                                <span>${prop.images.length} Photos</span>
                            </span>
                        </div>
                        ` : ''}
                    </div>

                    <!-- Card Body -->
                    <div class="p-6 sm:p-7 flex-1 flex flex-col">
                        <div class="flex items-center gap-1.5 text-xs font-semibold text-charcoal-muted mb-2">
                            <i data-lucide="map-pin" class="w-3.5 h-3.5 text-brand shrink-0"></i>
                            <span class="truncate">${prop.location}</span>
                        </div>

                        <h3 class="font-serif text-xl sm:text-[22px] font-bold text-pine leading-snug group-hover:text-brand transition-colors cursor-pointer" onclick="openPropertyModal('${prop.id}')">
                            ${prop.name}
                        </h3>

                        <div class="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-pine/80 bg-sand px-3 py-1.5 rounded-xl border border-sand-dark/80 self-start">
                            <i data-lucide="bed-double" class="w-3.5 h-3.5 text-brand shrink-0"></i>
                            <span>${specsDisplay}</span>
                        </div>

                        <p class="text-sm text-charcoal/80 line-clamp-2 mt-3.5 leading-relaxed">
                            ${prop.tagline || prop.description}
                        </p>

                        <!-- Footer Action -->
                        <div class="mt-auto pt-5 border-t border-sand-dark flex flex-col xs:flex-row sm:flex-row items-stretch sm:items-center justify-between gap-3">
                            <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-pine">
                                <span class="w-1.5 h-1.5 rounded-full bg-[#16A34A] shrink-0"></span>
                                <span>Direct Host Booking</span>
                            </span>
                            <button onclick="openPropertyModal('${prop.id}')" class="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-1.5 bg-pine hover:bg-brand text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-full shadow-sm transition-all duration-300 group-hover:bg-brand active:scale-95 touch-manipulation whitespace-nowrap">
                                <span>Inspect &amp; Inquire</span>
                                <i data-lucide="arrow-right" class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 shrink-0"></i>
                            </button>
                        </div>
                    </div>
                </article>
            `;
            }).join('');

        return `
            <div id="section-${dest.id}" class="scroll-mt-36">
                <!-- Regional Section Header & Slider Controls -->
                <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 mb-7 border-b border-sand-dark">
                    <div>
                        <div class="flex flex-wrap items-center gap-3">
                            <div class="w-9 h-9 rounded-xl bg-brand-soft text-brand flex items-center justify-center shrink-0">
                                <i data-lucide="${dest.icon}" class="w-4 h-4"></i>
                            </div>
                            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-pine tracking-tight">
                                ${dest.name}
                            </h3>
                            <span class="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide px-3 py-1 rounded-full ${destProperties.length > 0 ? 'bg-brand-soft text-brand' : 'bg-white text-charcoal-muted border border-sand-dark'}">
                                <span>${countLabel}</span>
                            </span>
                        </div>
                        <p class="text-xs sm:text-sm text-charcoal-muted mt-2">
                            ${dest.subtitle}
                        </p>
                    </div>

                    ${destProperties.length > 1 ? `
                    <div class="flex items-center gap-2 self-end sm:self-auto shrink-0">
                        <span class="text-[11px] font-semibold uppercase tracking-wider text-charcoal-muted mr-1">Slide</span>
                        <button type="button" onclick="slideListings('slider-${dest.id}', -1)" aria-label="Previous ${dest.name} listing" class="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white hover:bg-pine text-pine hover:text-white border border-sand-dark flex items-center justify-center shadow-sm transition-all active:scale-95 touch-manipulation">
                            <i data-lucide="chevron-left" class="w-4 h-4"></i>
                        </button>
                        <button type="button" onclick="slideListings('slider-${dest.id}', 1)" aria-label="Next ${dest.name} listing" class="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white hover:bg-pine text-pine hover:text-white border border-sand-dark flex items-center justify-center shadow-sm transition-all active:scale-95 touch-manipulation">
                            <i data-lucide="chevron-right" class="w-4 h-4"></i>
                        </button>
                    </div>
                    ` : ''}
                </div>

                <!-- Horizontal Swipeable Property Slider Track -->
                <div id="slider-${dest.id}" class="flex items-stretch gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
                    ${gridContent}
                </div>
            </div>
        `;
    }).join('');

    lucide.createIcons();
}

// Slide Horizontal Property Carousel by One Card Width
function slideListings(sliderId, direction) {
    const track = document.getElementById(sliderId);
    if (!track) return;
    const firstCard = track.querySelector('.slide-card-item');
    const scrollStep = firstCard ? firstCard.offsetWidth + 24 : 360;
    track.scrollBy({
        left: direction * scrollStep,
        behavior: 'smooth'
    });
}

// Set Default Check-in/Check-out Dates in Inquiry Form
function setDefaultDates() {
    const checkinEl = document.getElementById('calc-checkin');
    const checkoutEl = document.getElementById('calc-checkout');
    if (checkinEl && checkoutEl) {
        checkinEl.value = '2026-12-11';
        checkoutEl.value = '2026-12-13';
    }
}

// Update Stay Duration Label
function updateStaySummary() {
    const checkinEl = document.getElementById('calc-checkin');
    const checkoutEl = document.getElementById('calc-checkout');
    if (!checkinEl || !checkoutEl) return 2;

    const checkinVal = checkinEl.value;
    const checkoutVal = checkoutEl.value;

    let nights = 2;
    if (checkinVal && checkoutVal) {
        const start = new Date(checkinVal);
        const end = new Date(checkoutVal);
        const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
        if (diffDays > 0) {
            nights = diffDays;
        }
    }

    const nightsLabel = document.getElementById('calc-nights-label');
    if (nightsLabel) {
        nightsLabel.textContent = `${nights} ${nights === 1 ? 'Night' : 'Nights'}`;
    }
    return nights;
}

// Set Main Image in Property Detail Modal
function setModalImage(imgSrc) {
    const mainImg = document.getElementById('modal-main-image');
    if (!mainImg) return;

    mainImg.src = imgSrc;
    mainImg.onerror = () => {
        mainImg.src = `https://placehold.co/1200x750/1E2923/FAF8F5?text=${encodeURIComponent(activeProperty ? activeProperty.name : 'Homestay Daddy')}`;
    };
}

// Open Property Modal
function openPropertyModal(propertyId) {
    const prop = properties.find(p => p.id === propertyId);
    if (!prop) return;
    activeProperty = prop;

    document.getElementById('modal-category-badge').textContent = prop.badge;
    document.getElementById('modal-location').textContent = prop.location;
    document.getElementById('modal-rating').textContent = prop.rating || '4.95';
    document.getElementById('modal-title').textContent = prop.name;
    document.getElementById('modal-specs').textContent = prop.specsText || `${prop.guests || 4} Guests • ${prop.bedrooms || 2} Bedrooms • ${prop.bathrooms || 2} Washrooms`;
    document.getElementById('modal-description').textContent = prop.description;

    const galleryImages = (prop.images && prop.images.length > 0)
        ? prop.images
        : [`https://placehold.co/1200x750/1E2923/FAF8F5?text=${encodeURIComponent(prop.name)}`];

    setModalImage(galleryImages[0]);
    const thumbsContainer = document.getElementById('modal-thumbnails');
    thumbsContainer.innerHTML = galleryImages.map((img, idx) => {
        const caption = (prop.imageCaptions && prop.imageCaptions[idx]) ? prop.imageCaptions[idx] : `Photo ${idx + 1}`;
        return `
        <button type="button" onclick="setModalImage('${img.replace(/'/g, "\\'")}')" title="${caption}" class="aspect-[16/10] min-h-[44px] rounded-xl overflow-hidden border-2 ${idx === 0 ? 'border-brand' : 'border-transparent'} hover:border-brand focus:outline-none transition-all active:scale-95 touch-manipulation">
            <img src="${img}" onerror="this.src='https://placehold.co/300x200/1E2923/FAF8F5?text=Photo+${idx + 1}'" alt="${caption}" class="w-full h-full object-cover">
        </button>
    `;
    }).join('');

    const amenitiesList = (prop.amenities && prop.amenities.length > 0)
        ? prop.amenities
        : ['High-Speed Wi-Fi', 'Fresh Linens', '24/7 Caretaker Support'];
    document.getElementById('modal-amenities').innerHTML = amenitiesList.map(item => `
        <div class="flex items-start gap-2">
            <i data-lucide="check" class="w-4 h-4 text-brand shrink-0 mt-0.5"></i>
            <span class="leading-snug">${item}</span>
        </div>
    `).join('');

    const guestAccessBox = document.getElementById('modal-guest-access-box');
    const guestAccessEl = document.getElementById('modal-guest-access');
    if (guestAccessBox && guestAccessEl) {
        if (prop.guestAccess) {
            guestAccessEl.textContent = prop.guestAccess;
            guestAccessBox.classList.remove('hidden');
        } else {
            guestAccessBox.classList.add('hidden');
        }
    }

    const rulesList = (prop.rules && prop.rules.length > 0)
        ? prop.rules
        : [
            'Standard Check-in: 2:00 PM | Check-out: 11:00 AM',
            'Valid government ID required for all guests at check-in',
            'Submit your details to send a direct email or WhatsApp message'
        ];
    const rulesEl = document.getElementById('modal-rules');
    if (rulesEl) {
        rulesEl.innerHTML = rulesList.map(rule => `<li>${rule}</li>`).join('');
    }

    const confirmBox = document.getElementById('inquiry-confirmation');
    if (confirmBox) {
        confirmBox.classList.add('hidden');
    }

    updateStaySummary();

    const modal = document.getElementById('property-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    lucide.createIcons();
}

// Close Property Modal
function closePropertyModal() {
    const modal = document.getElementById('property-modal');
    if (!modal) return;

    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
    activeProperty = null;
}

// Build Property Inquiry Payload for Gmail & WhatsApp
function buildInquiryPayload() {
    if (!activeProperty) return null;

    const name = document.getElementById('calc-name').value.trim();
    const phone = document.getElementById('calc-phone').value.trim();
    const email = document.getElementById('calc-email').value.trim();
    const checkin = document.getElementById('calc-checkin').value;
    const checkout = document.getElementById('calc-checkout').value;
    const guests = document.getElementById('calc-guests').value;

    if (!name || !phone || !email || !checkin || !checkout) {
        showToast('Please fill in your name, phone number, email, and stay dates.');
        return null;
    }

    if (new Date(checkout) <= new Date(checkin)) {
        showToast('Check-out date must be after the check-in date.');
        return null;
    }

    const nights = updateStaySummary();
    const durationText = `${nights} ${nights === 1 ? 'Night' : 'Nights'}`;

    const subject = `Booking Inquiry: ${activeProperty.name} (${checkin} to ${checkout}) — ${name}`;
    const plainBody = `Hi Homestay Daddy,\n\nI would like to inquire about booking ${activeProperty.name} (${activeProperty.location}).\n\n` +
        `Guest & Stay Details:\n` +
        `- Guest Name: ${name}\n` +
        `- Phone Number: ${phone}\n` +
        `- Email Address: ${email}\n` +
        `- Check-in Date: ${checkin}\n` +
        `- Check-out Date: ${checkout} (${durationText})\n` +
        `- Guests: ${guests}\n\n` +
        `Please confirm availability and tariff details.\n\nRegards,\n${name}`;

    const whatsappMessage = `Hi Homestay Daddy! I'd like to inquire about *${activeProperty.name}* (${activeProperty.location}).\n` +
        `• Guest Name: ${name}\n` +
        `• Phone: ${phone}\n` +
        `• Email: ${email}\n` +
        `• Check-in: ${checkin}\n` +
        `• Check-out: ${checkout} (${durationText})\n` +
        `• Guests: ${guests}\n` +
        `Please confirm availability and tariff details!`;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(RESERVATIONS_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainBody)}`;
    const whatsappUrl = `https://wa.me/${DIRECT_WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

    return { name, phone, email, checkin, checkout, guests, durationText, subject, plainBody, whatsappMessage, gmailUrl, whatsappUrl };
}

// Handle Inquiry Submit via Gmail
function handleInquirySubmit(event) {
    event.preventDefault();
    const payload = buildInquiryPayload();
    if (!payload) return;

    showToast('Redirecting to Gmail to message Bookings@Homestaydaddy.com...');

    const confirmBox = document.getElementById('inquiry-confirmation');
    const confirmTitle = document.getElementById('inquiry-confirmation-title');
    const confirmText = document.getElementById('inquiry-confirmation-text');
    if (confirmBox && confirmTitle && confirmText) {
        confirmTitle.textContent = 'Gmail Inquiry Ready!';
        confirmText.innerHTML = `Thank you, <strong>${payload.name}</strong>! Opening Gmail for <strong>Bookings@Homestaydaddy.com</strong>. If Gmail didn't open automatically, <a href="${payload.gmailUrl}" target="_blank" rel="noopener noreferrer" class="underline font-bold text-white hover:text-brand-soft">click here to compose in Gmail</a>.`;
        confirmBox.classList.remove('hidden');
        lucide.createIcons();
    }

    openGmailCompose(null, payload.subject, payload.plainBody);
}

// Send Direct WhatsApp Message from Inquiry Modal
function sendDirectWhatsAppMessage() {
    const payload = buildInquiryPayload();
    if (!payload) return;

    showToast('Opening direct message with Homestay Daddy...');

    const confirmBox = document.getElementById('inquiry-confirmation');
    const confirmTitle = document.getElementById('inquiry-confirmation-title');
    const confirmText = document.getElementById('inquiry-confirmation-text');
    if (confirmBox && confirmTitle && confirmText) {
        confirmTitle.textContent = 'Direct Message Ready!';
        confirmText.innerHTML = `Thank you, <strong>${payload.name}</strong>! Your direct message with all stay details is ready. <a href="${payload.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="underline font-bold text-white hover:text-brand-soft">Click here if WhatsApp didn't open automatically</a>.`;
        confirmBox.classList.remove('hidden');
        lucide.createIcons();
    }

    window.open(payload.whatsappUrl, '_blank', 'noopener,noreferrer');
}

// Initialize Page & Event Listeners
window.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    const modalEl = document.getElementById('property-modal');
    if (modalEl) {
        modalEl.addEventListener('click', (e) => {
            if (e.target.id === 'property-modal') closePropertyModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closePropertyModal();
        }
    });

    setDefaultDates();
    renderDestinations('all');
    lucide.createIcons();
});
