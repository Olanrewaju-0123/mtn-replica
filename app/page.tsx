"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Search, Menu, ChevronRight, Facebook, Twitter, Instagram, Youtube, Linkedin, ChevronLeft } from "lucide-react"
import { useState, useEffect } from "react"

export default function MTNLandingPage() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      badge: "Next AFROBEATS STAR",
      subtitle: "TAKE YOUR SOUND GLOBAL",
      title: "Next Afrobeats Star",
      description: "The world is listening. Are you ready to be heard?",
      image: "/group-of-young-african-musicians-celebrating-with-.png",
      buttonText: "GET STARTED",
    },
    {
      badge: "MTN MUSIC+",
      subtitle: "STREAM WITHOUT LIMITS",
      title: "Unlimited Music Streaming",
      description: "Access millions of songs with our premium music service.",
      image: "/group-of-young-african-musicians-celebrating-with-.png",
      buttonText: "EXPLORE NOW",
    },
    {
      badge: "5G NETWORK",
      subtitle: "EXPERIENCE THE FUTURE",
      title: "Lightning Fast 5G",
      description: "Connect to tomorrow's technology today with MTN 5G.",
      image: "/group-of-young-african-musicians-celebrating-with-.png",
      buttonText: "LEARN MORE",
    },
    {
      badge: "MTN BUSINESS",
      subtitle: "GROW YOUR ENTERPRISE",
      title: "Business Solutions",
      description: "Empower your business with our enterprise-grade services.",
      image: "/group-of-young-african-musicians-celebrating-with-.png",
      buttonText: "GET QUOTE",
    },
  ]

  // Auto-scroll functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Top Navigation Bar */}
      <nav className="bg-gray-800 text-white text-sm py-2 sticky top-0 z-50">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex space-x-6">
            <span className="hover:text-yellow-400 cursor-pointer">PERSONAL</span>
            <span className="hover:text-yellow-400 cursor-pointer">BUSINESS</span>
            <span className="hover:text-yellow-400 cursor-pointer">PLAY</span>
            <span className="hover:text-yellow-400 cursor-pointer">INVESTORS</span>
            <span className="hover:text-yellow-400 cursor-pointer">FOUNDATION</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-green-400">●</span>
            <span>Network Status</span>
          </div>
        </div>
      </nav>

      {/* Main Header */}
      <header className="bg-yellow-400 py-3 sticky top-8 z-40">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="bg-black text-yellow-400 px-3 py-1 rounded font-bold text-xl">MTN</div>
            <nav className="hidden md:flex space-x-6 text-black font-medium">
              <span className="hover:underline cursor-pointer">Data</span>
              <span className="hover:underline cursor-pointer">Devices</span>
              <span className="hover:underline cursor-pointer">Voice</span>
              <span className="hover:underline cursor-pointer">Bill Services</span>
              <span className="hover:underline cursor-pointer">Support</span>
              <span className="hover:underline cursor-pointer flex items-center">
                Shop <ChevronRight className="w-4 h-4 ml-1" />
              </span>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <Search className="w-5 h-5 text-black cursor-pointer" />
            <Menu className="w-5 h-5 text-black cursor-pointer md:hidden" />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-purple-900 via-purple-800 to-orange-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="relative">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((slide, index) => (
              <div key={index} className="w-full flex-shrink-0">
                <div className="container mx-auto px-4 py-16 md:py-24">
                  <div className="flex flex-col md:flex-row items-center">
                    <div className="md:w-1/2 mb-8 md:mb-0">
                      <div className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold inline-block mb-4">
                        {slide.badge}
                      </div>
                      <p className="text-sm mb-4 opacity-90">{slide.subtitle}</p>
                      <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                        {slide.title.split(" ").map((word, i) => (
                          <span key={i}>
                            {word}
                            {i < slide.title.split(" ").length - 1 && <br />}
                          </span>
                        ))}
                      </h1>
                      <p className="text-lg mb-8 opacity-90">{slide.description}</p>
                    </div>
                    <div className="md:w-1/2">
                      <img
                        src={slide.image || "/placeholder.svg"}
                        alt={slide.title}
                        className="w-full h-auto rounded-lg"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSlide ? "bg-yellow-400" : "bg-white/50 hover:bg-white/70"
              }`}
            />
          ))}
        </div>

        <div className="absolute bottom-8 right-8">
          <Button variant="outline" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
            {slides[currentSlide].buttonText}
          </Button>
        </div>
      </section>

      {/* Services Icons */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mb-3">
                <img src="/mobile-phone-icon.png" alt="Link Your SIM" className="w-8 h-8" />
              </div>
              <span className="text-sm font-medium">Link Your SIM</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mb-3">
                <img src="/broadband-router-icon.png" alt="Broadband" className="w-8 h-8" />
              </div>
              <span className="text-sm font-medium">Broadband</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mb-3">
                <img src="/shopping-cart-icon.png" alt="Buy Data" className="w-8 h-8" />
              </div>
              <span className="text-sm font-medium">Buy Data</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mb-3">
                <img src="/devices-icon.png" alt="Devices" className="w-8 h-8" />
              </div>
              <span className="text-sm font-medium">Devices</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mb-3">
                <img src="/mymtn-app-icon.png" alt="myMTN Ng App" className="w-8 h-8" />
              </div>
              <span className="text-sm font-medium">myMTN Ng App</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mb-3">
                <img src="/shop-icon.png" alt="Shop" className="w-8 h-8" />
              </div>
              <span className="text-sm font-medium">Shop</span>
            </div>
          </div>
        </div>
      </section>

      {/* Devices Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Devices</h2>
            <Button variant="outline" className="border-gray-300 bg-transparent">
              ALL DEVICES
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 5G Broadband Router */}
            <Card className="bg-gradient-to-br from-gray-900 to-purple-900 text-white p-6 relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2">5G Broadband Router</h3>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="bg-yellow-400 text-black px-2 py-1 rounded text-xs font-bold">MTN</div>
                  <div className="bg-white text-black px-2 py-1 rounded text-xs font-bold">MTN</div>
                  <div className="bg-yellow-400 text-black px-2 py-1 rounded text-xs font-bold">5G</div>
                </div>
                <div className="text-3xl font-bold">₦80,000</div>
                <div className="text-sm opacity-75">From</div>
              </div>
              <div className="absolute right-4 top-4">
                <img src="/5g-router-device.png" alt="5G Router" className="w-24 h-24" />
              </div>
            </Card>

            {/* 4G Broadband Router */}
            <Card className="bg-yellow-400 text-black p-6 relative overflow-hidden">
              <div className="relative z-10">
                <div className="bg-orange-500 text-white px-2 py-1 rounded text-xs font-bold inline-block mb-2">
                  DEALS
                </div>
                <h3 className="text-xl font-bold mb-2">4G Broadband Router (Standard)</h3>
                <div className="text-2xl font-bold">₦20,000</div>
                <div className="text-sm">From</div>
              </div>
              <div className="absolute right-4 top-4">
                <img src="/4g-router-device-white.png" alt="4G Router" className="w-20 h-20" />
              </div>
            </Card>

            {/* Fibrex */}
            <Card className="bg-gray-900 text-white p-6 relative overflow-hidden">
              <div className="relative z-10">
                <div className="text-xs text-gray-400 mb-1">DEVICES</div>
                <h3 className="text-xl font-bold mb-4">Fibrex</h3>
                <div className="text-sm opacity-75">From</div>
              </div>
              <div className="absolute right-4 top-4">
                <img src="/fiber-optic-router-device.png" alt="Fibrex Device" className="w-20 h-20" />
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Get doing with MTN Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Get doing with MTN</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <img src="/connection-icon.png" alt="Connect" className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Connect with Loved Ones</h3>
              <p className="text-gray-600">
                Discover affordable voice and data plans tailored for seamless communication with loved ones.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <img src="/globe-icon.png" alt="Explore" className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Explore the Digital World</h3>
              <p className="text-gray-600">
                Unlock endless possibilities with our high-speed data plans and robust network coverage.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <img src="/productivity-icon.png" alt="Productivity" className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Stay Productive on the Go</h3>
              <p className="text-gray-600">
                Leverage innovative solutions designed to boost productivity for professionals and businesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Hero Image */}
      <section className="relative">
        <div className="w-full h-96 md:h-[600px] overflow-hidden">
          <img
            src="/happy-young-african-woman-in-yellow-sweater-with-g.png"
            alt="Happy MTN customer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Floating Chat Widget */}
        <div className="absolute bottom-4 right-4">
          <div className="bg-yellow-400 text-black px-4 py-2 rounded-full font-bold text-sm shadow-lg">
            Hi there!
            <br />
            How can I help?
          </div>
          <div className="bg-yellow-400 w-12 h-12 rounded-full flex items-center justify-center mt-2 ml-auto shadow-lg">
            <span className="text-black font-bold">💬</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Personal Column */}
            <div>
              <h3 className="text-yellow-400 font-bold text-lg mb-4">Personal</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    Data Plans
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    Voice Plans
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    SMS Plans
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    International Roaming
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    Value Added Services
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    Devices
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    myMTN App
                  </a>
                </li>
              </ul>
            </div>

            {/* Business Column */}
            <div>
              <h3 className="text-yellow-400 font-bold text-lg mb-4">Business</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    SME Solutions
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    Enterprise Solutions
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    Cloud Services
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    IoT Solutions
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    Bulk SMS
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    API Services
                  </a>
                </li>
              </ul>
            </div>

            {/* Support Column */}
            <div>
              <h3 className="text-yellow-400 font-bold text-lg mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    Store Locator
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    Network Coverage
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    Report Issues
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    Feedback
                  </a>
                </li>
              </ul>
            </div>

            {/* About MTN Column */}
            <div>
              <h3 className="text-yellow-400 font-bold text-lg mb-4">About MTN</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    Investor Relations
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    Sustainability
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    Press Releases
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-yellow-400">
                    MTN Foundation
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter Subscription */}
          <div className="border-t border-gray-700 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-4 md:mb-0">
                <h4 className="text-lg font-bold mb-2">Stay Connected</h4>
                <p className="text-gray-400 text-sm">Get the latest updates and offers from MTN</p>
              </div>
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-4 py-2 bg-gray-800 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400"
                />
                <Button className="bg-yellow-400 text-black hover:bg-yellow-500">Subscribe</Button>
              </div>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="border-t border-gray-700 mt-8 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-4 mb-4 md:mb-0">
                <div className="bg-black text-yellow-400 px-3 py-1 rounded font-bold text-xl">MTN</div>
                <span className="text-gray-400">Follow us on social media</span>
              </div>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-yellow-400">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-yellow-400">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-yellow-400">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-yellow-400">
                  <Youtube className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-yellow-400">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="bg-black py-4">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
              <div className="flex space-x-6 mb-2 md:mb-0">
                <a href="#" className="hover:text-yellow-400">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-yellow-400">
                  Terms of Service
                </a>
                <a href="#" className="hover:text-yellow-400">
                  Cookie Policy
                </a>
                <a href="#" className="hover:text-yellow-400">
                  Accessibility
                </a>
              </div>
              <div>
                <span>© 2024 MTN Nigeria. All rights reserved.</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
