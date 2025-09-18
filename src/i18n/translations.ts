export type Language = 'en' | 'zh';

export interface Translations {
  nav: {
    home: string;
    about: string;
    programs: string;
    accommodations: string;
    location: string;
    booking: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    description: string;
    cta: string;
  };
  about: {
    title: string;
    mission: string;
    description: string;
  };
  programs: {
    title: string;
    subtitle: string;
    dayRetreat: {
      title: string;
      description: string;
      price: string;
      features: string[];
    };
    wellnessProgram: {
      title: string;
      description: string;
      price: string;
      schedule: string[];
    };
    activities: {
      title: string;
      subtitle: string;
      items: {
        name: string;
        description: string;
        price: string;
        comingSoon?: boolean;
      }[];
    };
    bbq: {
      title: string;
      subtitle: string;
      tiers: {
        name: string;
        description: string;
        price: string;
        features: string[];
      }[];
    };
  };
  accommodations: {
    title: string;
    subtitle: string;
    yurt: {
      title: string;
      description: string;
      price: string;
      features: string[];
      capacity: string;
    };
    bellTent: {
      title: string;
      description: string;
      price: string;
      features: string[];
      capacity: string;
    };
    tentSites: {
      title: string;
      subtitle: string;
      selfPitch: {
        title: string;
        description: string;
        price: string;
        features: string[];
      };
      byoTent: {
        title: string;
        description: string;
        price: string;
        features: string[];
      };
    };
    amenities: {
      title: string;
      subtitle: string;
      items: {
        name: string;
        description: string;
        available: string;
      }[];
    };
  };
  location: {
    title: string;
    subtitle: string;
    address: string;
    driving: {
      title: string;
      fromToronto: string;
      fromBarrie: string;
    };
    darkSky: {
      title: string;
      description: string;
    };
    nearby: {
      title: string;
      subtitle: string;
      attractions: {
        name: string;
        description: string;
        distance: string;
        type: string;
      }[];
    };
    map: {
      title: string;
      description: string;
    };
  };
  booking: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      email: string;
      phone: string;
      date: string;
      guests: string;
      accommodation: string;
      program: string;
      activities: string;
      message: string;
      submit: string;
    };
    options: {
      accommodations: {
        title: string;
        items: {
          name: string;
          price: string;
        }[];
      };
      programs: {
        title: string;
        items: {
          name: string;
          price: string;
        }[];
      };
      activities: {
        title: string;
        items: {
          name: string;
          price: string;
        }[];
      };
    };
    process: {
      title: string;
      steps: {
        title: string;
        description: string;
      }[];
    };
  };
  contact: {
    title: string;
    subtitle: string;
    email: string;
    phone: string;
    address: string;
    hours: {
      title: string;
      schedule: string;
    };
    social: {
      title: string;
      platforms: {
        name: string;
        handle: string;
        description: string;
      }[];
    };
    form: {
      title: string;
      subtitle: string;
      name: string;
      email: string;
      subject: string;
      message: string;
      submit: string;
    };
  };
  footer: {
    copyright: string;
    tagline: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      programs: "Programs",
      accommodations: "Accommodations",
      location: "Location",
      booking: "Book Now",
      contact: "Contact",
    },
    hero: {
      title: "Arcadia Wellness Retreats",
      subtitle: "Longevity, Wellness, Permaculture",
      description: "Escape to our 40-acre private forest retreat in Gravenhurst, ON. Experience nature-immersive glamping, permaculture design, and holistic wellness programs designed to eliminate chronic stress and reconnect you with nature.",
      cta: "Explore Programs",
    },
    about: {
      title: "About Arcadia",
      mission: "Eliminating chronic stress through reconnecting people to nature",
      description: "Our 40-acre private wellness glamping retreat offers nature-immersive lodging, permaculture design, sustainable buildings, local whole food, DIY harvest experiences, and community resilience programs.",
    },
    programs: {
      title: "Programs & Experiences",
      subtitle: "Transform your mind, body, and spirit in nature",
      dayRetreat: {
        title: "Day Retreat Package",
        description: "Private 40-acre forest access, fireside tea ceremony, spacious yurt lounge, and personalized activities.",
        price: "From $89 CAD",
        features: [
          "Private 40-acre forest access",
          "Fireside Tea Ceremony (围炉煮茶)",
          "Spacious Yurt Lounge (蒙古包活动区)",
          "Private Lake Access (Coming Soon)",
          "Relaxation Stations (休闲椅，秋千)",
          "Personalized Activities"
        ]
      },
      wellnessProgram: {
        title: "2-Day/2-Night Wellness Retreat",
        description: "Morning yoga, detox tea meditation, forest bathing, primal fitness, Wim Hof method, fireside chats, and stargazing.",
        price: "From $299 CAD",
        schedule: [
          "Morning Yoga Stretch",
          "Detox Tea Meditation",
          "Forest Bathing (Shinrin-yoku)",
          "Primal Fitness Training",
          "Wim Hof Method Workshop",
          "Fireside Chats",
          "Stargazing Experience"
        ]
      },
      activities: {
        title: "Personalized Activities",
        subtitle: "Customize your experience with our optional activities",
        items: [
          {
            name: "Board Games & Puzzles",
            description: "棋牌桌游娱乐 - Enjoy classic board games and puzzles in our cozy yurt lounge",
            price: "Included"
          },
          {
            name: "ATV Forest Adventure",
            description: "ATV越野车体验 - Explore our 40-acre forest on guided ATV tours",
            price: "$45 CAD"
          },
          {
            name: "Yoga & Mobility Training",
            description: "瑜伽伸展与冥想 - Professional yoga sessions in nature",
            price: "$35 CAD"
          },
          {
            name: "Wild Fitness Training",
            description: "野外健身美体训练 - Outdoor fitness training using natural elements",
            price: "$35 CAD"
          },
          {
            name: "Guided Forest Bathing",
            description: "森林浴 - Guided Shinrin-yoku sessions for deep nature connection",
            price: "$25 CAD"
          },
          {
            name: "Wim Hof Method Workshop",
            description: "Wim Hof 荷兰冰人呼吸冷浴训练 - Learn breathing techniques and cold exposure",
            price: "$55 CAD"
          },
          {
            name: "Tea Ceremony",
            description: "茶修 - Traditional tea ceremony and mindfulness practice",
            price: "$30 CAD",
            comingSoon: true
          },
          {
            name: "Handpan Experience",
            description: "手碟体验 - Learn to play the handpan in nature",
            price: "$40 CAD",
            comingSoon: true
          }
        ]
      },
      bbq: {
        title: "BBQ Options",
        subtitle: "Complete your experience with our delicious BBQ packages",
        tiers: [
          {
            name: "Charcoal Grill Basic",
            description: "Basic charcoal grill setup with essential tools",
            price: "$25 CAD",
            features: [
              "Charcoal grill rental",
              "Basic grilling tools",
              "Fire starter kit",
              "Cleaning supplies"
            ]
          },
          {
            name: "Forest Feast Mid-Tier",
            description: "Enhanced BBQ experience with premium setup",
            price: "$45 CAD",
            features: [
              "Premium charcoal grill",
              "Professional grilling tools",
              "Fire starter kit",
              "Cleaning supplies",
              "Basic seasoning pack",
              "Grilling guide"
            ]
          },
          {
            name: "Starlight Private Chef",
            description: "Luxury BBQ experience with private chef service",
            price: "$120 CAD",
            features: [
              "Private chef service",
              "Premium ingredients",
              "Professional setup",
              "Custom menu planning",
              "Cleanup service",
              "Wine pairing suggestions"
            ]
          }
        ]
      }
    },
    accommodations: {
      title: "Accommodations",
      subtitle: "Luxury glamping in the heart of nature",
      yurt: {
        title: "5-Meter Yurt",
        description: "360-degree windows, convertible design, perfect for couples or small groups.",
        price: "From $149 CAD/night",
        capacity: "2-4 guests",
        features: [
          "360-degree panoramic windows",
          "Convertible sleeping/living space",
          "Premium bedding and linens",
          "Private outdoor seating area",
          "Access to shared facilities",
          "Heating and cooling system"
        ]
      },
      bellTent: {
        title: "4-Meter Bell Tent",
        description: "Spacious and comfortable with access to outdoor jacuzzi and infrared sauna.",
        price: "From $99 CAD/night",
        capacity: "2-3 guests",
        features: [
          "Spacious bell tent design",
          "Comfortable queen-size bed",
          "Premium bedding and linens",
          "Private outdoor seating area",
          "Access to shared facilities",
          "Natural ventilation system"
        ]
      },
      tentSites: {
        title: "Tent Sites",
        subtitle: "Traditional camping with modern amenities",
        selfPitch: {
          title: "Self-Pitch Tent Sites (Tent Included)",
          description: "Pre-setup tents with all necessary equipment provided",
          price: "From $45 CAD/night",
          features: [
            "Pre-setup tent included",
            "Sleeping bags and pads",
            "Camping chairs",
            "Access to shared facilities",
            "Fire pit and cooking area",
            "Parking space"
          ]
        },
        byoTent: {
          title: "BYO Tent Sites",
          description: "Bring your own tent and camping gear",
          price: "From $25 CAD/night",
          features: [
            "Level tent pad",
            "Access to shared facilities",
            "Fire pit and cooking area",
            "Parking space",
            "Water access",
            "Waste disposal"
          ]
        }
      },
      amenities: {
        title: "Shared Amenities",
        subtitle: "Premium facilities available to all guests",
        items: [
          {
            name: "Outdoor Jacuzzi",
            description: "Relax in our heated outdoor jacuzzi with forest views",
            available: "Overnight guests only"
          },
          {
            name: "Infrared Sauna",
            description: "Detox and relax in our state-of-the-art infrared sauna",
            available: "Overnight guests only"
          },
          {
            name: "Shared Kitchen",
            description: "Fully equipped kitchen with modern appliances",
            available: "All guests"
          },
          {
            name: "Bathroom Facilities",
            description: "Clean, modern bathroom facilities with hot showers",
            available: "All guests"
          },
          {
            name: "Fire Pits",
            description: "Multiple fire pits for cooking and evening gatherings",
            available: "All guests"
          },
          {
            name: "Parking",
            description: "Complimentary parking for all guests",
            available: "All guests"
          }
        ]
      }
    },
    location: {
      title: "Location & Nearby",
      subtitle: "Discover our beautiful location in the heart of Muskoka",
      address: "2061 Muskoka Rd 169, Gravenhurst, ON, Canada P1P 1R2",
      driving: {
        title: "Getting Here",
        fromToronto: "2 hours from Toronto",
        fromBarrie: "45 minutes from Barrie"
      },
      darkSky: {
        title: "Dark Sky Preserve Area",
        description: "Located in a designated dark sky preserve area, perfect for stargazing and astronomical observations. Experience the beauty of the night sky without light pollution."
      },
      nearby: {
        title: "Nearby Attractions",
        subtitle: "Explore the natural beauty and cultural heritage of Muskoka",
        attractions: [
          {
            name: "Hardy Lake Provincial Park",
            description: "Beautiful hiking trails, pristine lakes, and diverse wildlife. Perfect for nature lovers and outdoor enthusiasts.",
            distance: "15 minutes drive",
            type: "Provincial Park"
          },
          {
            name: "Torrance Barrens Dark-Sky Preserve",
            description: "One of the best stargazing locations in Ontario. Experience the Milky Way and meteor showers in pristine darkness.",
            distance: "20 minutes drive",
            type: "Dark Sky Preserve"
          },
          {
            name: "Gravenhurst Marina & Muskoka Steamships",
            description: "Historic steamship tours on beautiful Muskoka lakes. Experience the golden age of lake travel.",
            distance: "25 minutes drive",
            type: "Historic Site"
          },
          {
            name: "The Norman Bethune Memorial House",
            description: "National Historic Site dedicated to Dr. Norman Bethune, a Canadian medical innovator and humanitarian.",
            distance: "30 minutes drive",
            type: "National Historic Site"
          }
        ]
      },
      map: {
        title: "Find Us",
        description: "Located in the heart of Muskoka, easily accessible from major cities while maintaining the tranquility of nature."
      }
    },
    booking: {
      title: "Book Your Retreat",
      subtitle: "Ready to begin your wellness journey?",
      form: {
        name: "Full Name",
        email: "Email Address",
        phone: "Phone Number",
        date: "Preferred Date",
        guests: "Number of Guests",
        accommodation: "Accommodation Type",
        program: "Program Selection",
        activities: "Additional Activities",
        message: "Special Requests",
        submit: "Send Booking Request",
      },
      options: {
        accommodations: {
          title: "Accommodation Options",
          items: [
            { name: "5-Meter Yurt", price: "From $149 CAD/night" },
            { name: "4-Meter Bell Tent", price: "From $99 CAD/night" },
            { name: "Self-Pitch Tent (Tent Included)", price: "From $45 CAD/night" },
            { name: "BYO Tent Site", price: "From $25 CAD/night" }
          ]
        },
        programs: {
          title: "Program Options",
          items: [
            { name: "Day Retreat Package", price: "From $89 CAD" },
            { name: "2-Day/2-Night Wellness Retreat", price: "From $299 CAD" },
            { name: "Self-Improvement Training Camp", price: "Contact for pricing" }
          ]
        },
        activities: {
          title: "Additional Activities",
          items: [
            { name: "ATV Forest Adventure", price: "$45 CAD" },
            { name: "Yoga & Mobility Training", price: "$35 CAD" },
            { name: "Wild Fitness Training", price: "$35 CAD" },
            { name: "Guided Forest Bathing", price: "$25 CAD" },
            { name: "Wim Hof Method Workshop", price: "$55 CAD" }
          ]
        }
      },
      process: {
        title: "Booking Process",
        steps: [
          {
            title: "Submit Request",
            description: "Fill out the booking form with your preferences and dates"
          },
          {
            title: "Confirmation",
            description: "We'll contact you within 24 hours to confirm availability"
          },
          {
            title: "Payment",
            description: "Secure payment processing through our booking system"
          },
          {
            title: "Prepare",
            description: "Receive your confirmation and preparation guide"
          }
        ]
      }
    },
    contact: {
      title: "Contact Us",
      subtitle: "Get in touch with our team",
      email: "findcongwang@gmail.com",
      phone: "Contact us for availability",
      address: "2061 Muskoka Rd 169, Gravenhurst, ON, Canada P1P 1R2",
      hours: {
        title: "Business Hours",
        schedule: "Monday - Sunday: 9:00 AM - 6:00 PM (EST)"
      },
      social: {
        title: "Follow Us",
        platforms: [
          {
            name: "Instagram",
            handle: "@arcadia_wellness_retreats",
            description: "Follow our daily retreat life and nature photos"
          },
          {
            name: "XiaoHongShu",
            handle: "@沐然旅休",
            description: "Chinese social media platform for wellness content"
          },
          {
            name: "TikTok",
            handle: "@arcadia_retreats",
            description: "Short videos of our activities and experiences"
          },
          {
            name: "WhatsApp",
            handle: "+1-XXX-XXX-XXXX",
            description: "Direct messaging for quick inquiries"
          },
          {
            name: "WeChat",
            handle: "Arcadia_Retreats",
            description: "Chinese messaging platform for bookings"
          },
          {
            name: "Discord",
            handle: "Arcadia Community",
            description: "Join our community for retreat updates"
          }
        ]
      },
      form: {
        title: "Send us a Message",
        subtitle: "Have questions? We'd love to hear from you",
        name: "Full Name",
        email: "Email Address",
        subject: "Subject",
        message: "Message",
        submit: "Send Message"
      }
    },
    footer: {
      copyright: "© 2024 Arcadia Wellness Retreats. All rights reserved.",
      tagline: "沐然旅休 - Longevity, Wellness, Permaculture",
    },
  },
  zh: {
    nav: {
      home: "首页",
      about: "关于我们",
      programs: "项目与体验",
      accommodations: "住宿选择",
      location: "地理位置",
      booking: "立即预订",
      contact: "联系我们",
    },
    hero: {
      title: "沐然旅休",
      subtitle: "养生，乐活，旅修",
      description: "逃离到我们在安大略省格雷文赫斯特的40英亩私人森林度假村。体验自然沉浸式豪华露营、永续农业设计和整体健康项目，旨在消除慢性压力，让您重新与自然连接。",
      cta: "探索项目",
    },
    about: {
      title: "关于沐然",
      mission: "通过重新连接人与自然来消除慢性压力",
      description: "我们的40英亩私人健康豪华露营度假村提供自然沉浸式住宿、永续农业设计、可持续建筑、当地全食物、DIY收获体验和社区韧性项目。",
    },
    programs: {
      title: "项目与体验",
      subtitle: "在大自然中转变您的身心和精神",
      dayRetreat: {
        title: "日间体验套餐",
        description: "私人40英亩森林通道、围炉煮茶、宽敞蒙古包活动区和个性化活动。",
        price: "从89加元起",
        features: [
          "私人40英亩森林通道",
          "围炉煮茶",
          "宽敞蒙古包活动区",
          "私人湖泊通道（即将推出）",
          "休闲椅，秋千",
          "个性化活动"
        ]
      },
      wellnessProgram: {
        title: "2天2夜旅修",
        description: "晨间瑜伽伸展、排毒茶冥想、森林浴、原始健身、Wim Hof荷兰冰人呼吸冷浴训练、围炉夜话和观星。",
        price: "从299加元起",
        schedule: [
          "晨间瑜伽伸展",
          "排毒茶冥想",
          "森林浴（Shinrin-yoku）",
          "原始健身训练",
          "Wim Hof荷兰冰人呼吸冷浴训练",
          "围炉夜话",
          "观星体验"
        ]
      },
      activities: {
        title: "个性化活动",
        subtitle: "用我们的可选活动定制您的体验",
        items: [
          {
            name: "棋牌桌游娱乐",
            description: "Board Games & Puzzles - 在我们舒适的蒙古包活动区享受经典桌游和拼图",
            price: "包含在内"
          },
          {
            name: "ATV越野车体验",
            description: "ATV Forest Adventure - 在导游带领下探索我们40英亩的森林",
            price: "45加元"
          },
          {
            name: "瑜伽伸展与冥想",
            description: "Yoga & Mobility Training - 在大自然中进行专业瑜伽课程",
            price: "35加元"
          },
          {
            name: "野外健身美体训练",
            description: "Wild Fitness Training - 使用自然元素进行户外健身训练",
            price: "35加元"
          },
          {
            name: "森林浴",
            description: "Guided Forest Bathing - 引导式森林浴课程，深度连接自然",
            price: "25加元"
          },
          {
            name: "Wim Hof荷兰冰人呼吸冷浴训练",
            description: "Wim Hof Method Workshop - 学习呼吸技巧和冷暴露训练",
            price: "55加元"
          },
          {
            name: "茶修",
            description: "Tea Ceremony - 传统茶道和正念练习",
            price: "30加元",
            comingSoon: true
          },
          {
            name: "手碟体验",
            description: "Handpan Experience - 在大自然中学习演奏手碟",
            price: "40加元",
            comingSoon: true
          }
        ]
      },
      bbq: {
        title: "烧烤套餐",
        subtitle: "用我们美味的烧烤套餐完善您的体验",
        tiers: [
          {
            name: "基础炭火烧烤",
            description: "基础炭火烧烤设置，配备基本工具",
            price: "25加元",
            features: [
              "炭火烧烤架租赁",
              "基本烧烤工具",
              "点火工具包",
              "清洁用品"
            ]
          },
          {
            name: "森林盛宴中级",
            description: "增强版烧烤体验，配备高级设置",
            price: "45加元",
            features: [
              "高级炭火烧烤架",
              "专业烧烤工具",
              "点火工具包",
              "清洁用品",
              "基础调料包",
              "烧烤指南"
            ]
          },
          {
            name: "星光私人厨师",
            description: "豪华烧烤体验，配备私人厨师服务",
            price: "120加元",
            features: [
              "私人厨师服务",
              "优质食材",
              "专业设置",
              "定制菜单规划",
              "清洁服务",
              "葡萄酒搭配建议"
            ]
          }
        ]
      }
    },
    accommodations: {
      title: "住宿选择",
      subtitle: "在大自然中心的豪华露营",
      yurt: {
        title: "5米蒙古包",
        description: "360度窗户、可转换设计，适合情侣或小团体。",
        price: "从149加元/晚起",
        capacity: "2-4人",
        features: [
          "360度全景窗户",
          "可转换睡眠/生活空间",
          "优质床上用品和床单",
          "私人户外休息区",
          "使用共享设施",
          "供暖和制冷系统"
        ]
      },
      bellTent: {
        title: "4米钟形帐篷",
        description: "宽敞舒适，可使用户外按摩浴缸和红外线桑拿。",
        price: "从99加元/晚起",
        capacity: "2-3人",
        features: [
          "宽敞的钟形帐篷设计",
          "舒适的大号床",
          "优质床上用品和床单",
          "私人户外休息区",
          "使用共享设施",
          "自然通风系统"
        ]
      },
      tentSites: {
        title: "帐篷营地",
        subtitle: "传统露营与现代设施",
        selfPitch: {
          title: "自搭帐篷营地（含帐篷）",
          description: "预搭建帐篷，提供所有必要设备",
          price: "从45加元/晚起",
          features: [
            "包含预搭建帐篷",
            "睡袋和睡垫",
            "露营椅",
            "使用共享设施",
            "篝火坑和烹饪区",
            "停车位"
          ]
        },
        byoTent: {
          title: "自带帐篷营地",
          description: "自带帐篷和露营装备",
          price: "从25加元/晚起",
          features: [
            "平整的帐篷垫",
            "使用共享设施",
            "篝火坑和烹饪区",
            "停车位",
            "水源接入",
            "废物处理"
          ]
        }
      },
      amenities: {
        title: "共享设施",
        subtitle: "所有客人均可使用的高级设施",
        items: [
          {
            name: "户外按摩浴缸",
            description: "在我们的加热户外按摩浴缸中放松，享受森林美景",
            available: "仅限过夜客人"
          },
          {
            name: "红外线桑拿",
            description: "在我们最先进的红外线桑拿中排毒和放松",
            available: "仅限过夜客人"
          },
          {
            name: "共享厨房",
            description: "配备现代电器的设备齐全的厨房",
            available: "所有客人"
          },
          {
            name: "浴室设施",
            description: "干净、现代的浴室设施，配备热水淋浴",
            available: "所有客人"
          },
          {
            name: "篝火坑",
            description: "多个篝火坑，用于烹饪和晚间聚会",
            available: "所有客人"
          },
          {
            name: "停车场",
            description: "所有客人免费停车",
            available: "所有客人"
          }
        ]
      }
    },
    location: {
      title: "地理位置与周边",
      subtitle: "探索我们在马斯科卡中心的美丽位置",
      address: "加拿大安大略省格雷文赫斯特马斯科卡路169号2061号 P1P 1R2",
      driving: {
        title: "如何到达",
        fromToronto: "距离多伦多2小时车程",
        fromBarrie: "距离巴里45分钟车程"
      },
      darkSky: {
        title: "暗夜保护区",
        description: "位于指定的暗夜保护区，是观星和天文观测的完美地点。在没有光污染的环境中体验夜空的美丽。"
      },
      nearby: {
        title: "周边景点",
        subtitle: "探索马斯科卡的自然美景和文化遗产",
        attractions: [
          {
            name: "哈代湖省立公园",
            description: "美丽的徒步小径、原始湖泊和多样化的野生动物。非常适合自然爱好者和户外运动爱好者。",
            distance: "15分钟车程",
            type: "省立公园"
          },
          {
            name: "托伦斯荒地暗夜保护区",
            description: "安大略省最佳观星地点之一。在原始黑暗中体验银河和流星雨。",
            distance: "20分钟车程",
            type: "暗夜保护区"
          },
          {
            name: "格雷文赫斯特码头和马斯科卡汽船",
            description: "在美丽的马斯科卡湖上进行历史悠久的汽船游览。体验湖泊旅行的黄金时代。",
            distance: "25分钟车程",
            type: "历史遗址"
          },
          {
            name: "诺曼·白求恩纪念屋",
            description: "国家历史遗址，纪念加拿大医学创新者和人道主义者诺曼·白求恩医生。",
            distance: "30分钟车程",
            type: "国家历史遗址"
          }
        ]
      },
      map: {
        title: "找到我们",
        description: "位于马斯科卡中心，从主要城市容易到达，同时保持大自然的宁静。"
      }
    },
    booking: {
      title: "预订您的旅修",
      subtitle: "准备好开始您的健康之旅了吗？",
      form: {
        name: "姓名",
        email: "邮箱地址",
        phone: "电话号码",
        date: "首选日期",
        guests: "客人数量",
        accommodation: "住宿类型",
        program: "项目选择",
        activities: "额外活动",
        message: "特殊要求",
        submit: "发送预订请求",
      },
      options: {
        accommodations: {
          title: "住宿选择",
          items: [
            { name: "5米蒙古包", price: "从149加元/晚起" },
            { name: "4米钟形帐篷", price: "从99加元/晚起" },
            { name: "自搭帐篷（含帐篷）", price: "从45加元/晚起" },
            { name: "自带帐篷营地", price: "从25加元/晚起" }
          ]
        },
        programs: {
          title: "项目选择",
          items: [
            { name: "日间体验套餐", price: "从89加元起" },
            { name: "2天2夜旅修", price: "从299加元起" },
            { name: "自修营", price: "联系了解价格" }
          ]
        },
        activities: {
          title: "额外活动",
          items: [
            { name: "ATV越野车体验", price: "45加元" },
            { name: "瑜伽伸展与冥想", price: "35加元" },
            { name: "野外健身美体训练", price: "35加元" },
            { name: "森林浴", price: "25加元" },
            { name: "Wim Hof荷兰冰人呼吸冷浴训练", price: "55加元" }
          ]
        }
      },
      process: {
        title: "预订流程",
        steps: [
          {
            title: "提交请求",
            description: "填写预订表格，包括您的偏好和日期"
          },
          {
            title: "确认",
            description: "我们将在24小时内联系您确认可用性"
          },
          {
            title: "付款",
            description: "通过我们的预订系统进行安全付款处理"
          },
          {
            title: "准备",
            description: "接收您的确认和准备指南"
          }
        ]
      }
    },
    contact: {
      title: "联系我们",
      subtitle: "与我们的团队取得联系",
      email: "findcongwang@gmail.com",
      phone: "联系我们了解可用性",
      address: "加拿大安大略省格雷文赫斯特马斯科卡路169号2061号 P1P 1R2",
      hours: {
        title: "营业时间",
        schedule: "周一至周日：上午9:00 - 下午6:00（东部时间）"
      },
      social: {
        title: "关注我们",
        platforms: [
          {
            name: "Instagram",
            handle: "@arcadia_wellness_retreats",
            description: "关注我们的日常度假村生活和自然照片"
          },
          {
            name: "小红书",
            handle: "@沐然旅休",
            description: "中文社交媒体平台，分享健康内容"
          },
          {
            name: "TikTok",
            handle: "@arcadia_retreats",
            description: "我们活动和体验的短视频"
          },
          {
            name: "WhatsApp",
            handle: "+1-XXX-XXX-XXXX",
            description: "直接消息，快速咨询"
          },
          {
            name: "微信",
            handle: "Arcadia_Retreats",
            description: "中文消息平台，用于预订"
          },
          {
            name: "Discord",
            handle: "Arcadia Community",
            description: "加入我们的社区，获取度假村更新"
          }
        ]
      },
      form: {
        title: "发送消息",
        subtitle: "有问题吗？我们很乐意听到您的消息",
        name: "姓名",
        email: "邮箱地址",
        subject: "主题",
        message: "消息",
        submit: "发送消息"
      }
    },
    footer: {
      copyright: "© 2024 沐然旅休。保留所有权利。",
      tagline: "沐然旅休 - 养生，乐活，旅修",
    },
  },
};
