import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/600.css';
import '@fontsource/dm-sans/700.css';
import { categories, money, photoUrl, products, whatsappNumber } from './data/products';
import * as motion from './motion/lib';
import pictureDevelops from './motion/picture-develops';
import headlineArrives from './motion/headline-arrives';
import './motion/picture-develops.css';
import './motion/headline-arrives.css';
import './style.css';

const productPath = (id) => '#/product/' + id;
const categoryPath = (name) => '#/shop?category=' + encodeURIComponent(name);
const links = [['Home', '#/'], ['Shop', '#/shop'], ['About', '#/about'], ['Contact', '#/contact']];
const cartKey = 'kairo-wear-cart';
const allSizes = [...new Set(products.flatMap((product) => product.sizes))];
const maxPrice = Math.ceil(Math.max(...products.map((product) => product.price)) / 50) * 50;

function Icon({ name }) {
  const paths = {
    arrow: 'M4 12h15m-6-6 6 6-6 6',
    diagonal: 'M6 18 18 6M8 6h10v10',
    bag: 'M4 8h16l1 13H3L4 8Zm4 1V6a4 4 0 0 1 8 0v3',
    close: 'm6 6 12 12M18 6 6 18',
    menu: 'M4 8h16M4 16h16',
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65"><path d={paths[name]} /></svg>;
}

function Brand() {
  return <a href="/#/" className="brand" aria-label="Kairo Wear home">KAIRO<span>WEAR</span><i aria-hidden="true">.</i></a>;
}

function Photo({ id, alt, position, eager = false, className }) {
  return <img className={className} src={photoUrl(id)} alt={alt} loading={eager ? 'eager' : 'lazy'} style={{ objectPosition: position }} />;
}

function ProductCard({ product }) {
  return <a className="product-card" href={'/' + productPath(product.id)}>
    <div className="product-image">
      <Photo id={product.photo} alt={product.name + ' in ' + product.color} position={product.position} />
      {product.isNew && <span className="new-label">New</span>}
    </div>
    <div className="product-caption">
      <div><h3>{product.name}</h3><p>{product.color}</p></div>
      <strong data-assumed>{money(product.price)}</strong>
    </div>
  </a>;
}

function Home() {
  return <>
    <section className="hero" data-enter>
      <div className="hero-copy">
        <p className="eyebrow"><span /> Cairo, Egypt</p>
        <h1>Cairo<br />Streetwear<span>.</span></h1>
        <p className="hero-lead">Oversized tees, heavyweight hoodies and utility layers. Shop the first Kairo Wear drop.</p>
        <a className="button dark" href="/#/shop">Shop the drop <Icon name="arrow" /></a>
      </div>
      <div className="hero-image" data-moment="picture-develops"><Photo id={26178659} alt="Black graphic hoodie and cap against a concrete building" eager /></div>
    </section>
    <section className="wrap home-section">
      <div className="section-head">
        <div><p className="eyebrow"><span /> Drop 01</p><h2>New arrivals</h2></div>
        <a className="text-link" href="/#/shop">View all products <Icon name="diagonal" /></a>
      </div>
      <div className="product-grid">{products.filter((product) => product.isNew).map((product) => <ProductCard key={product.id} product={product} />)}</div>
    </section>
    <section className="categories-section">
      <div className="wrap home-section">
        <div className="section-head"><h2 data-moment="headline-arrives">Shop by category</h2></div>
        <div className="category-grid">
          {categories.map(({ name, photo }) => <a key={name} href={'/' + categoryPath(name)} className="category-card">
            <div><Photo id={photo} alt="" /></div><h3>{name}</h3><span className="category-arrow"><Icon name="diagonal" /></span>
          </a>)}
        </div>
      </div>
    </section>
  </>;
}

function Shop({ query }) {
  const category = new URLSearchParams(query).get('category') || '';
  const [size, setSize] = useState('');
  const [price, setPrice] = useState(maxPrice);
  const [sort, setSort] = useState('featured');
  const results = products.filter((product) =>
    (!category || product.category === category) && (!size || product.sizes.includes(size)) && product.price <= price);
  if (sort === 'low') results.sort((a, b) => a.price - b.price);
  if (sort === 'high') results.sort((a, b) => b.price - a.price);
  if (sort === 'name') results.sort((a, b) => a.name.localeCompare(b.name));
  function reset() {
    setSize('');
    setPrice(maxPrice);
    setSort('featured');
    window.location.hash = '/shop';
  }
  return <section className="wrap shop-page" data-enter>
    <div className="page-heading" data-moment="headline-arrives"><p className="eyebrow"><span /> Drop 01</p><h1>Shop streetwear</h1></div>
    <div className="shop-body">
      <aside className="filters" aria-label="Product filters">
        <div className="filter-title"><h2>Filters</h2><button type="button" onClick={reset}>Clear all</button></div>
        <label>Category<select value={category} onChange={(e) => { window.location.hash = e.target.value ? categoryPath(e.target.value) : '#/shop'; }}>
          <option value="">All categories</option>{categories.map(({ name }) => <option key={name}>{name}</option>)}
        </select></label>
        <label>Size<select value={size} onChange={(e) => setSize(e.target.value)}>
          <option value="">All sizes</option>{allSizes.map((value) => <option key={value}>{value}</option>)}
        </select></label>
        <label>Max price <strong>{money(price)}</strong><input type="range" min="0" max={maxPrice} step="10" value={price} onChange={(e) => setPrice(Number(e.target.value))} /></label>
      </aside>
      <div className="shop-results">
        <div className="results-bar"><p aria-live="polite">{results.length} {results.length === 1 ? 'product' : 'products'}</p>
          <label>Sort by<select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Featured</option><option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option><option value="name">Name: A to Z</option>
          </select></label>
        </div>
        {results.length ? <div className="product-grid">{results.map((product) => <ProductCard key={product.id} product={product} />)}</div>
          : <div className="no-results"><h2>No matching products</h2><button className="button dark" onClick={reset}>Clear filters <Icon name="arrow" /></button></div>}
      </div>
    </div>
  </section>;
}

function Product({ product, onAdd }) {
  const [detail, setDetail] = useState(false);
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : '');
  const [sizeError, setSizeError] = useState(false);
  const firstSize = useRef(null);
  function add() {
    if (!size) {
      setSizeError(true);
      firstSize.current?.focus();
      return;
    }
    onAdd(product, size);
  }
  return <section className="wrap product-page" data-enter>
    <a className="text-link back-link" href="/#/shop">← Back to shop</a>
    <div className="product-layout">
      <div className="gallery">
        <div data-moment="picture-develops" className={'gallery-main' + (detail ? ' detail' : '')}><Photo id={product.photo} alt={product.name + (detail ? ', detail crop' : ', full view')} position={product.position} eager /></div>
        <div className="gallery-controls" aria-label="Product gallery">
          <button aria-pressed={!detail} onClick={() => setDetail(false)}>Full view</button>
          <button aria-pressed={detail} onClick={() => setDetail(true)}>Detail view</button>
        </div>
      </div>
      <div className="product-info">
        <a className="eyebrow text-link" href={'/' + categoryPath(product.category)}>{product.category}</a>
        <h1>{product.name}</h1><p className="detail-price" data-assumed>{money(product.price)}</p>
        <p>{product.description}</p><p><strong>Colour</strong> {product.color}</p>
        <fieldset><legend>Choose a size</legend><div className="sizes">
          {product.sizes.map((value, index) => <button key={value} ref={index === 0 ? firstSize : null} aria-pressed={size === value} onClick={() => { setSize(value); setSizeError(false); }}>{value}</button>)}
        </div>{sizeError && <p className="field-error" role="alert">Choose a size to add this item to your bag.</p>}</fieldset>
        <button className="button dark" onClick={add}>Add to bag <Icon name="bag" /></button>
      </div>
    </div>
  </section>;
}

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(cartKey));
    return Array.isArray(stored) ? stored.filter((line) => line && products.some((product) =>
      product.id === line.id && product.sizes.includes(line.size)) && Number.isSafeInteger(line.quantity) && line.quantity > 0) : [];
  } catch {
    return [];
  }
}

function Cart({ open, onClose, cart, onQuantity }) {
  const dialog = useRef(null);
  const lines = cart.map((line) => ({ ...line, product: products.find((product) => product.id === line.id) }));
  const total = lines.reduce((sum, line) => sum + line.quantity * line.product.price, 0);
  const message = ['Hi Kairo Wear, I would like to order:', '',
    ...lines.map(({ product, size, quantity }) => product.name + ' | Size ' + size + ' | Qty ' + quantity + ' | ' + money(product.price * quantity)),
    '', 'Total: ' + money(total)].join('\n');
  const url = 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(message);
  useEffect(() => {
    const element = dialog.current;
    if (!open) { if (element.open) element.close(); return; }
    element.showModal();
    document.body.classList.add('cart-open');
    return () => document.body.classList.remove('cart-open');
  }, [open]);
  return <dialog ref={dialog} className="cart" aria-labelledby="bag-title" onClose={onClose}
    onClick={(event) => { if (event.target === dialog.current && event.clientX < dialog.current.getBoundingClientRect().left) onClose(); }}>
    <div className="cart-header"><h2 id="bag-title">Your bag</h2><button className="icon-button" aria-label="Close bag" onClick={onClose} autoFocus><Icon name="close" /></button></div>
    {lines.length === 0 ? <div className="cart-empty"><p>Your bag is empty.</p><a className="button dark" href="/#/shop" onClick={onClose}>Shop the drop <Icon name="arrow" /></a></div> : <>
      <ul className="cart-items">{lines.map(({ id, size, quantity, product }) => <li key={id + size}>
        <Photo id={product.photo} alt="" position={product.position} />
        <div><a href={'/' + productPath(id)} onClick={onClose}><strong>{product.name}</strong></a><p>{product.color} / {size}</p>
          <div className="quantity">
            <button aria-label={'Decrease quantity of ' + product.name + ', ' + size} disabled={quantity === 1} onClick={() => onQuantity(id, size, quantity - 1)}>−</button>
            <span>{quantity}</span><button aria-label={'Increase quantity of ' + product.name + ', ' + size} onClick={() => onQuantity(id, size, quantity + 1)}>+</button>
          </div>
        </div>
        <div className="cart-line-end"><strong>{money(product.price * quantity)}</strong><button onClick={() => onQuantity(id, size, 0)} aria-label={'Remove ' + product.name + ', ' + size}>Remove</button></div>
      </li>)}</ul>
      <div className="cart-summary"><p><strong>Total</strong><strong>{money(total)}</strong></p>
        <a className="button dark" href={url} target="_blank" rel="noopener noreferrer">Order on WhatsApp <Icon name="diagonal" /></a>
        <small>Review and send your order in WhatsApp.</small>
      </div>
    </>}
  </dialog>;
}

function About() {
  return <section className="wrap editorial" data-enter>
    <div><p className="eyebrow"><span /> Cairo, Egypt</p><h1>About Kairo Wear</h1>
      <p>Kairo Wear is a streetwear brand from Cairo. Our first drop brings together boxy tees, heavyweight hoodies, straight-leg cargos and everyday caps.</p>
      <p>Start with a roomy tee, add a layer and finish with a pair of utility bottoms. Each piece is designed to work across the rest of the drop.</p>
      <a className="button dark" href="/#/shop">Shop the drop <Icon name="arrow" /></a>
    </div>
    <div className="editorial-image" data-moment="picture-develops"><Photo id={36491500} alt="Street scene in downtown Cairo" eager /></div>
  </section>;
}

function Contact() {
  return <section className="wrap editorial contact-page" data-enter>
    <div><p className="eyebrow"><span /> Cairo, Egypt</p><h1 data-moment="headline-arrives">Contact Kairo Wear</h1>
      <h2>Order enquiries</h2><p>Add your pieces to your bag, then open WhatsApp with your order summary. Include the product and size if you have a fit question.</p>
      <a className="button dark" href={'https://wa.me/' + whatsappNumber} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <Icon name="diagonal" /></a>
    </div>
    <div className="contact-type" aria-hidden="true"><div>KAIRO<br />WEAR<span>.</span></div></div>
  </section>;
}

function App() {
  const [location, setLocation] = useState(window.location.hash.slice(1) || '/');
  const [cart, setCart] = useState(readCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [path, query] = location.split('?');
  const product = path.startsWith('/product/') ? products.find((item) => productPath(item.id) === '#' + path) : null;
  useEffect(() => {
    const navigate = () => {
      const next = window.location.hash.slice(1) || '/';
      if (next.startsWith('/') && next.split('?')[0] !== path) window.scrollTo(0, 0);
      if (next.startsWith('/')) setLocation(next);
      setMenuOpen(false);
    };
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, [path]);
  useEffect(() => { try { localStorage.setItem(cartKey, JSON.stringify(cart)); } catch {} }, [cart]);
  useEffect(() => {
    const title = product?.name || ({ '/shop': 'Shop', '/about': 'About', '/contact': 'Contact', '/': 'Cairo Streetwear' })[path] || 'Page not found';
    document.title = title + ' | Kairo Wear';
  }, [path, product]);
  useEffect(() => {
    const elements = [...document.querySelectorAll('[data-moment]')];
    const active = elements.map((element) => {
      const mount = element.dataset.moment === 'picture-develops' ? pictureDevelops : headlineArrives;
      const instance = mount(element, {}, motion);
      element.dataset.momentMounted = '1';
      return instance;
    });
    document.documentElement.dataset.momentsReady = String(elements.length);
    return () => active.forEach((instance) => instance.destroy?.());
  }, [path]);
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  function add(product, size) {
    setCart((current) => {
      const existing = current.find((line) => line.id === product.id && line.size === size);
      return existing ? current.map((line) => line === existing ? { ...line, quantity: line.quantity + 1 } : line)
        : [...current, { id: product.id, size, quantity: 1 }];
    });
    setCartOpen(true);
  }
  function setQuantity(id, size, quantity) {
    setCart((current) => current.flatMap((line) => line.id === id && line.size === size
      ? (quantity > 0 ? [{ ...line, quantity }] : []) : [line]));
  }
  const activePath = product ? '/shop' : path;
  return <>
    <a className="skip-link" href="#main" onClick={(event) => { event.preventDefault(); document.getElementById('main').focus(); }}>Skip to content</a>
    <header className="site-header"><div className="wrap header-inner">
      <Brand />
      <nav id="site-nav" className={menuOpen ? 'open' : ''} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={'/' + href} onClick={() => setMenuOpen(false)} aria-current={href === '#' + activePath ? 'page' : undefined}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <button className="bag-button" onClick={() => setCartOpen(true)} aria-label={'Open bag, ' + count + ' items'}><Icon name="bag" /><span>Bag</span><b>{count}</b></button>
        <button className="icon-button menu-button" aria-expanded={menuOpen} aria-controls="site-nav" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
      </div>
    </div></header>
    <main id="main" tabIndex={-1}>
      {path === '/' ? <Home /> : path === '/shop' ? <Shop query={query} /> : product ? <Product key={product.id} product={product} onAdd={add} /> :
        path === '/about' ? <About /> : path === '/contact' ? <Contact /> :
        <section className="wrap no-results"><h1>Page not found</h1><a className="button dark" href="/#/shop">Back to shop <Icon name="arrow" /></a></section>}
    </main>
    <footer className="site-footer"><div className="wrap">
      <div className="footer-top"><div><Brand /><p>Streetwear from Cairo, Egypt.</p></div>
        <nav aria-label="Footer navigation">{links.slice(1).map(([label, href]) => <a key={href} href={'/' + href}>{label}</a>)}</nav>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Kairo Wear</span><a href="https://www.pexels.com/license/">Photography via Pexels</a></div>
    </div></footer>
    <Cart open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} onQuantity={setQuantity} />
  </>;
}

createRoot(document.getElementById('root')).render(<App />);








