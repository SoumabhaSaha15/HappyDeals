import React from 'react';
import {
  RiShoppingCart2Line,
  RiStarFill,
  RiArrowRightLine,
  RiTruckLine,
  RiShieldCheckLine,
  RiRefreshLine,
  RiMenu3Line,
  RiCloseLine,
  RiSearchLine,
  RiHeartLine,
  RiUserLine
} from 'react-icons/ri';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/ripple-button';
import { IoFlashOutline } from 'react-icons/io5';
import { Card, CardContent } from '@/components/ui/card';
import { createFileRoute } from "@tanstack/react-router";
import { HiOutlineSparkles, HiOutlineFire } from 'react-icons/hi';

function EcommerceLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const products = [
    {
      id: 1,
      name: 'Minimalist Watch',
      price: 299,
      originalPrice: 399,
      rating: 4.8,
      reviews: 124,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
      badge: 'Trending',
      badgeIcon: <HiOutlineFire className="w-3 h-3" />
    },
    {
      id: 2,
      name: 'Wireless Earbuds',
      price: 159,
      originalPrice: 199,
      rating: 4.9,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80',
      badge: 'New',
      badgeIcon: <HiOutlineSparkles className="w-3 h-3" />
    },
    {
      id: 3,
      name: 'Leather Wallet',
      price: 79,
      originalPrice: null,
      rating: 4.7,
      reviews: 203,
      image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&q=80',
      badge: null,
      badgeIcon: null
    },
    {
      id: 4,
      name: 'Smart Backpack',
      price: 189,
      originalPrice: 249,
      rating: 4.6,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80',
      badge: 'Limited',
      badgeIcon: <IoFlashOutline className="w-3 h-3" />
    }
  ];

  const features = [
    {
      icon: <RiTruckLine className="w-6 h-6" />,
      title: 'Free Shipping',
      description: 'On orders over $100'
    },
    {
      icon: <RiShieldCheckLine className="w-6 h-6" />,
      title: 'Secure Payment',
      description: '100% protected transactions'
    },
    {
      icon: <RiRefreshLine className="w-6 h-6" />,
      title: '30-Day Returns',
      description: 'Hassle-free returns policy'
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black text-neutral-900 dark:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-black/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-linear-to-br from-neutral-900 to-neutral-700 dark:from-white dark:to-neutral-300 rounded-lg flex items-center justify-center">
                <RiShoppingCart2Line className="w-5 h-5 text-white dark:text-black" />
              </div>
              <span className="text-xl font-bold tracking-tight">LUXE</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm font-medium hover:text-neutral-600 dark:hover:text-neutral-400 transition-colors">Shop</a>
              <a href="#" className="text-sm font-medium hover:text-neutral-600 dark:hover:text-neutral-400 transition-colors">Collections</a>
              <a href="#" className="text-sm font-medium hover:text-neutral-600 dark:hover:text-neutral-400 transition-colors">About</a>
              <a href="#" className="text-sm font-medium hover:text-neutral-600 dark:hover:text-neutral-400 transition-colors">Contact</a>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="hidden sm:flex">
                <RiSearchLine className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hidden sm:flex">
                <RiHeartLine className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hidden sm:flex">
                <RiUserLine className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="relative">
                <RiShoppingCart2Line className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-neutral-900 dark:bg-white text-white dark:text-black text-xs rounded-full flex items-center justify-center font-semibold">
                  3
                </span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <RiCloseLine className="w-6 h-6" /> : <RiMenu3Line className="w-6 h-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
              <a href="#" className="block text-sm font-medium hover:text-neutral-600 dark:hover:text-neutral-400 transition-colors">Shop</a>
              <a href="#" className="block text-sm font-medium hover:text-neutral-600 dark:hover:text-neutral-400 transition-colors">Collections</a>
              <a href="#" className="block text-sm font-medium hover:text-neutral-600 dark:hover:text-neutral-400 transition-colors">About</a>
              <a href="#" className="block text-sm font-medium hover:text-neutral-600 dark:hover:text-neutral-400 transition-colors">Contact</a>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-neutral-100 via-white to-neutral-50 dark:from-neutral-950 dark:via-black dark:to-neutral-900" />
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }} />

        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-black text-sm font-medium animate-in fade-in slide-in-from-bottom-3 duration-700">
              <HiOutlineSparkles className="w-4 h-4" />
              <span>New Collection Available</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              Elevate Your
              <br />
              <span className="bg-linear-to-r from-neutral-600 via-neutral-900 to-neutral-600 dark:from-neutral-400 dark:via-white dark:to-neutral-400 bg-clip-text text-transparent">
                Everyday Style
              </span>
            </h1>

            <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200">
              Discover curated essentials that blend timeless design with modern functionality. Premium quality, exceptional craftsmanship.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
              <Button size="lg" className="bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-black font-semibold group">
                Shop Now
                <RiArrowRightLine className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="border-neutral-300 dark:border-neutral-700 font-semibold">
                View Collections
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-4 group cursor-pointer animate-in fade-in slide-in-from-bottom duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-full bg-neutral-900 dark:bg-white flex items-center justify-center text-white dark:text-black group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{feature.title}</h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Featured Products</h2>
            <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Handpicked selection of our most popular items
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {products.map((product, index) => (
              <Card
                key={product.id}
                className="group cursor-pointer border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 hover:shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom p-2"
                style={{ animationDelay: `${index * 100}ms`, animationDuration: '700ms' }}
              >
                <CardContent
                  className="p-0"
                >
                  <div className="relative aspect-square overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 rounded-2xl"
                    />
                    {product.badge && (
                      <Badge className="absolute top-3 left-3 bg-neutral-900 dark:bg-white text-white dark:text-black border-0 gap-1">
                        {product.badgeIcon}
                        {product.badge}
                      </Badge>
                    )}
                    <Button
                      size="icon"
                      variant="ghost"
                      className="absolute top-3 right-3 bg-white/90 dark:bg-black/90 backdrop-blur-sm hover:bg-white dark:hover:bg-black opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <RiHeartLine className="w-5 h-5" />
                    </Button>
                  </div>

                  <div className="p-4 space-y-3">
                    <div>
                      <h3 className="font-semibold text-base group-hover:text-neutral-600 dark:group-hover:text-neutral-400 transition-colors">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <RiStarFill
                            key={i}
                            className={`w-3.5 h-3.5 ${i < Math.floor(product.rating)
                              ? 'text-neutral-900 dark:text-white'
                              : 'text-neutral-300 dark:text-neutral-700'
                              }`}
                          />
                        ))}
                        <span className="text-xs text-neutral-600 dark:text-neutral-400 ml-1">
                          ({product.reviews})
                        </span>
                      </div>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-bold">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-neutral-400 dark:text-neutral-600 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>

                    <Button className="w-full bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-black font-semibold group/btn">
                      Add to Cart
                      <RiShoppingCart2Line className="w-4 h-4 ml-2 group-hover/btn:scale-110 transition-transform" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" className="border-neutral-300 dark:border-neutral-700 font-semibold group">
              View All Products
              <RiArrowRightLine className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      {/* <section className="py-20 md:py-32 bg-neutral-50 dark:bg-neutral-950 border-y border-neutral-200 dark:border-neutral-800">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Stay in the Loop</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400">
                Subscribe to our newsletter for exclusive deals, new arrivals, and style inspiration.
              </p>
            </div>

            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-700"
              />
              <Button className="h-12 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-black font-semibold px-8 whitespace-nowrap">
                Subscribe
              </Button>
            </form>

            <p className="text-xs text-neutral-500 dark:text-neutral-500">
              By subscribing, you agree to our Privacy Policy and consent to receive updates.
            </p>
          </div>
        </div>
      </section> */}

      {/* Footer */}
      <footer className="py-12 md:py-16 border-t border-neutral-200 dark:border-neutral-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-linear-to-br from-neutral-900 to-neutral-700 dark:from-white dark:to-neutral-300 rounded-lg flex items-center justify-center">
                  <RiShoppingCart2Line className="w-4 h-4 text-white dark:text-black" />
                </div>
                <span className="text-lg font-bold">LUXE</span>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Premium essentials for the modern lifestyle.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Shop</h3>
              <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                <li><a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Best Sellers</a></li>
                <li><a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Sale</a></li>
                <li><a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Gift Cards</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                <li><a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Shipping Info</a></li>
                <li><a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                <li><a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-neutral-200 dark:border-neutral-800 text-center text-sm text-neutral-600 dark:text-neutral-400">
            <p>© 2024 LUXE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
export const Route = createFileRoute('/')({
  component: EcommerceLanding,
})
