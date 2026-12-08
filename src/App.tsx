import { useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowUpLeft, BadgeCheck, ChevronLeft, ChevronRight,
  Heart, Menu, Minus, Plus, Search, ShoppingBag, Sparkles, Truck,
  X, ShieldCheck, Headphones, Trash2, Star
} from 'lucide-react';

type Category = 'الكل' | 'الصحة والتجميل' | 'المنزل والترتيب' | 'الأم والطفل' | 'إلكترونيات وأدوات';
type Product = {
  id: number; name: string; category: Exclude<Category, 'الكل'>;
  price: number; oldPrice?: number; rating: string; reviews: number;
  image: string; tag?: string; description: string;
};

const categories: { name: Exclude<Category, 'الكل'>; subtitle: string; image: string; icon: string }[] = [
  { name: 'الصحة والتجميل', subtitle: 'عناية تبدأ من التفاصيل', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85', icon: '✦' },
  { name: 'المنزل والترتيب', subtitle: 'مساحة أجمل كل يوم', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85', icon: '⌂' },
  { name: 'الأم والطفل', subtitle: 'اختيارات بعناية', image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=85', icon: '♡' },
  { name: 'إلكترونيات وأدوات', subtitle: 'حلول ذكية لحياتك', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85', icon: '⌁' },
];

const products: Product[] = [
  { id: 1, name: 'مجموعة العناية اليومية بالبشرة', category: 'الصحة والتجميل', price: 8900, oldPrice: 11000, rating: '4.9', reviews: 28, image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85', tag: 'الأكثر طلباً', description: 'مجموعة مختارة للعناية اليومية تمنح بشرتك إحساساً بالانتعاش والاهتمام.' },
  { id: 2, name: 'منظم أنيق للمطبخ متعدد الاستخدام', category: 'المنزل والترتيب', price: 6500, rating: '4.8', reviews: 16, image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85', tag: 'اختيارنا', description: 'تصميم عملي يساعدك على ترتيب المساحات والاستفادة من كل زاوية.' },
  { id: 3, name: 'مصباح مكتبي بتصميم عصري', category: 'إلكترونيات وأدوات', price: 12500, oldPrice: 15000, rating: '4.7', reviews: 12, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85', tag: 'عرض خاص', description: 'إضاءة مريحة بتصميم بسيط يضيف لمسة أنيقة إلى مساحة العمل.' },
  { id: 4, name: 'حقيبة مستلزمات الطفل', category: 'الأم والطفل', price: 9800, rating: '5.0', reviews: 9, image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=85', description: 'مساحة منظمة لحمل الاحتياجات اليومية لطفلك أينما ذهبتِ.' },
  { id: 5, name: 'طقم عبوات تنظيم وتخزين', category: 'المنزل والترتيب', price: 5200, oldPrice: 6800, rating: '4.8', reviews: 21, image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85', tag: 'وفر 20%', description: 'عبوات عملية تساعد في الحفاظ على ترتيب المطبخ ومستلزماته.' },
  { id: 6, name: 'سماعة لاسلكية عملية', category: 'إلكترونيات وأدوات', price: 14500, rating: '4.6', reviews: 18, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85', description: 'رفيقك للاستماع اليومي بتصميم مريح وسهل الاستخدام.' },
  { id: 7, name: 'مجموعة أدوات العناية الشخصية', category: 'الصحة والتجميل', price: 7600, rating: '4.9', reviews: 14, image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85', description: 'أساسيات مختارة لتجربة عناية شخصية أكثر سهولة.' },
  { id: 8, name: 'صندوق تخزين منزلي أنيق', category: 'المنزل والترتيب', price: 4300, rating: '4.7', reviews: 11, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=85', description: 'حل أنيق وعملي لترتيب الأغراض اليومية.' },
];

const money = (value: number) => new Intl.NumberFormat('ar-YE').format(value) + ' ر.ي';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('الكل');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [notice, setNotice] = useState('');

  const filtered = useMemo(() => products.filter(p =>
    (activeCategory === 'الكل' || p.category === activeCategory) &&
    p.name.includes(search.trim())
  ), [activeCategory, search]);

  const cartItems = products.filter(p => cart[p.id]);
  const cartCount = Object.values(cart).reduce((sum, n) => sum + n, 0);
  const subtotal = cartItems.reduce((sum, p) => sum + p.price * cart[p.id], 0);

  const addToCart = (id: number) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    setNotice('تمت إضافة المنتج إلى سلتك');
    window.setTimeout(() => setNotice(''), 2200);
  };
  const changeQty = (id: number, delta: number) => {
    setCart(prev => {
      const next = { ...prev, [id]: (prev[id] || 0) + delta };
      if (next[id] <= 0) delete next[id];
      return next;
    });
  };
  const sendOrder = () => {
    const lines = cartItems.map(p => `• ${p.name} × ${cart[p.id]} — ${money(p.price * cart[p.id])}`).join('%0A');
    const message = encodeURIComponent(`مرحباً متجر لجين ستور، أود الاستفسار عن طلبي:%0A${lines}%0Aالإجمالي: ${money(subtotal)}`);
    window.open(`https://wa.me/967782741431?text=${message}`, '_blank', 'noopener,noreferrer');
  };
  const toggleFavorite = (id: number) => setFavorites(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  return (
    <div className="site-shell">
      <div className="announcement"><Sparkles size={14} /> <span>أهلاً بك في لجين ستور — كل ما تحتاجه.. في مكان واحد</span> <span className="announcement-sep">|</span> <span>اطلب بسهولة عبر واتساب</span></div>
      <header className="header">
        <div className="header-inner">
          <button className="icon-btn mobile-toggle" aria-label="فتح القائمة" onClick={() => setMobileMenu(!mobileMenu)}><Menu /></button>
          <a className="brand" href="#home" aria-label="لجين ستور">
            <span className="brand-mark"><span>ل</span></span>
            <span className="brand-copy"><b>LAJEEN <i>STORE</i></b><small>متجر لجين ستور</small></span>
          </a>
          <nav className={mobileMenu ? 'nav nav-open' : 'nav'}>
            <a href="#home" onClick={() => setMobileMenu(false)}>الرئيسية</a>
            <a href="#categories" onClick={() => setMobileMenu(false)}>الأقسام</a>
            <a href="#products" onClick={() => setMobileMenu(false)}>منتجاتنا</a>
            <a href="#about" onClick={() => setMobileMenu(false)}>من نحن</a>
            <a href="#contact" onClick={() => setMobileMenu(false)}>تواصل معنا</a>
          </nav>
          <div className="header-actions">
            <label className="search-box"><Search size={17} /><input aria-label="ابحث عن منتج" placeholder="ابحث عن منتج..." value={search} onChange={e => { setSearch(e.target.value); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }); }} /></label>
            <button className="cart-button" onClick={() => setCartOpen(true)}><ShoppingBag size={19} /><span>السلة</span>{cartCount > 0 && <b>{cartCount}</b>}</button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span></span> تجربة تسوق مختلفة</div>
            <h1>كل ما تحتاجه..<br /><em>في مكان واحد</em></h1>
            <p>اكتشف تشكيلة مختارة من المنتجات التي تجعل يومك أسهل، منزلك أجمل، واهتمامك بنفسك أقرب.</p>
            <div className="hero-actions"><a href="#products" className="primary-btn">اكتشف المنتجات <ArrowLeft size={18} /></a><a href="#categories" className="text-link">تصفح الأقسام <ArrowUpLeft size={17} /></a></div>
            <div className="hero-points"><span><BadgeCheck size={16} /> منتجات مختارة بعناية</span><span><Truck size={16} /> تواصل سهل للطلب</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-main"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90" alt="ديكور منزلي أنيق" /></div>
            <div className="hero-image-small"><img src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=85" alt="منتجات عناية" /></div>
            <div className="hero-stamp"><span>اختيارات</span><b>تليق بك</b><i>✦</i></div>
            <div className="hero-caption"><span>LAJEEN STORE</span><small>اختيارات يومية.. بلمسة أجمل</small></div>
          </div>
          <div className="hero-glow"></div>
        </section>

        <section className="trust-strip">
          <div><ShieldCheck /><span><b>اختيارات موثوقة</b><small>منتجات نختارها بعناية</small></span></div>
          <div><Truck /><span><b>طلب سهل ومباشر</b><small>تواصل معنا عبر واتساب</small></span></div>
          <div><Headphones /><span><b>نهتم بخدمتك</b><small>نحن هنا لمساعدتك</small></span></div>
          <div><Heart /><span><b>كل ما تحب</b><small>تشكيلة متنوعة في مكان واحد</small></span></div>
        </section>

        <section className="section categories-section" id="categories">
          <div className="section-heading"><div><span className="section-kicker">تسوق حسب اهتمامك</span><h2>اكتشف <em>أقسامنا</em></h2><p>عالم من الاختيارات المصممة لتناسب احتياجاتك اليومية.</p></div><a href="#products" className="view-all">جميع المنتجات <ArrowLeft size={16} /></a></div>
          <div className="category-grid">
            {categories.map((cat, i) => <button className="category-card" key={cat.name} onClick={() => { setActiveCategory(cat.name); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }); }}>
              <img src={cat.image} alt={cat.name} /><span className="category-shade"></span><span className="category-icon">{cat.icon}</span><span className="category-info"><b>{cat.name}</b><small>{cat.subtitle}</small></span><span className="category-arrow"><ArrowUpLeft size={18} /></span>
            </button>)}
          </div>
        </section>

        <section className="section products-section" id="products">
          <div className="section-heading"><div><span className="section-kicker">مختارة لك</span><h2>منتجات <em>تستحق التجربة</em></h2><p>تفاصيل صغيرة.. تصنع فرقاً كبيراً في يومك.</p></div><div className="product-heading-note"><span className="gold-dot"></span> تشكيلة متجددة باستمرار</div></div>
          <div className="filter-row">
            <div className="filters">{(['الكل', ...categories.map(c => c.name)] as Category[]).map(cat => <button key={cat} className={activeCategory === cat ? 'filter active' : 'filter'} onClick={() => setActiveCategory(cat)}>{cat}</button>)}</div>
            <span className="results-count">{filtered.length} منتجات</span>
          </div>
          <div className="product-grid">
            {filtered.map(product => <article className="product-card" key={product.id}>
              <div className="product-image-wrap" onClick={() => setSelected(product)}>
                <img src={product.image} alt={product.name} loading="lazy" />
                {product.tag && <span className="product-tag">{product.tag}</span>}
                <button className={favorites.includes(product.id) ? 'favorite active' : 'favorite'} aria-label="إضافة للمفضلة" onClick={e => { e.stopPropagation(); toggleFavorite(product.id); }}><Heart size={17} fill={favorites.includes(product.id) ? 'currentColor' : 'none'} /></button>
                <button className="quick-view" onClick={e => { e.stopPropagation(); setSelected(product); }}>عرض التفاصيل <ArrowLeft size={15} /></button>
              </div>
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 onClick={() => setSelected(product)}>{product.name}</h3>
                <div className="rating"><Star size={13} fill="currentColor" /> <b>{product.rating}</b><small>({product.reviews} تقييم)</small></div>
                <div className="product-bottom"><div className="price"><b>{money(product.price)}</b>{product.oldPrice && <del>{money(product.oldPrice)}</del>}</div><button className="add-btn" aria-label="أضف للسلة" onClick={() => addToCart(product.id)}><Plus size={18} /></button></div>
              </div>
            </article>)}
          </div>
          {filtered.length === 0 && <div className="empty-state"><Search size={28} /><b>لم نعثر على منتجات مطابقة</b><button onClick={() => { setSearch(''); setActiveCategory('الكل'); }}>عرض جميع المنتجات</button></div>}
          <div className="catalog-note">* المنتجات والأسعار المعروضة هنا تجريبية لأغراض تقديم النموذج الأولي.</div>
        </section>

        <section className="feature-banner">
          <div className="feature-image"><img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85" alt="مساحة منزلية مرتبة" /></div>
          <div className="feature-copy"><span className="section-kicker">لمسة من الترتيب</span><h2>ودّع الفوضى،<br /><em>واستقبل الأناقة.</em></h2><p>اكتشف حلولاً عملية وأفكاراً ذكية تجعل مساحتك أكثر راحة وجمالاً.</p><a className="primary-btn" href="#products" onClick={() => setActiveCategory('المنزل والترتيب')}>اكتشف منتجات المنزل <ArrowLeft size={18} /></a></div>
          <div className="feature-number">02 <span>/ 04</span></div>
        </section>

        <section className="about-section" id="about"><div className="about-symbol">ل</div><div><span className="section-kicker">حكايتنا باختصار</span><h2>التسوق الذي يجمع <em>كل ما تحب</em></h2><p>في متجر لجين ستور نؤمن أن التفاصيل اليومية تستحق اختيارات أفضل. لذلك نجمع لك تشكيلة متنوعة من منتجات العناية والمنزل والأدوات العملية، لتجد ما تحتاجه في مكان واحد.</p></div><a href="https://wa.me/967782741431" target="_blank" rel="noreferrer" className="outline-btn">تواصل معنا <ArrowUpLeft size={17} /></a></section>
      </main>

      <footer className="footer" id="contact">
        <div className="footer-main"><div className="footer-brand"><a className="brand" href="#home"><span className="brand-mark"><span>ل</span></span><span className="brand-copy"><b>LAJEEN <i>STORE</i></b><small>متجر لجين ستور</small></span></a><p>كل ما تحتاجه.. في مكان واحد.<br />تجربة تسوق أقرب لاحتياجاتك.</p></div>
          <div className="footer-links"><b>روابط سريعة</b><a href="#home">الرئيسية</a><a href="#categories">الأقسام</a><a href="#products">منتجاتنا</a><a href="#about">من نحن</a></div>
          <div className="footer-links"><b>أقسامنا</b>{categories.map(c => <a key={c.name} href="#products" onClick={() => setActiveCategory(c.name)}>{c.name}</a>)}</div>
          <div className="footer-contact"><b>يسعدنا تواصلك</b><p>للطلب والاستفسار، تواصل معنا مباشرة.</p><a href="https://wa.me/967782741431" target="_blank" rel="noreferrer" className="whatsapp-link">تواصل عبر واتساب <ArrowUpLeft size={16} /></a><small>abodyxxx2025@gmail.com</small></div>
        </div>
        <div className="footer-bottom"><span>© 2026 LAJEEN STORE — جميع الحقوق محفوظة</span><span>صُمم بعناية ليكون يومك أجمل <i>✦</i></span></div>
      </footer>

      {notice && <div className="toast"><BadgeCheck size={18} />{notice}</div>}

      {cartOpen && <div className="modal-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={e => e.stopPropagation()}>
        <div className="drawer-head"><div><span className="section-kicker">قائمة مشترياتك</span><h3>سلة التسوق <small>({cartCount})</small></h3></div><button className="icon-btn" onClick={() => setCartOpen(false)} aria-label="إغلاق"><X /></button></div>
        {cartItems.length === 0 ? <div className="empty-cart"><ShoppingBag size={42} /><b>سلتك فارغة حالياً</b><p>أضف المنتجات التي أعجبتك لتظهر هنا.</p><button className="primary-btn" onClick={() => setCartOpen(false)}>تابع التسوق <ArrowLeft size={17} /></button></div> :
          <><div className="cart-list">{cartItems.map(p => <div className="cart-item" key={p.id}><img src={p.image} alt={p.name} /><div className="cart-item-info"><b>{p.name}</b><span>{money(p.price)}</span><div className="qty-control"><button onClick={() => changeQty(p.id, -1)}><Minus size={13} /></button><b>{cart[p.id]}</b><button onClick={() => changeQty(p.id, 1)}><Plus size={13} /></button></div></div><button className="remove-btn" onClick={() => setCart(prev => { const next = { ...prev }; delete next[p.id]; return next; })} aria-label="حذف"><Trash2 size={16} /></button></div>)}</div><div className="cart-summary"><div><span>المجموع</span><b>{money(subtotal)}</b></div><small>تكلفة التوصيل — يتم تأكيدها عند التواصل</small><button className="primary-btn checkout-btn" onClick={sendOrder}>إكمال الطلب عبر واتساب <ArrowLeft size={18} /></button><p>هذا نموذج تجريبي؛ سيتم إرسال تفاصيل السلة إلى واتساب عند الضغط.</p></div></>}
      </aside></div>}

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="product-modal" onClick={e => e.stopPropagation()}><button className="modal-close icon-btn" onClick={() => setSelected(null)}><X /></button><img src={selected.image} alt={selected.name} /><div className="modal-product-info"><span className="section-kicker">{selected.category}</span><h3>{selected.name}</h3><div className="rating"><Star size={14} fill="currentColor" /><b>{selected.rating}</b><small>({selected.reviews} تقييم)</small></div><p>{selected.description}</p><div className="modal-price">{money(selected.price)}</div><button className="primary-btn" onClick={() => { addToCart(selected.id); setSelected(null); }}>أضف إلى السلة <ShoppingBag size={18} /></button></div></div></div>}
    </div>
  );
}