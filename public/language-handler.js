// Comprehensive client-side language handler
const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      programs: "Programs",
      accommodations: "Accommodations",
      location: "Location",
      booking: "Book Now",
      contact: "Contact",
      brand: "Arcadia",
    },
    hero: {
      title: "Arcadia Wellness Retreats",
      subtitle: "Longevity, Wellness, Permaculture",
      description: "Escape to our 40-acre private forest retreat in Gravenhurst, ON. Experience nature-immersive glamping, permaculture design, and holistic wellness programs designed to eliminate chronic stress and reconnect you with nature.",
      cta: "Explore Programs",
    },
    features: {
      title: "Why Choose Arcadia?",
      subtitle: "We offer unique nature-immersive experiences to help you reconnect with yourself and nature",
      natureHealing: {
        title: "Nature Healing",
        description: "40-acre private forest offering forest bathing, yoga, and meditation experiences"
      },
      luxuryGlamping: {
        title: "Luxury Glamping",
        description: "Comfortable yurts and bell tents with modern amenities and outdoor jacuzzi"
      },
      permaculture: {
        title: "Permaculture",
        description: "Sustainable living practices, farm-to-table experiences, and eco-friendly learning"
      }
    },
    programs: {
      title: "Programs & Experiences",
      subtitle: "Transform your mind, body, and spirit in nature",
      dayRetreat: {
        title: "Day Retreat Package",
        description: "Private 40-acre forest access, fireside tea ceremony, spacious yurt lounge, and personalized activities.",
        price: "From $89 CAD"
      },
      wellnessProgram: {
        title: "2-Day/2-Night Wellness Retreat",
        description: "Morning yoga, detox tea meditation, forest bathing, primal fitness, Wim Hof method, fireside chats, and stargazing.",
        price: "From $299 CAD"
      }
    },
    cta: {
      title: "Ready to Begin Your Wellness Journey?",
      subtitle: "Book your Arcadia retreat experience today and reconnect with nature to restore your mind-body balance"
    },
    contact: {
      title: "Contact Us",
      email: "findcongwang@gmail.com",
      phone: "Contact us for availability"
    },
    footer: {
      tagline: "Arcadia Wellness Retreats - Longevity, Wellness, Permaculture",
      quickLinks: "Quick Links",
      copyright: "© 2024 Arcadia Wellness Retreats. All rights reserved."
    }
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
      brand: "沐然旅休",
    },
    hero: {
      title: "沐然旅休",
      subtitle: "养生，乐活，旅修",
      description: "逃离到我们在安大略省格雷文赫斯特的40英亩私人森林度假村。体验自然沉浸式豪华露营、永续农业设计和整体健康项目，旨在消除慢性压力，让您重新与自然连接。",
      cta: "探索项目",
    },
    features: {
      title: "为什么选择沐然旅休？",
      subtitle: "我们提供独特的自然沉浸式体验，帮助您重新连接内心与大自然",
      natureHealing: {
        title: "自然疗愈",
        description: "40英亩私人森林，提供森林浴、瑜伽和冥想等自然疗愈体验"
      },
      luxuryGlamping: {
        title: "豪华露营",
        description: "舒适的蒙古包和钟形帐篷，配备现代化设施和户外按摩浴缸"
      },
      permaculture: {
        title: "永续农业",
        description: "可持续的生活方式，从农场到餐桌的体验，学习生态友好实践"
      }
    },
    programs: {
      title: "项目与体验",
      subtitle: "在大自然中转变您的身心和精神",
      dayRetreat: {
        title: "日间体验套餐",
        description: "私人40英亩森林通道、围炉煮茶、宽敞蒙古包活动区和个性化活动。",
        price: "从89加元起"
      },
      wellnessProgram: {
        title: "2天2夜旅修",
        description: "晨间瑜伽伸展、排毒茶冥想、森林浴、原始健身、Wim Hof荷兰冰人呼吸冷浴训练、围炉夜话和观星。",
        price: "从299加元起"
      }
    },
    cta: {
      title: "准备好开始您的健康之旅了吗？",
      subtitle: "立即预订您的沐然旅休体验，重新连接自然，恢复身心平衡"
    },
    contact: {
      title: "联系我们",
      email: "findcongwang@gmail.com",
      phone: "联系我们了解可用性"
    },
    footer: {
      tagline: "沐然旅休 - 养生，乐活，旅修",
      quickLinks: "快速链接",
      copyright: "© 2024 沐然旅休。保留所有权利。"
    }
  }
};

function getNestedValue(obj, path) {
  return path.split('.').reduce((current, key) => current && current[key], obj);
}

function updatePageContent(lang) {
  const t = translations[lang];
  if (!t) return;

  // Update page title
  document.title = t.hero.title;

  // Update meta description
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute('content', t.hero.description);
  }

  // Update content elements with data-translate attributes
  const elements = document.querySelectorAll('[data-translate]');
  elements.forEach(element => {
    const key = element.getAttribute('data-translate');
    const value = getNestedValue(t, key);
    if (value) {
      element.textContent = value;
    }
  });

  // Update language switcher active state
  const languageButtons = document.querySelectorAll('a[href*="lang="]');
  languageButtons.forEach(button => {
    const href = button.getAttribute('href');
    if (href && href.includes(`lang=${lang}`)) {
      button.classList.add('bg-[#0f4746]', 'text-white');
      button.classList.remove('text-gray-600', 'hover:text-[#0f4746]', 'hover:bg-gray-100');
    } else {
      button.classList.remove('bg-[#0f4746]', 'text-white');
      button.classList.add('text-gray-600', 'hover:text-[#0f4746]', 'hover:bg-gray-100');
    }
  });
}

function switchLanguage(lang) {
  // Update URL without page reload
  const url = new URL(window.location);
  url.searchParams.set('lang', lang);
  window.history.pushState({}, '', url);
  
  // Update page content
  updatePageContent(lang);
  
  // Store language preference
  localStorage.setItem('preferred-language', lang);
}

// Expose switchLanguage function globally
window.switchLanguage = switchLanguage;

function initLanguageHandler() {
  // Get current language from URL or localStorage
  const urlParams = new URLSearchParams(window.location.search);
  const urlLang = urlParams.get('lang');
  const storedLang = localStorage.getItem('preferred-language');
  const currentLang = urlLang || storedLang || 'en';
  
  // Update page content
  updatePageContent(currentLang);
  
  // Add event listeners to language switcher buttons
  const languageButtons = document.querySelectorAll('a[href*="lang="]');
  languageButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const href = this.getAttribute('href');
      const url = new URL(href, window.location.origin);
      const selectedLang = url.searchParams.get('lang');
      
      // Switch language without page reload
      switchLanguage(selectedLang);
    });
  });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initLanguageHandler);

// Handle browser back/forward buttons
window.addEventListener('popstate', function() {
  const urlParams = new URLSearchParams(window.location.search);
  const currentLang = urlParams.get('lang') || 'en';
  updatePageContent(currentLang);
});