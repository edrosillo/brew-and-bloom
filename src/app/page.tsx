import { LeafDecoration1, LeafDecoration2 } from "@/components/Decorations";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 flex items-center justify-between bg-[#fffff3]/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-sage/10 px-6 py-4 md:px-20 lg:px-40 text-forest">
        <div className="flex items-center gap-2">
          <h2 className="text-forest dark:text-white text-xl font-black tracking-tight font-serif">Brew & Bloom</h2>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a className="text-forest dark:text-slate-200 text-sm font-semibold hover:text-primary transition-colors" href="#">Cafe</a>
          <a className="text-forest dark:text-slate-200 text-sm font-semibold hover:text-primary transition-colors" href="#">Plants</a>
          <a className="text-forest dark:text-slate-200 text-sm font-semibold hover:text-primary transition-colors" href="#">Shop</a>
          <a className="text-forest dark:text-slate-200 text-sm font-semibold hover:text-primary transition-colors" href="#location">Location</a>
        </nav>
        <button className="bg-primary text-white px-6 py-2 rounded-full font-bold text-sm hover:opacity-90 transition-all">
          Shop Now
        </button>
      </header>

      <main className="flex-grow">
        <div className="relative h-[90vh] w-full overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "linear-gradient(rgba(26, 51, 32, 0.4), rgba(26, 51, 32, 0.6)), url('/assets/hero.jpg')" }}></div>
          <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-white text-6xl md:text-8xl font-black mb-4 font-serif leading-none">
              Brew & Bloom
            </h1>
            <p className="text-white/90 text-lg md:text-2xl font-light mb-8 max-w-2xl">
              Come for the coffee and stay for the plants. A sanctuary for growth and caffeine in Greenville.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl">
                Explore the Cafe
              </button>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
                Browse Nursery
              </button>
            </div>
          </div>
        </div>

        <section className="relative max-w-7xl mx-auto px-6 py-20 md:px-20">
          <LeafDecoration1 className="-left-10 top-20" />
          <LeafDecoration2 className="right-4 top-40" />
          <div className="flex flex-col items-center mb-12 text-center">
            <span className="text-primary font-bold uppercase tracking-widest text-xs mb-2">The Roastery</span>
            <h2 className="text-forest dark:text-white text-4xl font-black font-serif">Artisanal Varieties</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            <div className="bg-white/50 dark:bg-slate-800/50 p-6 rounded-xl border border-sage/10 hover:border-primary/30 transition-all group shadow-sm flex flex-col items-center text-center">
              <div className="w-full aspect-square rounded-lg overflow-hidden mb-6">
                <img alt="House Roast" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="/assets/image_2.jpg" />
              </div>
              <h3 className="text-xl font-bold mb-2 font-serif">House Roast</h3>
              <p className="text-sage dark:text-slate-400 text-sm leading-relaxed">Our signature earthy blend sourced from sustainable high-altitude farms.</p>
            </div>
            <div className="bg-white/50 dark:bg-slate-800/50 p-6 rounded-xl border border-sage/10 hover:border-primary/30 transition-all group shadow-sm flex flex-col items-center text-center">
              <div className="w-full aspect-square rounded-lg overflow-hidden mb-6">
                <img alt="Pour Over" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="/assets/image_3.jpg" />
              </div>
              <h3 className="text-xl font-bold mb-2 font-serif">Pour Over</h3>
              <p className="text-sage dark:text-slate-400 text-sm leading-relaxed">Precision-brewed single origins highlighting delicate flavor profiles.</p>
            </div>
            <div className="bg-white/50 dark:bg-slate-800/50 p-6 rounded-xl border border-sage/10 hover:border-primary/30 transition-all group shadow-sm flex flex-col items-center text-center">
              <div className="w-full aspect-square rounded-lg overflow-hidden mb-6">
                <img alt="Botanical Brews" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="/assets/image_4.jpg" />
              </div>
              <h3 className="text-xl font-bold mb-2 font-serif">Botanical Brews</h3>
              <p className="text-sage dark:text-slate-400 text-sm leading-relaxed">Unique infusions featuring lavender, rose, and our own nursery herbs.</p>
            </div>
            <div className="bg-white/50 dark:bg-slate-800/50 p-6 rounded-xl border border-sage/10 hover:border-primary/30 transition-all group shadow-sm flex flex-col items-center text-center">
              <div className="w-full aspect-square rounded-lg overflow-hidden mb-6">
                <img alt="Nitro Cold Brew" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="/assets/image_5.jpg" />
              </div>
              <h3 className="text-xl font-bold mb-2 font-serif">Nitro Cold Brew</h3>
              <p className="text-sage dark:text-slate-400 text-sm leading-relaxed">Velvety smooth, nitrogen-infused 24-hour slow steep coffee.</p>
            </div>
          </div>
        </section>

        <section className="relative bg-white/40 dark:bg-slate-900/50 py-24 overflow-hidden">
          <LeafDecoration2 className="-right-10 top-40" />
          <LeafDecoration1 className="-left-20 top-80" />
          <div className="max-w-7xl mx-auto px-6 md:px-20">
            <div className="flex justify-between items-end mb-12">
              <div>
                <span className="text-primary font-bold uppercase tracking-widest text-xs mb-2 block">Our Nursery</span>
                <h2 className="text-forest dark:text-white text-4xl font-black font-serif">Curated Greenery</h2>
              </div>
              <a className="text-forest dark:text-slate-300 font-bold border-b-2 border-primary pb-1 hidden sm:block" href="#">View all plants</a>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {/* Plant Cards */}
              <div className="flex flex-col gap-4">
                <div className="aspect-[4/5] overflow-hidden rounded-xl">
                  <img alt="Monstera Deliciosa" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" src="/assets/image_6.jpg" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase bg-primary/20 text-forest self-start px-2 py-0.5 rounded">Store Pickup</span>
                  <h4 className="font-bold text-lg">Monstera Deliciosa</h4>
                  <p className="text-sage text-sm italic">Swiss Cheese Plant</p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="aspect-[4/5] overflow-hidden rounded-xl">
                  <img alt="Ficus Lyrata" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" src="/assets/image_7.jpg" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase bg-primary/20 text-forest self-start px-2 py-0.5 rounded">Buy Online</span>
                  <h4 className="font-bold text-lg">Ficus Lyrata</h4>
                  <p className="text-sage text-sm italic">Fiddle Leaf Fig</p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="aspect-[4/5] overflow-hidden rounded-xl">
                  <img alt="Sansevieria" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" src="/assets/image_8.jpg" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase bg-primary/20 text-forest self-start px-2 py-0.5 rounded">Store Pickup</span>
                  <h4 className="font-bold text-lg">Sansevieria</h4>
                  <p className="text-sage text-sm italic">Snake Plant</p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="aspect-[4/5] overflow-hidden rounded-xl">
                  <img alt="Calathea" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" src="/assets/image_9.jpg" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase bg-primary/20 text-forest self-start px-2 py-0.5 rounded">Buy Online</span>
                  <h4 className="font-bold text-lg">Calathea</h4>
                  <p className="text-sage text-sm italic">Orbifolia</p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="aspect-[4/5] overflow-hidden rounded-xl">
                  <img alt="Pilea Peperomioides" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" src="/assets/image_10.jpg" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase bg-primary/20 text-forest self-start px-2 py-0.5 rounded">Store Pickup</span>
                  <h4 className="font-bold text-lg">Pilea Peperomioides</h4>
                  <p className="text-sage text-sm italic">Chinese Money Plant</p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="aspect-[4/5] overflow-hidden rounded-xl">
                  <img alt="ZZ Plant" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" src="/assets/image_11.jpg" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase bg-primary/20 text-forest self-start px-2 py-0.5 rounded">Buy Online</span>
                  <h4 className="font-bold text-lg">Zamioculcas Zamiifolia</h4>
                  <p className="text-sage text-sm italic">ZZ Plant</p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="aspect-[4/5] overflow-hidden rounded-xl">
                  <img alt="Anthurium" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" src="/assets/image_12.jpg" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase bg-primary/20 text-forest self-start px-2 py-0.5 rounded">Store Pickup</span>
                  <h4 className="font-bold text-lg">Anthurium</h4>
                  <p className="text-sage text-sm italic">Flamingo Flower</p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="aspect-[4/5] overflow-hidden rounded-xl">
                  <img alt="Peace Lily" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" src="/assets/image_13.jpg" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase bg-primary/20 text-forest self-start px-2 py-0.5 rounded">Buy Online</span>
                  <h4 className="font-bold text-lg">Spathiphyllum</h4>
                  <p className="text-sage text-sm italic">Peace Lily</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-20">
          <LeafDecoration1 className="left-1/4 top-0 rotate-45" />
          <LeafDecoration2 className="right-1/4 top-[40%] -rotate-45" />
          <div className="max-w-7xl mx-auto px-6 mb-12 text-center relative z-10">
            <h2 className="text-forest dark:text-white text-3xl font-black font-serif">Follow Our Growth</h2>
            <p className="text-sage italic">#BrewAndBloomDaily</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-1 px-1 relative z-10">
            <div className="aspect-square overflow-hidden"><img alt="Gallery 1" className="w-full h-full object-cover hover:scale-105 transition-transform" src="/assets/image_14.jpg" /></div>
            <div className="aspect-square overflow-hidden"><img alt="Gallery 2" className="w-full h-full object-cover hover:scale-105 transition-transform" src="/assets/image_15.jpg" /></div>
            <div className="aspect-square overflow-hidden"><img alt="Gallery 3" className="w-full h-full object-cover hover:scale-105 transition-transform" src="/assets/image_16.jpg" /></div>
            <div className="aspect-square overflow-hidden"><img alt="Gallery 4" className="w-full h-full object-cover hover:scale-105 transition-transform" src="/assets/image_17.jpg" /></div>
            <div className="aspect-square overflow-hidden"><img alt="Gallery 5" className="w-full h-full object-cover hover:scale-105 transition-transform" src="/assets/image_18.jpg" /></div>
            <div className="aspect-square overflow-hidden"><img alt="Gallery 6" className="w-full h-full object-cover hover:scale-105 transition-transform" src="/assets/image_19.jpg" /></div>
            <div className="aspect-square overflow-hidden"><img alt="Gallery 7" className="w-full h-full object-cover hover:scale-105 transition-transform" src="/assets/image_20.jpg" /></div>
            <div className="aspect-square overflow-hidden"><img alt="Gallery 8" className="w-full h-full object-cover hover:scale-105 transition-transform" src="/assets/image_21.jpg" /></div>
          </div>
        </section>

        <section className="relative bg-[#fffff3] dark:bg-background-dark py-24 px-6 md:px-20 lg:px-40" id="location">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
            <div className="flex-1 space-y-8">
              <div>
                <span className="text-primary font-bold uppercase tracking-widest text-xs mb-2 block">Find Us</span>
                <h2 className="text-forest dark:text-white text-4xl font-black font-serif mb-4">Visit the Sanctuary</h2>
                <p className="text-sage text-lg">Located in the heart of Upstate South Carolina, our doors are open to everyone looking for a fresh breath and a warm cup.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="text-lg font-bold border-b border-primary w-fit pr-8 font-serif">Location</h4>
                  <p className="text-forest/80 dark:text-slate-300">
                    102 N Main St,<br />
                    Greenville, SC 29601
                  </p>
                </div>
                <div className="space-y-4">
                  <h4 className="text-lg font-bold border-b border-primary w-fit pr-8 font-serif">Hours</h4>
                  <p className="text-forest/80 dark:text-slate-300">
                    Mon – Fri: 7am – 6pm<br />
                    Sat – Sun: 8am – 7pm
                  </p>
                </div>
              </div>
              <button className="flex items-center gap-2 bg-forest text-white px-8 py-3 rounded-full hover:bg-forest/90 transition-all">
                <span className="material-symbols-outlined">directions</span>
                Get Directions
              </button>
            </div>
            <div className="flex-1 w-full lg:w-auto h-[450px] relative organic-mask bg-sage/5 overflow-hidden">
              <div className="absolute inset-0 bg-[#e5e7eb]">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(#1A3320 1px, transparent 1px), linear-gradient(90deg, #1A3320 1px, transparent 1px)", backgroundSize: "50px 50px" }}></div>
                <div className="absolute w-full h-8 bg-white top-1/2 -translate-y-1/2 shadow-sm"></div>
                <div className="absolute h-full w-8 bg-white left-1/3 -translate-x-1/2 shadow-sm"></div>
                <div className="absolute h-full w-8 bg-white left-2/3 -translate-x-1/2 rotate-12 shadow-sm"></div>
                <div className="absolute inset-0 opacity-40 mix-blend-multiply bg-cover bg-center" style={{ backgroundImage: "url('/assets/image_22.jpg')" }}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute -inset-4 bg-primary/20 rounded-full animate-ping"></div>
                    <div className="size-12 bg-primary rounded-full flex items-center justify-center border-4 border-white shadow-xl z-10 relative">
                      <span className="material-symbols-outlined text-white text-2xl">location_on</span>
                    </div>
                    <div className="absolute top-14 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded shadow-lg whitespace-nowrap text-xs font-bold border border-primary/20 text-forest">
                      Brew & Bloom
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-forest text-white/70 py-12 px-6 md:px-20 lg:px-40 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand & About */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <h2 className="text-white text-xl font-black tracking-tight font-serif">Brew & Bloom</h2>
            </div>
            <p className="text-sm leading-relaxed">Cultivating moments of peace through artisanal coffee and home-grown greenery in Greenville since 2018.</p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h5 className="text-white font-bold mb-6">Quick Links</h5>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Care Guides</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Events</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-span-1">
            <h5 className="text-white font-bold mb-6">Support</h5>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">Wholesale</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-1">
            <h5 className="text-white font-bold mb-6">Newsletter</h5>
            <p className="text-xs mb-4 italic">Get tips on how to keep your plants thriving.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="bg-white/10 border-white/20 rounded-lg px-4 py-2 text-sm w-full focus:ring-primary focus:border-primary text-white"
              />
              <button className="bg-primary text-white p-2 rounded-lg hover:opacity-90">
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>
        </div>

        {/* Legal & Social */}
        <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Brew & Bloom Roasters & Nursery. Greenville, SC.</p>
          <div className="flex gap-8">
            <a className="hover:text-primary" href="#">Instagram</a>
            <a className="hover:text-primary" href="#">Pinterest</a>
            <a className="hover:text-primary" href="#">TikTok</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
