// ===== PRODUCTS DATA =====
const products = [
    {
        id: 1,
        name: "طباعة بوكسات",
        desc: "بوكسات مخصصة لعرض المنتجات أو الهدايا بطريقة فنية، مع طباعة دقيقة وجذابة على أعلى الخدمات.",
        boldWord: "بوكسات",
        icon: "fas fa-box",
        Image : "images/1.jpg",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة بوكسات. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 2,
        name: "طباعة أكواب سيراميك - طباعة مج",
        desc: "طباعة مجات سيراميك بأشكال وتصميمات مميزة، سواء للاستخدام الشخصي أو الهدايا الترويجية، مع ضمان الجودة العالية والألوان الثابتة.",
        boldWord: "مجات سيراميك",
        icon: "fas fa-mug-hot",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة أكواب سيراميك - طباعة مج. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 3,
        name: "طباعة أكواب ورقية",
        desc: "أكواب ورقية بتصميمات مبتكرة، مثالية للمناسبات، الحملات الترويجية، أو الاستخدامات اليومية، مع ضمان دقة الألوان وجودة المواد.",
        boldWord: "طباعة أكواب ورقية",
        icon: "fas fa-coffee",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة أكواب ورقية. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 4,
        name: "طباعة أكياس مخصصة",
        desc: "أكياس شحن وهدايا بتصميمات مبتكرة، مما يضيف قيمة لمنتجاتك ويساهم في الترويج لعلامتك التجارية.",
        boldWord: "أكياس",
        icon: "fas fa-shopping-bag",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة أكياس مخصصة. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 5,
        name: "طباعة أكياس قهوة",
        desc: "أكياس مخصصة لتعبئة القهوة، سواء للمقاهي أو المتاجر، مع تصميمات تعكس هويتك التجارية. نقدم لك أكياس من مواد عالية الجودة تضمن بقاء القهوة طازجة.",
        boldWord: "أكياس مخصصة لتعبئة القهوة",
        icon: "fas fa-coffee",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة أكياس قهوة. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 6,
        name: "طباعة أكياس قماش",
        desc: "أكياس قماش مميزة لاستخدامات متعددة مثل أكياس التسوق، أكياس الهدايا، تصميمات فريدة مع خامات متينة تضمن لك أفضل جودة.",
        boldWord: "أكياس قماش",
        icon: "fas fa-tshirt",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة أكياس قماش. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 7,
        name: "طباعة بزنس كارد",
        desc: "نقدم لك بزنس كارد احترافي يعكس هوية شركتك أو مشروعك. نعمل على تصميمات مبتكرة وأنيقة مع طباعة عالية الجودة لترك انطباع دائم عند عملائك.",
        boldWord: "بزنس كارد",
        icon: "fas fa-id-card",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة بزنس كارد. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 8,
        name: "طباعة بطاقات آي دي",
        desc: "نطبع كروت ID مخصصة للعاملين أو الزوار أو أعضاء المؤسسة. تتميز بالدقة في الطباعة، وتوفر خيارات مثل المغناطيسية أو الشرائح الذكية لضمان استخدام فعال وآمن.",
        boldWord: "كروت ID",
        icon: "fas fa-address-card",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة بطاقات آي دي. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 9,
        name: "طباعة سيفتي",
        desc: "طباعة سيفتي مخصصة لضمان سلامة مكان العمل باستخدام علامات تحذيرية.",
        boldWord: "طباعة سيفتي",
        icon: "fas fa-hard-hat",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة سيفتي. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 10,
        name: "طباعة بروشورات",
        desc: "بروشورات إعلانية لعرض منتجاتك أو خدماتك، بتصميم جذاب وجودة طباعة عالية لتسويق فعال.",
        boldWord: "بروشورات",
        icon: "fas fa-file-alt",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة بروشورات. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 11,
        name: "طباعة تقويم",
        desc: "طباعة تقاويم مخصصة سواء كانت سنوية أو شهرية، مع خيارات تصميمات فريدة من نوعها.",
        boldWord: "طباعة تقاويم",
        icon: "fas fa-calendar-alt",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة تقويم. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 12,
        name: "طباعة فواتير",
        desc: "طباعة فواتير احترافية لمختلف الأعمال، مع تخصيص الترقيم والتهيئة بما يتناسب مع متطلبات شركتك.",
        boldWord: "طباعة فواتير",
        icon: "fas fa-file-invoice",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة فواتير. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 13,
        name: "طباعة أستيكرات",
        desc: "أستيكرات مخصصة مع تصميمات مبتكرة لاحتياجاتك المختلفة، سواء للإعلانات أو الملصقات الشخصية أو التجارية. تقدم الأستيكرات حلولاً مثالية لتوسيع انتشار علامتك التجارية بطرق مبدعة وفعالة.",
        boldWord: "طباعة أستيكرات",
        icon: "fas fa-sticky-note",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة أستيكرات. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 14,
        name: "طباعة أكريلك",
        desc: "طباعة على أكريلك لعمل لافتات، ديكورات، أو هدايا مخصصة مع ضمان قوة تحمل وجودة عالية.",
        boldWord: "طباعة على أكريلك",
        icon: "fas fa-layer-group",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة أكريلك. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 15,
        name: "طباعة ملصقات السيارات",
        desc: "طباعة ملصقات السيارات الإعلانية المتنقلة، مع تصميمات تلائم الهوية البصرية لعلامتك التجارية.",
        boldWord: "طباعة ملصقات السيارات",
        icon: "fas fa-car",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة ملصقات السيارات. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 16,
        name: "طباعة رول أب",
        desc: "طباعة رول أب لافتات قابلة للطي والنقل، مثالية للفعاليات والمعارض. توفر لك طريقة سهلة وفعالة لعرض منتجاتك أو خدماتك بشكل احترافي.",
        boldWord: "رول أب",
        icon: "fas fa-scroll",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة رول أب. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 17,
        name: "طباعة أعلام",
        desc: "طباعة أعلام بأحجام متنوعة وتصاميم مخصصة. الأعلام تعتبر من الأدوات الفعالة للترويج والظهور في المعارض، الفعاليات، أو الأماكن العامة.",
        boldWord: "طباعة أعلام",
        icon: "fas fa-flag",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة أعلام. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 18,
        name: "طباعة بوب أب",
        desc: "طباعة بوب أب لافتات ثلاثية الأبعاد تتميز بجاذبية عالية وتأثير بصري قوي. مثالية للاستخدام في المعارض أو الفعاليات التجارية لزيادة الظهور والوعي بعلامتك التجارية.",
        boldWord: "طباعة بوب أب",
        icon: "fas fa-store",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة بوب أب. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 19,
        name: "طباعة تيشرت و كابات",
        desc: "طباعة تصاميم مميزة سواء كنت بحاجة لتيشيرتات أو كابات للموظفين أو لتوزيعها كهدايا ترويجية. نحن نوفر لك خيارات متعددة من حيث الألوان والطباعة باستخدام أحدث التقنيات.",
        boldWord: null,
        icon: "fas fa-tshirt",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة تيشرتات و كابات. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 20,
        name: "طباعة أختام",
        desc: "أختام مخصصة بجودة عالية ولكافة الاستخدامات مثل الأعمال المكتبية أو المؤسسات الحكومية. يمكن تخصيص الأختام بأشكال وأحجام مختلفة، مع خيارات يدوية أو أوتوماتيكية.",
        boldWord: "أختام",
        icon: "fas fa-stamp",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة أختام. أرجو تزويدي بالتفاصيل."
    },
    {
        id: 21,
        name: "طباعة كروت أفراح",
        desc: "طباعة كروت أفراح مخصصة بتصميمات أنيقة وجودة عالية لتناسب ذوقك، مع إمكانية تخصيص الألوان والأنماط بما يتناسب مع مناسبتك.",
        boldWord: "طباعة كروت أفراح",
        icon: "fas fa-heart",
        waMsg: "مرحبا، أود الاستفسار عن خدمة: طباعة كروت أفراح. أرجو تزويدي بالتفاصيل."
    }
];

// ===== RENDER PRODUCTS =====
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    grid.innerHTML = products.map(p => {
        let descHtml = p.desc;
        if (p.boldWord) {
            const escaped = p.boldWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            descHtml = p.desc.replace(
                new RegExp(escaped, 'g'),
                `<span class="bold-word">${p.boldWord}</span>`
            );
        }
        const waLink = `https://wa.me/966569512962?text=${encodeURIComponent(p.waMsg)}`;
        return `
            <div class="product-card">
                <h3 class="product-img-wrap">
                     <img src="${p.image}" alt="${p.name}" class="product-image">
                </h3>
                <div class="product-body">
                    <h3 class="product-name">${p.name}</h3>
                   <p class="p"> ${p.desc}</p>
                    <a href="${waLink}" target="_blank" class="btn-order">
                        <i class="fab fa-whatsapp"></i>
                        اطلب الآن
                    </a>
                </div>
            </div>
        `;
    }).join('');
}

// ===== NAVIGATION =====
function navigateTo(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    // Show target page
    const target = document.getElementById(pageId);
    if (target) {
        target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    // Update active nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.page === pageId);
    });
    // Close mobile nav
    document.getElementById('mobileNav').classList.remove('open');
}

// ===== INIT NAV LINKS =====
function initNavLinks() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const page = link.dataset.page;
            if (page) navigateTo(page);
        });
    });

    // Hero buttons
    document.querySelectorAll('[data-scroll]').forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            const page = btn.dataset.scroll;
            if (page) navigateTo(page);
        });
    });
}

// ===== HAMBURGER =====
function initHamburger() {
    const btn = document.getElementById('hamburger');
    const nav = document.getElementById('mobileNav');
    btn.addEventListener('click', () => {
        nav.classList.toggle('open');
    });
}

// ===== SCROLL TO TOP =====
function initScrollTop() {
    const btn = document.getElementById('scrollTop');
    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 300);
    });
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    initNavLinks();
    initHamburger();
    initScrollTop();

    // Handle hash on load
    const hash = window.location.hash.replace('#', '');
    const validPages = ['home', 'products', 'about', 'why', 'contact'];
    if (hash && validPages.includes(hash)) {
        navigateTo(hash);
    } else {
        navigateTo('home');
    }
});