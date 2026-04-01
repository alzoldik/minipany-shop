import { AppLocale } from '@/lib/preferences';

export const messages = {
    en: {
        common: {
            home: 'Home',
            menu: 'Menu',
            about: 'About',
            catering: 'Catering',
            contact: 'Contact',
            orderNow: 'Order now',
            requestQuote: 'Request a quote',
            viewInstagram: 'View Instagram'
        },
        header: {
            mobileMenu: 'Menu',
            localeLabel: 'Language',
            themeLabel: 'Theme',
            light: 'Light',
            dark: 'Dark',
            switchToArabic: 'AR',
            switchToEnglish: 'EN'
        },
        footer: {
            tagline: 'Premium mini bites, crafted with warmth for your next celebration.',
            quickLinks: 'Quick links',
            social: 'Social',
            instagram: 'Instagram',
            whatsapp: 'WhatsApp'
        },
        homePage: {
            eyebrow: 'Bakery catering',
            title: 'Soft mini bites for dreamy celebrations.',
            description:
                'MiniPany delivers premium mini sandwiches, burgers, croissants and party trays with warm presentation, perfect for birthdays, weddings and intimate gatherings.',
            primaryCta: 'Browse the menu',
            secondaryCta: 'Request a quote',
            featuredLabel: 'Featured',
            featuredValue: 'Mini Sandwich trays',
            serviceLabel: 'Service',
            serviceValue: 'Custom orders with simple WhatsApp checkout',
            productsEyebrow: 'Featured products',
            productsTitle: 'A curated selection of MiniPany favorites',
            productsDescription: 'Easy to browse products with clear pricing, elegant photography and fast order options.',
            categoriesEyebrow: 'Explore categories',
            categoriesTitle: 'Menus for every type of celebration',
            categoriesDescription: 'Choose between mini sandwiches, burgers, pastries and custom catering trays.',
            whyEyebrow: 'Why choose MiniPany?',
            whyTitle: 'Premium homemade catering made easy.',
            whyPoints: [
                'Soft pastel presentation with curated mini bites.',
                'Flexible trays and boxes for birthdays, weddings and baby showers.',
                'Fast quotes, WhatsApp ordering, and event-friendly service.'
            ],
            cards: [
                {
                    title: 'Fresh ingredients',
                    description: 'Small-batch bakery quality with modern seasonal flavors.'
                },
                {
                    title: 'Beautiful presentation',
                    description: 'Every tray arrives styled to impress your guests.'
                }
            ],
            occasionsEyebrow: 'Occasions',
            occasionsTitle: 'Catering packages for birthdays, weddings and showers',
            occasionsDescription: 'Thoughtful mini food options tailored to the mood and guest count of your event.',
            occasions: ['Birthdays', 'Engagements', 'Weddings', 'Baby showers'],
            occasionsCardDescription: 'Custom trays and bite-sized boxes made to feel special.',
            reviewsEyebrow: 'Reviews',
            reviewsTitle: 'Loved by hosts and event planners',
            socialEyebrow: 'Social proof',
            socialTitle: 'See our Instagram styling',
            socialDescription: 'Follow the feed for seasonal menus, event inspiration and MiniPany moments.',
            ctaEyebrow: 'Order now',
            ctaTitle: 'Let us make your next celebration delicious.',
            ctaDescription: 'Start with a curated menu, then customize your tray, flavors and pick-up or delivery details.'
        },
        aboutPage: {
            eyebrow: 'About',
            title: 'A bakery brand made for sweet moments.',
            description: 'MiniPany is built around premium mini foods, thoughtful plating and easy event service.',
            paragraphs: [
                'MiniPany began from a love of small, shareable food that makes any gathering feel intimate and premium. We focus on perfect mini sandwiches, buttery pastries and catering trays that look as good as they taste.',
                'Our menu is designed to be simple for hosts: choose a curated package, personalize flavors, and get ready for guests to adore every bite.',
                'We believe in approachable luxury, with a soft pastel identity, warm textures and flavor combinations that feel both modern and comforting. Each item is prepared with quality ingredients and elegant finishing touches.',
                'Whether it is a birthday, engagement party, wedding or baby shower, MiniPany makes event catering feel personal and polished.'
            ],
            values: [
                { title: 'Mission', content: 'Deliver fresh, beautiful mini bakery catering with a warm, premium touch.' },
                { title: 'Values', content: 'Quality ingredients, thoughtful presentation, friendly service.' },
                { title: 'Promise', content: 'A smooth custom order experience and unforgettable event treats.' }
            ],
            specialTitle: 'Why MiniPany is special',
            specialDescription:
                'We combine bakery-trained attention to detail, premium mini portions, and a modern feminine palette that feels Instagram-ready and event-perfect. Every order is curated for style, taste and effortless hosting.'
        },
        cateringPage: {
            eyebrow: 'Catering',
            title: 'Event menus designed to delight every guest',
            description: 'Custom mini catering for birthdays, engagements, weddings and private gatherings.',
            packages: [
                { name: 'Celebration Tray', description: 'Perfect for small gatherings and stylish snack tables.', details: '12-20 pieces' },
                { name: 'Event Box', description: 'An elegant assortment for birthdays or showers.', details: '20-35 pieces' },
                { name: 'Premium Party Platter', description: 'Best for engagements and weddings with custom styling.', details: '35-50 pieces' }
            ],
            requestQuote: 'Request a custom quote',
            inspiration: 'See event inspiration'
        },
        contactPage: {
            eyebrow: 'Contact',
            title: 'Let us plan your MiniPany order',
            description: 'Send us your details, and we will reply with menu ideas, pricing and a simple WhatsApp order flow.',
            whatsapp: 'WhatsApp',
            instagram: 'Instagram',
            address: 'Address',
            hours: 'Hours',
            quickQuoteTitle: 'Need a quick quote?',
            quickQuoteDescription: 'Message us the event date, guest count and preferred flavors.',
            sendWhatsapp: 'Send a WhatsApp message'
        },
        menuPage: {
            eyebrow: 'Menu',
            title: 'Browse our mini catering collection',
            description: 'Find the perfect appetizers and party trays for your next event.',
            searchPlaceholder: 'Search mini sandwiches, burgers, croissants',
            allCategories: 'All categories',
            sortBy: 'Sort by:',
            recommended: 'Recommended',
            price: 'Price',
            newest: 'Newest',
            noResultsTitle: 'No products match your search yet.',
            noResultsDescription: 'Try a different keyword or explore our full menu on the homepage.'
        },
        productCard: {
            available: 'Available',
            unavailable: 'Unavailable',
            bestSeller: 'Best Seller',
            featured: 'Featured',
            from: 'From',
            pieces: 'pcs',
            viewDetails: 'View details',
            order: 'Order',
            standard: 'Standard',
            whatsappLines: {
                greeting: 'Hello MiniPany, I would like to order:',
                product: 'Product',
                size: 'Size',
                flavor: 'Flavor',
                pieces: 'Pieces',
                request: 'Please share availability and final details.'
            }
        },
        productPage: {
            available: 'Available',
            unavailable: 'Unavailable',
            bestSeller: 'Best Seller',
            sizesPricing: 'Sizes & pricing',
            pieces: 'pieces',
            flavorHighlights: 'Flavor highlights',
            serving: 'Serving',
            defaultServing: 'Designed for easy sharing at your event.',
            notes: 'Notes',
            defaultNotes: 'Please ask about delivery and pick-up windows.',
            orderWhatsapp: 'Order on WhatsApp',
            relatedEyebrow: 'Related',
            relatedTitle: 'More delicious options',
            viewProduct: 'View product'
        },
        contactForm: {
            name: 'Name',
            namePlaceholder: 'Your name',
            phone: 'Phone or WhatsApp',
            phonePlaceholder: '+1 555 012 3456',
            inquiryType: 'Inquiry type',
            inquiryOptions: ['General inquiry', 'Custom order', 'Event catering'],
            message: 'Message',
            messagePlaceholder: 'Tell us about your event, guest count, or preferences.',
            sending: 'Sending...',
            sendInquiry: 'Send inquiry',
            success: 'Thanks, your message is on its way.',
            error: 'Oops, please try again.'
        },
        notFoundPage: {
            title: 'Page not found',
            description: 'The page you were looking for may have moved. Let us get you back to the menu or home page.'
        },
        loadingPage: {
            loading: 'Loading'
        },
        catalog: {
            categories: {
                'mini-sandwiches': {
                    name: 'Mini Sandwiches',
                    description: 'Handcrafted savory bites made for shareable moments.'
                },
                'mini-burgers': {
                    name: 'Mini Burgers',
                    description: 'Premium party sliders with fresh fillings and soft buns.'
                },
                'baked-delights': {
                    name: 'Baked Delights',
                    description: 'Warm croissants, pastries and sweet mini treats.'
                }
            }
        }
    },
    ar: {
        common: {
            home: 'الرئيسية',
            menu: 'القائمة',
            about: 'من نحن',
            catering: 'التموين',
            contact: 'تواصل',
            orderNow: 'اطلب الآن',
            requestQuote: 'اطلب عرض سعر',
            viewInstagram: 'عرض إنستغرام'
        },
        header: {
            mobileMenu: 'القائمة',
            localeLabel: 'اللغة',
            themeLabel: 'المظهر',
            light: 'فاتح',
            dark: 'داكن',
            switchToArabic: 'AR',
            switchToEnglish: 'EN'
        },
        footer: {
            tagline: 'وجبات صغيرة فاخرة محضرة بدفء لاحتفالك القادم.',
            quickLinks: 'روابط سريعة',
            social: 'منصات التواصل',
            instagram: 'إنستغرام',
            whatsapp: 'واتساب'
        },
        homePage: {
            eyebrow: 'تموين مخبوزات',
            title: 'لقيمات صغيرة ناعمة لاحتفالات مميزة.',
            description:
                'تقدم MiniPany ساندويتشات صغيرة وبرغر وكرواسون وصواني حفلات بتقديم أنيق، مناسبة لأعياد الميلاد والزفاف والتجمعات الخاصة.',
            primaryCta: 'تصفح القائمة',
            secondaryCta: 'اطلب عرض سعر',
            featuredLabel: 'مميز',
            featuredValue: 'صواني الميني ساندويتش',
            serviceLabel: 'الخدمة',
            serviceValue: 'طلبات مخصصة عبر واتساب بسهولة',
            productsEyebrow: 'منتجات مختارة',
            productsTitle: 'تشكيلة من أفضل خيارات MiniPany',
            productsDescription: 'تصفح سهل مع أسعار واضحة وصور أنيقة وخيارات طلب سريعة.',
            categoriesEyebrow: 'تصفح التصنيفات',
            categoriesTitle: 'قوائم تناسب كل نوع من الاحتفالات',
            categoriesDescription: 'اختاري بين الميني ساندويتش والبرغر والمعجنات وصواني التموين المخصصة.',
            whyEyebrow: 'لماذا MiniPany؟',
            whyTitle: 'تموين منزلي فاخر بطريقة بسيطة.',
            whyPoints: [
                'تقديم باستيل هادئ مع لقيمات مصممة بعناية.',
                'صواني وصناديق مرنة لأعياد الميلاد والزفاف وحفلات استقبال المولود.',
                'تسعير سريع وطلب عبر واتساب وخدمة مناسبة للفعاليات.'
            ],
            cards: [
                {
                    title: 'مكونات طازجة',
                    description: 'جودة مخبوزات دفعات صغيرة بنكهات موسمية عصرية.'
                },
                {
                    title: 'تقديم جميل',
                    description: 'كل صينية تصل بشكل أنيق يلفت ضيوفك.'
                }
            ],
            occasionsEyebrow: 'المناسبات',
            occasionsTitle: 'باقات تموين لأعياد الميلاد والزفاف والاحتفالات',
            occasionsDescription: 'خيارات ضيافة صغيرة مدروسة حسب أجواء المناسبة وعدد الضيوف.',
            occasions: ['أعياد ميلاد', 'حفلات خطوبة', 'حفلات زفاف', 'حفلات استقبال مولود'],
            occasionsCardDescription: 'صواني وصناديق لقيمات مميزة تناسب كل مناسبة.',
            reviewsEyebrow: 'آراء العملاء',
            reviewsTitle: 'محبوبة لدى منظمي الحفلات والمضيفين',
            socialEyebrow: 'إثبات اجتماعي',
            socialTitle: 'شاهدي تنسيقنا على إنستغرام',
            socialDescription: 'تابعي الحساب لاكتشاف القوائم الموسمية وإلهام المناسبات من MiniPany.',
            ctaEyebrow: 'اطلب الآن',
            ctaTitle: 'دعينا نجعل احتفالك القادم ألذ.',
            ctaDescription: 'ابدئي بقائمة جاهزة ثم خصصي الصينية والنكهات وتفاصيل الاستلام أو التوصيل.'
        },
        aboutPage: {
            eyebrow: 'من نحن',
            title: 'علامة مخبوزات صممت للحظات الجميلة.',
            description: 'MiniPany مبنية حول أطعمة صغيرة فاخرة وتقديم راق وخدمة مناسبات سهلة.',
            paragraphs: [
                'بدأت MiniPany من حب الأكل الصغير القابل للمشاركة الذي يجعل أي تجمع أكثر دفئاً وفخامة. نركز على الميني ساندويتش والمعجنات الزبدية وصواني التموين التي تبدو رائعة بمذاقها.',
                'صممنا القائمة لتكون سهلة على المضيفين: اختاري باقة مناسبة، خصصي النكهات، واستعدي لانبهار الضيوف بكل لقمة.',
                'نؤمن بفخامة قريبة وبسيطة بهوية باستيل هادئة وملمس دافئ وتوليفات نكهات تجمع بين العصرية والراحة. كل صنف يحضر بمكونات عالية الجودة ولمسات نهائية أنيقة.',
                'سواء كانت المناسبة عيد ميلاد أو خطوبة أو زفاف أو استقبال مولود، تجعل MiniPany التموين أكثر خصوصية واحترافية.'
            ],
            values: [
                { title: 'رسالتنا', content: 'تقديم تموين مخبوزات صغير طازج وجميل بلمسة راقية ودافئة.' },
                { title: 'قيمنا', content: 'مكونات عالية الجودة، تقديم مدروس، وخدمة ودودة.' },
                { title: 'وعدنا', content: 'تجربة طلب مخصصة سلسة وضيافة لا تنسى.' }
            ],
            specialTitle: 'ما الذي يميز MiniPany؟',
            specialDescription:
                'نجمع بين دقة التحضير الاحترافية، وحصص الضيافة الصغيرة الفاخرة، وهوية بصرية عصرية مناسبة للتصوير والمناسبات. كل طلب يصمم بعناية في الشكل والطعم وسهولة التقديم.'
        },
        cateringPage: {
            eyebrow: 'التموين',
            title: 'قوائم مناسبات مصممة لإرضاء كل ضيف',
            description: 'تموين صغير مخصص لأعياد الميلاد والخطوبة والزفاف والتجمعات الخاصة.',
            packages: [
                { name: 'صينية احتفالية', description: 'مناسبة للتجمعات الصغيرة وطاولات الضيافة الأنيقة.', details: '12-20 قطعة' },
                { name: 'صندوق مناسبات', description: 'تشكيلة أنيقة لأعياد الميلاد أو حفلات الاستقبال.', details: '20-35 قطعة' },
                { name: 'بلاتر حفلات فاخر', description: 'مثالي للخطوبة والزفاف مع تنسيق مخصص.', details: '35-50 قطعة' }
            ],
            requestQuote: 'اطلب عرض سعر مخصص',
            inspiration: 'شاهدي إلهام المناسبات'
        },
        contactPage: {
            eyebrow: 'تواصل',
            title: 'دعينا نخطط طلب MiniPany الخاص بك',
            description: 'أرسلي تفاصيلك وسنرد عليك بأفكار قائمة وتسعير وطريقة طلب سهلة عبر واتساب.',
            whatsapp: 'واتساب',
            instagram: 'إنستغرام',
            address: 'العنوان',
            hours: 'ساعات العمل',
            quickQuoteTitle: 'تحتاجين تسعيراً سريعاً؟',
            quickQuoteDescription: 'أرسلي تاريخ المناسبة وعدد الضيوف والنكهات المفضلة.',
            sendWhatsapp: 'إرسال رسالة واتساب'
        },
        menuPage: {
            eyebrow: 'القائمة',
            title: 'تصفحي مجموعة التموين الصغيرة',
            description: 'اعثري على المقبلات وصواني الحفلات المناسبة لمناسبتك القادمة.',
            searchPlaceholder: 'ابحثي عن ميني ساندويتش أو برغر أو كرواسون',
            allCategories: 'كل التصنيفات',
            sortBy: 'الترتيب حسب:',
            recommended: 'موصى به',
            price: 'السعر',
            newest: 'الأحدث',
            noResultsTitle: 'لا توجد منتجات مطابقة لبحثك حالياً.',
            noResultsDescription: 'جربي كلمة مختلفة أو تصفحي القائمة الكاملة من الصفحة الرئيسية.'
        },
        productCard: {
            available: 'متاح',
            unavailable: 'غير متاح',
            bestSeller: 'الأكثر مبيعاً',
            featured: 'مميز',
            from: 'يبدأ من',
            pieces: 'قطعة',
            viewDetails: 'عرض التفاصيل',
            order: 'اطلب',
            standard: 'قياسي',
            whatsappLines: {
                greeting: 'مرحباً MiniPany، أرغب في طلب:',
                product: 'المنتج',
                size: 'الحجم',
                flavor: 'النكهة',
                pieces: 'القطع',
                request: 'يرجى مشاركة التوفر والتفاصيل النهائية.'
            }
        },
        productPage: {
            available: 'متاح',
            unavailable: 'غير متاح',
            bestSeller: 'الأكثر مبيعاً',
            sizesPricing: 'الأحجام والأسعار',
            pieces: 'قطعة',
            flavorHighlights: 'النكهات المميزة',
            serving: 'التقديم',
            defaultServing: 'مصمم للمشاركة بسهولة في مناسبتك.',
            notes: 'ملاحظات',
            defaultNotes: 'يرجى الاستفسار عن مواعيد التوصيل والاستلام.',
            orderWhatsapp: 'اطلب عبر واتساب',
            relatedEyebrow: 'منتجات مشابهة',
            relatedTitle: 'خيارات لذيذة أخرى',
            viewProduct: 'عرض المنتج'
        },
        contactForm: {
            name: 'الاسم',
            namePlaceholder: 'اكتب اسمك',
            phone: 'الهاتف أو واتساب',
            phonePlaceholder: '+20 10 0000 0000',
            inquiryType: 'نوع الاستفسار',
            inquiryOptions: ['استفسار عام', 'طلب مخصص', 'تموين مناسبات'],
            message: 'الرسالة',
            messagePlaceholder: 'أخبرينا عن المناسبة وعدد الضيوف أو أي تفضيلات.',
            sending: 'جارٍ الإرسال...',
            sendInquiry: 'إرسال الاستفسار',
            success: 'شكراً لك، تم إرسال رسالتك.',
            error: 'حدث خطأ، يرجى المحاولة مرة أخرى.'
        },
        notFoundPage: {
            title: 'الصفحة غير موجودة',
            description: 'الصفحة التي تبحث عنها قد تكون تغيرت. لنعد بك إلى القائمة أو الصفحة الرئيسية.'
        },
        loadingPage: {
            loading: 'جارٍ التحميل'
        },
        catalog: {
            categories: {
                'mini-sandwiches': {
                    name: 'ميني ساندويتش',
                    description: 'لقيمات مالحة محضرة بعناية ومناسبة للمشاركة.'
                },
                'mini-burgers': {
                    name: 'ميني برغر',
                    description: 'سلايدر فاخرة بحشوات طازجة وخبز طري.'
                },
                'baked-delights': {
                    name: 'مخبوزات صغيرة',
                    description: 'كرواسون دافئ ومعجنات وحلويات صغيرة.'
                }
            }
        }
    }
};

export type AppMessages = (typeof messages)['en'];

export function getMessages(locale: AppLocale): AppMessages {
    return messages[locale];
}
