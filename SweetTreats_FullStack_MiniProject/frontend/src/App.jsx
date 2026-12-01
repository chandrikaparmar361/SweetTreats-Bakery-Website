
import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation
} from "react-router-dom";

import {
  CakeSlice,
  Instagram,
  Facebook,
  Menu,
  X,
  ArrowUpRight,
  Heart,
  Sparkles
} from "lucide-react";

import { apiRequest } from "./api";

/* IMAGES */

const photos = {
  hero: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1500",
  about: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1000",
  fallback: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=900"
};

/* PRODUCT ID HELPER */

function getProductId(product) {
  return String(
    product?._id ||
    product?.id ||
    product?.productId ||
    product?.slug ||
    product?.name ||
    ""
  );
}

/* CART AND WISHLIST STORAGE */

function readSaved(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveSaved(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event("sweettreats-storage"));
}

function useSavedList(key) {
  const [items, setItems] = useState(() => readSaved(key));

  useEffect(() => {
    const sync = () => setItems(readSaved(key));

    window.addEventListener("sweettreats-storage", sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener("sweettreats-storage", sync);
      window.removeEventListener("storage", sync);
    };
  }, [key]);

  const updateItems = (value) => {
    saveSaved(key, value);
  };

  return [items, updateItems];
}

/* HEADER */

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  const links = [
    ["Home", "/"],
    ["About", "/about"],
    ["Products", "/products"],
    ["Cart", "/cart"],
    ["Wishlist", "/wishlist"],
    ["Sweet Tips", "/tips"],
    ["Contact", "/contact"]
  ];

  return (
    <header className="header">
      <div className="nav-wrap">
        <Link className="brand" to="/">
          <span className="brand-icon"><CakeSlice size={22} /></span>
          <span>
            sweet<span className="brand-light">treats.</span>
            <small>BAKED WITH LOVE</small>
          </span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map(([label, path]) => (
            <NavLink end={path === "/"} key={path} to={path}>
              {label}
            </NavLink>
          ))}

          <NavLink className="nav-cta" to="/contact">
            Let's talk <ArrowUpRight size={15} />
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

/* FOOTER */

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link className="brand footer-brand" to="/">
            <span className="brand-icon"><CakeSlice size={22} /></span>
            <span>
              sweet<span className="brand-light">treats.</span>
              <small>BAKED WITH LOVE</small>
            </span>
          </Link>
          <p>Little moments deserve<br />something wonderfully sweet.</p>
        </div>

        <div>
          <h4>Explore</h4>
          <Link to="/about">Our story</Link>
          <Link to="/products">The menu</Link>
          <Link to="/cart">My Cart</Link>
          <Link to="/wishlist">My Wishlist</Link>
          <Link to="/tips">Sweet tips</Link>
        </div>

        <div>
          <h4>Say hello</h4>
          <Link to="/contact">Contact us</Link>
          <a href="mailto:hello@sweettreats.example">
            hello@sweettreats.example
          </a>
          <span>Ahmedabad, Gujarat</span>
        </div>

        <div>
          <h4>Follow along</h4>
          <div className="socials">
            <a href="https://instagram.com" aria-label="Instagram"><Instagram /></a>
            <a href="https://facebook.com" aria-label="Facebook"><Facebook /></a>
          </div>
          <span>@sweettreats.bakery</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 SweetTreats. Made with love & a little sugar.</span>
        <span>Freshly baked · Always heartfelt</span>
      </div>
    </footer>
  );
}

function Layout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

/* PAGE HERO */

function PageHero({ label, title, text }) {
  return (
    <section className="page-hero">
      <span className="eyebrow">{label}</span>
      <h1>{title}</h1>
      <p>{text}</p>
    </section>
  );
}

/* PRODUCT CARD */

function ProductCard({ product, admin = false, onEdit, onDelete }) {
  const [cart, setCart] = useSavedList("sweettreats-cart");
  const [wishlist, setWishlist] = useSavedList("sweettreats-wishlist");

  const productId = getProductId(product);

  const liked = wishlist.some(
    p => getProductId(p) === productId
  );

  const addToCart = () => {
    if (!productId) {
      alert("Product information is missing. Please refresh the page.");
      return;
    }

    const found = cart.find(
      p => getProductId(p) === productId
    );

    if (found) {
      setCart(
        cart.map(p =>
          getProductId(p) === productId
            ? { ...p, quantity: (p.quantity || 1) + 1 }
            : p
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          cartId: productId,
          quantity: 1
        }
      ]);
    }

    alert("Product added to Cart!");
  };

  const toggleWishlist = () => {
    if (!productId) {
      alert("Product information is missing. Please refresh the page.");
      return;
    }

    if (liked) {
      setWishlist(
        wishlist.filter(p => getProductId(p) !== productId)
      );
    } else {
      setWishlist([
        ...wishlist,
        { ...product, cartId: productId }
      ]);
    }
  };

  return (
    <article className="product-card">
      <div className="product-photo">
        <img
          src={product.image || photos.fallback}
          alt={product.name}
          onError={e => {
            e.currentTarget.src = photos.fallback;
          }}
        />

        <span className="product-tag">{product.category}</span>

        {!admin && (
          <button
            type="button"
            className={`heart ${liked ? "liked" : ""}`}
            onClick={toggleWishlist}
            aria-label="Add to wishlist"
          >
            <Heart
              size={17}
              fill={liked ? "currentColor" : "none"}
            />
          </button>
        )}
      </div>

      <div className="product-info">
        <div>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>

        <div className="product-bottom">
          <strong>
            ₹{Number(product.price).toLocaleString("en-IN")}
          </strong>

          {admin ? (
            <div className="admin-actions">
              <button onClick={() => onEdit(product)}>Edit</button>
              <button
                className="delete-btn"
                onClick={() => onDelete(product._id)}
              >
                Delete
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="add-cart-btn"
              onClick={addToCart}
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

/* HOME PAGE */

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    apiRequest("/products")
      .then(data => {
        setProducts(Array.isArray(data) ? data : data.products || []);
      })
      .catch(() => setProducts([]));
  }, []);

  const fallbackProducts = [
    {
      name: "Velvet Rose Cake",
      category: "Cakes",
      price: 850,
      image: photos.hero
    },
    {
      name: "Berry Bliss Cupcakes",
      category: "Cupcakes",
      price: 180,
      image: photos.fallback
    },
    {
      name: "Classic Croissant",
      category: "Pastries",
      price: 110,
      image: photos.about
    }
  ];

  return (
    <Layout>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <Sparkles size={14} /> A LITTLE JOY IN EVERY BITE
          </span>

          <h1>Made with love.<br /><em>Shared with joy.</em></h1>

          <p>
            From celebration cakes to everyday little treats,
            we bake the kind of happiness you can taste.
          </p>

          <div className="hero-actions">
            <Link className="btn btn-dark" to="/products">
              Explore our menu <ArrowUpRight size={17} />
            </Link>
            <Link className="text-link" to="/about">
              Our story <span>↗</span>
            </Link>
          </div>

          <div className="hero-note">
            <span className="note-stars">★★★★★</span>
            <span>Freshly baked, always from the heart</span>
          </div>
        </div>

        <div className="hero-image">
          <img src={photos.hero} alt="Beautiful decorated cake" />
          <div className="image-sticker">
            <span>♡</span>
            <small>made fresh<br />for you</small>
          </div>
        </div>
        <div className="hero-shape"></div>
      </section>

      <section className="promise section-pad">
        <div className="promise-item">
          <span>01</span>
          <div><h3>Fresh ingredients</h3><p>Only the good stuff goes into every bake.</p></div>
        </div>
        <div className="promise-item">
          <span>02</span>
          <div><h3>Made with care</h3><p>Small batches, thoughtful details, big love.</p></div>
        </div>
        <div className="promise-item">
          <span>03</span>
          <div><h3>Joy delivered</h3><p>A little sweetness for your special moments.</p></div>
        </div>
      </section>

      <section className="section-pad featured">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE CROWD FAVOURITES</span>
            <h2>A few of our <em>happy things.</em></h2>
          </div>
          <Link className="text-link" to="/products">View all treats ↗</Link>
        </div>

        <div className="product-grid">
          {(products.length ? products.slice(0, 3) : fallbackProducts).map((p, i) => (
            <ProductCard key={getProductId(p) || i} product={p} />
          ))}
        </div>
      </section>

      <section className="story-band">
        <div className="story-photo">
          <img src={photos.about} alt="Freshly baked pastry" />
        </div>
        <div className="story-copy">
          <span className="eyebrow">A NOTE FROM OUR KITCHEN</span>
          <h2>Good things take time.<br /><em>Great things take butter.</em></h2>
          <p>
            We believe the best memories are made around a table,
            with crumbs on the plate and smiles all around.
          </p>
          <Link className="btn btn-outline" to="/about">
            Get to know us <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <section className="quote-section">
        <span className="quote-mark">“</span>
        <p>Happiness is knowing there's a little something sweet waiting for you.</p>
        <span className="eyebrow">THE SWEETTREAT PROMISE</span>
      </section>

      <section className="cta-strip">
        <div>
          <span className="eyebrow">YOUR NEXT HAPPY MOMENT</span>
          <h2>Shall we make it <em>sweet?</em></h2>
        </div>
        <Link className="btn btn-dark" to="/contact">
          Get in touch <ArrowUpRight size={17} />
        </Link>
      </section>
    </Layout>
  );
}

/* PRODUCTS PAGE */

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    apiRequest("/products")
      .then(data => {
        setProducts(Array.isArray(data) ? data : data.products || []);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const categories = [
    "All",
    ...new Set(products.map(p => p.category).filter(Boolean))
  ];

  const shown = category === "All"
    ? products
    : products.filter(p => p.category === category);

  return (
    <Layout>
      <PageHero
        label="FRESH FROM OUR KITCHEN"
        title={<>The sweet <em>selection.</em></>}
        text="A little something for every craving, celebration and in-between moment."
      />

      <section className="section-pad menu-section">
        <div className="filter-row">
          {categories.map(c => (
            <button
              key={c}
              className={category === c ? "filter active" : "filter"}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="status">Baking up the menu…</p>
        ) : error ? (
          <p className="error-text">
            {error} — please make sure the backend is running.
          </p>
        ) : shown.length ? (
          <div className="product-grid">
            {shown.map((p, i) => (
              <ProductCard key={getProductId(p) || i} product={p} />
            ))}
          </div>
        ) : (
          <div className="empty-state">No treats in this category just yet.</div>
        )}
      </section>
    </Layout>
  );
}

/* ABOUT PAGE */

function About() {
  return (
    <Layout>
      <PageHero
        label="A LITTLE ABOUT US"
        title={<>A bakery with a <em>happy heart.</em></>}
        text="We are here for the candles, the celebrations, the quiet coffees and all the sweet little moments in between."
      />

      <section className="about-layout section-pad">
        <div className="about-img">
          <img src={photos.about} alt="Fresh golden pastry" />
          <span className="about-stamp">A pinch<br />of love<br />in every bake ♡</span>
        </div>
        <div className="about-copy">
          <span className="eyebrow">OUR STORY</span>
          <h2>Not just dessert.<br /><em>A little feeling.</em></h2>
          <p>SweetTreats began with one simple thought: everyday moments deserve to feel special.</p>
          <p>We keep our menu thoughtful, our batches fresh and our details full of care.</p>
          <div className="signature">With love,<strong>Team SweetTreats</strong></div>
        </div>
      </section>

      <section className="values section-pad">
        <div><span>♡</span><h3>Thoughtful baking</h3><p>Good ingredients and a little extra attention.</p></div>
        <div><span>✧</span><h3>Made to share</h3><p>Because sweetness is always better together.</p></div>
        <div><span>☼</span><h3>Everyday magic</h3><p>Small treats can make a big, happy difference.</p></div>
      </section>
    </Layout>
  );
}

/* CART PAGE */

function Cart() {
  const [cart, setCart] = useSavedList("sweettreats-cart");

  const updateQuantity = (id, change) => {
    setCart(
      cart
        .map(p =>
          getProductId(p) === id
            ? { ...p, quantity: (p.quantity || 1) + change }
            : p
        )
        .filter(p => p.quantity > 0)
    );
  };

  const removeItem = id => {
    setCart(cart.filter(p => getProductId(p) !== id));
  };

  const total = cart.reduce(
    (sum, p) => sum + Number(p.price) * (p.quantity || 1),
    0
  );

  return (
    <Layout>
      <PageHero
        label="YOUR SWEET SELECTION"
        title={<>Your <em>Cart.</em></>}
        text="Everything you picked, ready for checkout."
      />

      <section className="section-pad">
        {cart.length === 0 ? (
          <div className="empty-state">
            <h2>Your cart is empty!</h2>
            <Link className="btn btn-dark" to="/products">Explore Products</Link>
          </div>
        ) : (
          <>
            <div className="cart-list">
              {cart.map(p => {
                const id = getProductId(p);
                return (
                  <div className="cart-item" key={id}>
                    <img
                      src={p.image || photos.fallback}
                      alt={p.name}
                      onError={e => { e.currentTarget.src = photos.fallback; }}
                    />
                    <div>
                      <h3>{p.name}</h3>
                      <p>₹{p.price}</p>
                      <div className="quantity-controls">
                        <button onClick={() => updateQuantity(id, -1)}>−</button>
                        <span>{p.quantity || 1}</span>
                        <button onClick={() => updateQuantity(id, 1)}>+</button>
                      </div>
                      <button onClick={() => removeItem(id)}>Remove</button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="cart-total">
              <h2>Total: ₹{total.toLocaleString("en-IN")}</h2>
              <Link to="/checkout">Proceed to Checkout →</Link>
            </div>
          </>
        )}
      </section>
    </Layout>
  );
}

/* WISHLIST PAGE */

function Wishlist() {
  const [wishlist, setWishlist] = useSavedList("sweettreats-wishlist");

  const removeItem = id => {
    setWishlist(wishlist.filter(p => getProductId(p) !== id));
  };

  return (
    <Layout>
      <PageHero
        label="YOUR FAVOURITES"
        title={<>My <em>Wishlist.</em></>}
        text="Your most-loved bakery treats, all in one place."
      />

      <section className="section-pad">
        {wishlist.length === 0 ? (
          <div className="empty-state">
            <h2>Your wishlist is empty!</h2>
            <Link className="btn btn-dark" to="/products">Explore Products</Link>
          </div>
        ) : (
          <div className="product-grid">
            {wishlist.map(p => (
              <div key={getProductId(p)}>
                <ProductCard product={p} />
                <button
                  className="filter"
                  onClick={() => removeItem(getProductId(p))}
                >
                  Remove from Wishlist
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
}

/* CHECKOUT PAGE */

function Checkout() {
  const [cart, setCart] = useSavedList("sweettreats-cart");

  const [form, setForm] = useState({
    customerName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const total = cart.reduce(
    (sum, p) => sum + Number(p.price) * (p.quantity || 1),
    0
  );

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const placeOrder = async e => {
    e.preventDefault();
    setMessage("");

    if (cart.length === 0) {
      setMessage("Your cart is empty!");
      return;
    }

    try {
      setLoading(true);

      const result = await apiRequest("/orders", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          items: cart.map(p => ({
            productId: getProductId(p),
            name: p.name,
            price: Number(p.price),
            quantity: p.quantity || 1
          })),
          totalAmount: total
        })
      });

      setMessage(result.message || "Order placed successfully!");
      setCart([]);

      setForm({
        customerName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        pincode: ""
      });
    } catch (error) {
      setMessage(error.message || "Order could not be placed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <PageHero
        label="ALMOST THERE"
        title={<>Sweet <em>Checkout.</em></>}
        text="Enter your delivery details to complete your order."
      />

      <section className="section-pad">
        {cart.length === 0 ? (
          <div className="empty-state">
            <h2>Your cart is empty!</h2>
            <Link className="btn btn-dark" to="/products">Explore Products</Link>
          </div>
        ) : (
          <form className="contact-form" onSubmit={placeOrder}>
            <h3>Delivery Details</h3>
            <p>Please enter your delivery information.</p>

            <label>
              Full Name
              <input name="customerName" value={form.customerName} onChange={handleChange} required />
            </label>

            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={handleChange} required />
            </label>

            <label>
              Mobile Number
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} required />
            </label>

            <label>
              Address
              <textarea name="address" rows="3" value={form.address} onChange={handleChange} required />
            </label>

            <div className="form-two">
              <label>
                City
                <input name="city" value={form.city} onChange={handleChange} required />
              </label>
              <label>
                Pincode
                <input name="pincode" value={form.pincode} onChange={handleChange} required />
              </label>
            </div>

            <h3>Payment Method</h3>
            <p>Cash on Delivery (COD)</p>
            <h3>Total Amount: ₹{total.toLocaleString("en-IN")}</h3>

            <button className="btn btn-dark submit-btn" type="submit" disabled={loading}>
              {loading ? "Placing Order..." : "Place Order"}
              <ArrowUpRight size={17} />
            </button>

            {message && (
              <p className={message.toLowerCase().includes("success") ? "success-text" : "error-text"}>
                {message}
              </p>
            )}
          </form>
        )}
      </section>
    </Layout>
  );
}

/* CONTACT PAGE */

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const validate = () => {
    const e = {};

    if (!form.name.trim()) e.name = "Please enter your name.";

    if (!form.email.trim()) {
      e.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Please enter a valid email address.";
    }

    if (!form.message.trim()) {
      e.message = "Please write a little message.";
    } else if (form.message.trim().length < 10) {
      e.message = "Message should be at least 10 characters.";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const change = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const submit = async e => {
    e.preventDefault();
    setStatus("");

    if (!validate()) return;

    setBusy(true);

    try {
      const result = await apiRequest("/contact", {
        method: "POST",
        body: JSON.stringify(form)
      });

      setStatus(result.message);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus(err.message + " (Is the backend running?)");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Layout>
      <PageHero
        label="WE'D LOVE TO HEAR FROM YOU"
        title={<>Let's make something <em>sweet.</em></>}
        text="Have a question, a celebration coming up or simply want to say hello?"
      />

      <section className="contact-layout section-pad">
        <div className="contact-details">
          <span className="eyebrow">COME SAY HELLO</span>
          <h2>Every good thing<br />starts with <em>hello.</em></h2>
          <p>Tell us what you're dreaming up. We'll bring the sprinkles.</p>

          <div className="contact-detail">
            <span>01</span>
            <div><small>EMAIL US</small><strong>hello@sweettreats.example</strong></div>
          </div>
          <div className="contact-detail">
            <span>02</span>
            <div><small>FIND OUR KITCHEN</small><strong>Ahmedabad, Gujarat, India</strong></div>
          </div>
          <div className="contact-detail">
            <span>03</span>
            <div><small>BAKING HOURS</small><strong>Monday – Saturday · 9 AM – 7 PM</strong></div>
          </div>
        </div>

        <form className="contact-form" onSubmit={submit} noValidate>
          <h3>Drop us a note <span>✉</span></h3>
          <p>We'll get back to you as soon as we can.</p>

          <label>
            Your name
            <input name="name" value={form.name} onChange={change} placeholder="What should we call you?" />
            {errors.name && <small className="field-error">{errors.name}</small>}
          </label>

          <label>
            Email address
            <input name="email" value={form.email} onChange={change} placeholder="you@example.com" />
            {errors.email && <small className="field-error">{errors.email}</small>}
          </label>

          <label>
            Your message
            <textarea name="message" value={form.message} onChange={change} rows="4" placeholder="Tell us a little about it…" />
            {errors.message && <small className="field-error">{errors.message}</small>}
          </label>

          <button className="btn btn-dark submit-btn" disabled={busy}>
            {busy ? "Sending…" : "Send your message"}
            <ArrowUpRight size={17} />
          </button>

          {status && (
            <p className={status.toLowerCase().includes("thank") ? "success-text" : "error-text"}>
              {status}
            </p>
          )}
        </form>
      </section>
    </Layout>
  );
}

/* SWEET TIPS PAGE */

function Tips() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=9")
      .then(r => {
        if (!r.ok) throw new Error("Could not load the tips.");
        return r.json();
      })
      .then(setPosts)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = posts.filter(
    p =>
      p.title.includes(search.toLowerCase()) ||
      p.body.includes(search.toLowerCase())
  );

  return (
    <Layout>
      <PageHero
        label="A LITTLE INSPIRATION"
        title={<>A sprinkle of <em>something lovely.</em></>}
        text="A little reading corner for curious minds and sweet breaks."
      />

      <section className="section-pad tips-section">
        <div className="tips-toolbar">
          <div>
            <span className="eyebrow">THE SWEET READ</span>
            <h2>Little notes, big ideas.</h2>
          </div>
          <input
            className="search-input"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search notes…"
          />
        </div>

        {loading ? (
          <p className="status">Gathering a few lovely reads…</p>
        ) : error ? (
          <p className="error-text">{error}</p>
        ) : (
          <div className="tips-grid">
            {filtered.map(post => (
              <article className="tip-card" key={post.id}>
                <span className="tip-number">
                  NOTE NO. {String(post.id).padStart(2, "0")}
                </span>
                <h3>{post.title}</h3>
                <p>{post.body}</p>
                <span className="tip-read">A LITTLE READ ↗</span>
              </article>
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
}

/* ADMIN PAGE */

function Admin() {
  const blank = {
    name: "",
    category: "Cakes",
    price: "",
    quantity: "",
    description: "",
    image: ""
  };

  const [form, setForm] = useState(blank);
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const load = () =>
    apiRequest("/products")
      .then(data => setProducts(Array.isArray(data) ? data : data.products || []))
      .catch(e => setMessage(e.message));

  useEffect(() => {
    load();
  }, []);

  const change = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const save = async e => {
    e.preventDefault();
    setMessage("");

    if (!form.name.trim() || !form.price || !form.quantity || !form.description.trim()) {
      setMessage("Please complete all required fields.");
      return;
    }

    setBusy(true);

    try {
      const body = {
        ...form,
        price: Number(form.price),
        quantity: Number(form.quantity)
      };

      await apiRequest(
        editing ? `/products/${editing}` : "/products",
        {
          method: editing ? "PUT" : "POST",
          body: JSON.stringify(body)
        }
      );

      setMessage(editing ? "Product updated!" : "Product added!");
      setForm(blank);
      setEditing(null);
      await load();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  };

  const edit = p => {
    setEditing(p._id);
    setForm({
      name: p.name,
      category: p.category,
      price: p.price,
      quantity: p.quantity,
      description: p.description,
      image: p.image || ""
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async id => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await apiRequest(`/products/${id}`, { method: "DELETE" });
      setMessage("Product deleted.");
      await load();
    } catch (e) {
      setMessage(e.message);
    }
  };

  return (
    <Layout>
      <PageHero
        label="THE LITTLE BACK OFFICE"
        title={<>Manage the <em>goodies.</em></>}
        text="Add, update and remove menu items. Every change is saved to your MongoDB database."
      />

      <section className="section-pad admin-section">
        <div className="admin-form-wrap">
          <div>
            <span className="eyebrow">PRODUCT MANAGEMENT</span>
            <h2>{editing ? "Edit a treat" : "Add a new treat"}</h2>
            <p className="muted">This page demonstrates Create and Update operations.</p>
          </div>

          <form className="admin-form" onSubmit={save}>
            <div className="form-two">
              <label>
                Product name
                <input name="name" value={form.name} onChange={change} placeholder="e.g. Lemon Drizzle Cake" />
              </label>

              <label>
                Category
                <select name="category" value={form.category} onChange={change}>
                  <option>Cakes</option>
                  <option>Cupcakes</option>
                  <option>Pastries</option>
                  <option>Desserts</option>
                  <option>Cookies</option>
                </select>
              </label>

              <label>
                Price (₹)
                <input name="price" type="number" min="0" value={form.price} onChange={change} placeholder="450" />
              </label>

              <label>
                Quantity
                <input name="quantity" type="number" min="0" value={form.quantity} onChange={change} placeholder="10" />
              </label>
            </div>

            <label>
              Description
              <textarea name="description" rows="3" value={form.description} onChange={change} placeholder="Describe this lovely treat…" />
            </label>

            <label>
              Image URL
              <input name="image" value={form.image} onChange={change} placeholder="https://…" />
            </label>

            <div className="admin-form-actions">
              <button className="btn btn-dark" disabled={busy}>
                {busy ? "Saving…" : editing ? "Update product" : "Add product"}
                <ArrowUpRight size={16} />
              </button>

              {editing && (
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setEditing(null);
                    setForm(blank);
                  }}
                >
                  Cancel edit
                </button>
              )}
            </div>

            {message && <p className="status">{message}</p>}
          </form>
        </div>

        <div className="admin-list-head">
          <div>
            <span className="eyebrow">CURRENT MENU</span>
            <h2>Your products <small>({products.length})</small></h2>
          </div>
          <button className="text-link" onClick={load}>Refresh ↻</button>
        </div>

        <div className="product-grid">
          {products.map((p, i) => (
            <ProductCard
              key={getProductId(p) || i}
              product={p}
              admin
              onEdit={edit}
              onDelete={remove}
            />
          ))}
        </div>
      </section>
    </Layout>
  );
}

/* MAIN APP AND ROUTES */

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/tips" element={<Tips />} />
        <Route path="/admin" element={<Admin />} />

        <Route
          path="*"
          element={
            <Layout>
              <PageHero
                label="404 · PAGE NOT FOUND"
                title={<>Oops, this page is <em>crumbs.</em></>}
                text="The page you're looking for isn't here. Let's find something sweet instead."
              />
              <div className="center-link">
                <Link className="btn btn-dark" to="/">Back home</Link>
              </div>
            </Layout>
          }
        />
      </Routes>

      <a className="admin-float" href="/admin" title="Admin product manager">
        Manage menu ↗
      </a>
    </>
  );
}
