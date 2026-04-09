/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Eye, 
  Glasses, 
  Stethoscope, 
  Settings, 
  UserCheck, 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  ChevronRight, 
  CheckCircle2, 
  Menu, 
  X,
  ArrowRight,
  ShieldCheck,
  Award,
  Zap,
  Maximize2
} from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const BUSINESS_NAME = "CLASSIC EYE CARE & OPTICALS";
const PHONE = "79955 42856";
const WHATSAPP = "79955 42856";
const ADDRESS = "3-27, Suraram Colony, APHB Colony, Jeedimetla, Hyderabad, Telangana 500055";
const GOOGLE_MAPS_LINK = "https://maps.app.goo.gl/2FsF49R4FoUa8qNo6";

const GALLERY_IMAGES = [
  { id: "13xmzMonxq8_RDlAgkjzs_TCPRvSlrIqu", title: "Modern Clinic Interior" },
  { id: "1cwoslPp5n_4ZWUo2uuA__ZkabKajBL8H", title: "Advanced Diagnostic Tools" },
  { id: "1dKEHGwNwTC_bBGMml21l2dVcoiGM-B6P", title: "Premium Eyewear Collection" },
  { id: "1gmtJ6niFKm5dDWZXbM0Ye9rcP_wvpWVu", title: "Professional Consultation" },
  { id: "1uil8dqT3A1CxeV9xBqIP3fQZLuUDXxDk", title: "Expert Eye Care" },
];

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          scrolled ? "bg-white/80 py-3 shadow-sm backdrop-blur-md" : "bg-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200">
              <Eye size={24} strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              CLASSIC<span className="text-blue-600">EYE</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-8 md:flex">
            {["Services", "About", "Gallery", "Appointment", "Location", "FAQ"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
              >
                {item}
              </button>
            ))}
            <Button 
              onClick={() => window.open(`tel:${PHONE}`)}
              className="rounded-full bg-blue-600 px-6 hover:bg-blue-700"
            >
              Call Now
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="text-slate-900 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t bg-white md:hidden"
            >
              <div className="flex flex-col gap-4 p-6">
                {["Services", "About", "Gallery", "Appointment", "Location", "FAQ"].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-left text-lg font-medium text-slate-600"
                  >
                    {item}
                  </button>
                ))}
                <Button 
                  onClick={() => window.open(`tel:${PHONE}`)}
                  className="w-full rounded-xl bg-blue-600 py-6 text-lg"
                >
                  Call Now
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
        {/* Background Elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-[10%] -left-[10%] h-[500px] w-[500px] rounded-full bg-blue-100/50 blur-3xl" />
          <div className="absolute top-[20%] -right-[10%] h-[400px] w-[400px] rounded-full bg-indigo-100/50 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div 
              initial="initial"
              animate="animate"
              variants={staggerContainer}
              className="text-center lg:text-left"
            >
              <motion.div variants={fadeIn}>
                <Badge variant="outline" className="mb-4 border-blue-200 bg-blue-50 px-4 py-1.5 text-blue-700">
                  <Award size={14} className="mr-2" /> Professional Ophthalmology Clinic
                </Badge>
              </motion.div>
              
              <motion.h1 
                variants={fadeIn}
                className="mb-6 text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl"
              >
                Clear Vision for <br />
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  A Brighter Future
                </span>
              </motion.h1>
              
              <motion.p 
                variants={fadeIn}
                className="mb-10 text-lg leading-relaxed text-slate-600 md:text-xl"
              >
                Experience world-class eye care at Classic Eye Care & Opticals. 
                From comprehensive vision testing to premium eyewear, we are 
                dedicated to your ocular health in Hyderabad.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                <Button 
                  size="lg" 
                  onClick={() => scrollToSection('location')}
                  className="group h-14 rounded-full bg-blue-600 px-8 text-lg hover:bg-blue-700 cursor-pointer"
                >
                  Visit Us <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={20} />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => scrollToSection('contact')}
                  className="h-14 rounded-full border-slate-200 px-8 text-lg hover:bg-slate-50 cursor-pointer"
                >
                  Contact Us
                </Button>
              </motion.div>

              <motion.div variants={fadeIn} className="mt-12 flex items-center justify-center gap-8 lg:justify-start">
                <div className="flex flex-col items-center lg:items-start">
                  <span className="text-2xl font-bold text-slate-900">10am - 10pm</span>
                  <span className="text-sm text-slate-500 uppercase tracking-wider">Open Daily</span>
                </div>
                <Separator orientation="vertical" className="h-10" />
                <div className="flex flex-col items-center lg:items-start">
                  <span className="text-2xl font-bold text-slate-900">Suraram</span>
                  <span className="text-sm text-slate-500 uppercase tracking-wider">Hyderabad</span>
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 overflow-hidden rounded-[2.5rem] border-8 border-white shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop" 
                  alt="Modern Eye Clinic" 
                  className="h-[600px] w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent" />
              </div>
              
              {/* Floating Card */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-12 z-20 rounded-2xl bg-white p-6 shadow-xl"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500">Expert Care</p>
                    <p className="text-lg font-bold text-slate-900">Certified Specialists</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-sm font-bold tracking-[0.2em] text-blue-600 uppercase">Our Expertise</h2>
            <h3 className="text-4xl font-bold text-slate-900 md:text-5xl">Comprehensive Eye Care Services</h3>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Eye Examination",
                desc: "Comprehensive vision testing and clinical eye health assessments using advanced diagnostics.",
                icon: <Eye className="text-blue-600" size={32} />,
              },
              {
                title: "Premium Eyewear",
                desc: "A wide collection of designer frames and high-quality lenses tailored to your lifestyle.",
                icon: <Glasses className="text-blue-600" size={32} />,
              },
              {
                title: "Clinical Treatments",
                desc: "Specialized eye treatments and minor clinical procedures for various ocular conditions.",
                icon: <Stethoscope className="text-blue-600" size={32} />,
              },
              {
                title: "Frame Services",
                desc: "Professional frame adjustment, repair, and maintenance to ensure perfect fit and comfort.",
                icon: <Settings className="text-blue-600" size={32} />,
              },
              {
                title: "Personalized Consultation",
                desc: "One-on-one expert advice to help you choose the best vision solutions for your needs.",
                icon: <UserCheck className="text-blue-600" size={32} />,
              },
              {
                title: "Vision Testing",
                desc: "Accurate power testing and prescription services for all age groups.",
                icon: <Zap className="text-blue-600" size={32} />,
              }
            ].map((service, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="group relative rounded-3xl border border-slate-100 bg-slate-50/50 p-8 transition-all hover:border-blue-100 hover:bg-white hover:shadow-xl hover:shadow-blue-500/5"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm transition-colors group-hover:bg-blue-50">
                  {service.icon}
                </div>
                <h4 className="mb-3 text-xl font-bold text-slate-900">{service.title}</h4>
                <p className="text-slate-600 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="overflow-hidden bg-slate-900 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="relative">
              <div className="relative z-10 overflow-hidden rounded-[2rem] shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop" 
                  alt="Ophthalmology Equipment" 
                  className="h-[500px] w-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 -z-0 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />
            </div>

            <div>
              <h2 className="mb-4 text-sm font-bold tracking-[0.2em] text-blue-400 uppercase">About Us</h2>
              <h3 className="mb-8 text-4xl font-bold md:text-5xl">Your Local Vision Experts in Hyderabad</h3>
              <p className="mb-6 text-lg leading-relaxed text-slate-300">
                Classic Eye Care & Opticals is a premier ophthalmology clinic and optical store 
                located in the heart of Suraram Colony. We combine clinical excellence with 
                personalized service to provide the best possible care for your eyes.
              </p>
              <p className="mb-10 text-lg leading-relaxed text-slate-300">
                Our mission is to enhance the quality of life for our community through 
                comprehensive eye care and high-quality vision products. Whether you need 
                 a routine checkup or specialized treatment, our team is here to help.
              </p>

              <div className="grid gap-6 sm:grid-cols-2">
                {[
                  "Advanced Diagnostics",
                  "Quality Eyewear",
                  "Expert Consultation",
                  "Patient-First Approach"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/20 text-blue-400">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="font-medium text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-sm font-bold tracking-[0.2em] text-blue-600 uppercase">Gallery</h2>
            <h3 className="text-4xl font-bold text-slate-900 md:text-5xl">Our Clinic & Collection</h3>
            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Take a look at our modern facilities and premium eyewear collection designed to provide you with the best eye care experience.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_IMAGES.map((img, idx) => (
              <div 
                key={idx}
                className={
                  idx === 0 ? "lg:col-span-2 lg:row-span-2" : 
                  idx === 1 ? "lg:col-span-1 lg:row-span-2" :
                  "lg:col-span-1 lg:row-span-1"
                }
              >
                <Dialog>
                  <DialogTrigger asChild>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="group relative cursor-pointer overflow-hidden rounded-[2rem] shadow-lg transition-all hover:shadow-2xl h-full min-h-[300px]"
                    >
                      <img
                        src={`https://lh3.googleusercontent.com/d/${img.id}`}
                        alt={img.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      <div className="absolute bottom-0 left-0 p-8 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 translate-y-4">
                        <p className="text-sm font-bold uppercase tracking-wider text-blue-400">{img.title}</p>
                        <div className="mt-2 flex items-center gap-2 text-white">
                          <span className="text-lg font-bold">View Full Image</span>
                          <Maximize2 size={18} />
                        </div>
                      </div>
                    </motion.div>
                  </DialogTrigger>
                  <DialogContent className="max-w-5xl border-none bg-transparent p-0 shadow-none">
                    <div className="relative h-full w-full overflow-hidden rounded-3xl">
                      <img
                        src={`https://lh3.googleusercontent.com/d/${img.id}`}
                        alt={img.title}
                        className="h-full w-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-[3rem] bg-blue-600 p-12 text-white md:p-20">
            <div className="grid gap-12 lg:grid-cols-3">
              <div className="text-center lg:text-left">
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
                  <ShieldCheck size={32} />
                </div>
                <h4 className="mb-3 text-2xl font-bold">Trusted Quality</h4>
                <p className="text-blue-100 leading-relaxed">
                  We use only certified clinical equipment and genuine optical brands 
                  to ensure the highest standards of care.
                </p>
              </div>
              <div className="text-center lg:text-left">
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
                  <Clock size={32} />
                </div>
                <h4 className="mb-3 text-2xl font-bold">Convenient Hours</h4>
                <p className="text-blue-100 leading-relaxed">
                  Open every day from 10 AM to 10 PM, making it easy for you to 
                  visit after work or on weekends.
                </p>
              </div>
              <div className="text-center lg:text-left">
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
                  <MapPin size={32} />
                </div>
                <h4 className="mb-3 text-2xl font-bold">Local Presence</h4>
                <p className="text-blue-100 leading-relaxed">
                  Proudly serving Suraram, Jeedimetla, and surrounding areas in 
                  Hyderabad with dedicated eye care.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Hours Section */}
      <section id="location" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <h2 className="mb-4 text-sm font-bold tracking-[0.2em] text-blue-600 uppercase">Find Us</h2>
              <h3 className="mb-8 text-4xl font-bold text-slate-900 md:text-5xl">Visit Our Clinic</h3>
              
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="mb-1 text-lg font-bold text-slate-900">Address</h4>
                    <p className="text-slate-600">{ADDRESS}</p>
                    <button 
                      onClick={() => window.open(GOOGLE_MAPS_LINK)}
                      className="mt-2 text-sm font-bold text-blue-600 hover:underline"
                    >
                      Get Directions
                    </button>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="mb-1 text-lg font-bold text-slate-900">Opening Hours</h4>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                      <span className="text-slate-600">Monday - Sunday</span>
                      <span className="font-semibold text-slate-900">10:00 AM - 10:00 PM</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="mb-1 text-lg font-bold text-slate-900">Phone</h4>
                    <p className="text-slate-600">{PHONE}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-[400px] overflow-hidden rounded-[2rem] shadow-xl lg:h-auto">
              {/* Placeholder for Map - In a real app, this would be an iframe or dynamic map */}
              <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin size={48} className="mx-auto mb-4 text-blue-600" />
                  <p className="text-slate-600 mb-4">Interactive Map View</p>
                  <Button onClick={() => window.open(GOOGLE_MAPS_LINK)}>
                    Open in Google Maps
                  </Button>
                </div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2066&auto=format&fit=crop" 
                alt="Map Background" 
                className="h-full w-full object-cover opacity-20"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-white py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-sm font-bold tracking-[0.2em] text-blue-600 uppercase">Common Questions</h2>
            <h3 className="text-4xl font-bold text-slate-900">Frequently Asked Questions</h3>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-slate-100 px-4">
              <AccordionTrigger className="text-left text-lg font-bold hover:no-underline">
                Do I need an appointment for an eye checkup?
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed">
                While walk-ins are welcome, we recommend calling ahead or messaging us on WhatsApp 
                to ensure minimal wait time, especially during peak evening hours.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-slate-100 px-4">
              <AccordionTrigger className="text-left text-lg font-bold hover:no-underline">
                How long does a standard eye examination take?
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed">
                A comprehensive eye examination typically takes between 20 to 30 minutes, 
                depending on the tests required for your specific vision needs.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-slate-100 px-4">
              <AccordionTrigger className="text-left text-lg font-bold hover:no-underline">
                Do you offer repair services for frames?
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed">
                Yes, we provide professional frame adjustment and minor repair services. 
                Bring your spectacles to our clinic, and our technicians will assist you.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-slate-100 px-4">
              <AccordionTrigger className="text-left text-lg font-bold hover:no-underline">
                What are your opening hours?
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed">
                We are open every day of the week from 10:00 AM to 10:00 PM to serve you better.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Appointment Section */}
      <section id="appointment" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <h2 className="mb-4 text-sm font-bold tracking-[0.2em] text-blue-600 uppercase">Book Now</h2>
              <h3 className="mb-8 text-4xl font-bold text-slate-900 md:text-5xl">Schedule Your Eye Checkup</h3>
              <p className="mb-10 text-lg leading-relaxed text-slate-600">
                Take the first step towards clearer vision. Fill out the form to request an appointment, 
                and our team will get back to you to confirm the time.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Quick Response</p>
                    <p className="text-slate-600 text-sm">We usually confirm within 1-2 hours.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200">
                    <UserCheck size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Expert Consultation</p>
                    <p className="text-slate-600 text-sm">Meet our certified ophthalmologists.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[2.5rem] bg-white p-8 shadow-2xl shadow-slate-200 md:p-12">
              <form className="grid gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid gap-2">
                  <Label htmlFor="name" className="text-slate-900 font-semibold">Full Name</Label>
                  <Input id="name" placeholder="John Doe" className="h-12 rounded-xl border-slate-200" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone" className="text-slate-900 font-semibold">Phone Number</Label>
                  <Input id="phone" placeholder="79955 42856" className="h-12 rounded-xl border-slate-200" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="service" className="text-slate-900 font-semibold">Service Required</Label>
                  <Select>
                    <SelectTrigger className="h-12 rounded-xl border-slate-200">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="checkup">Eye Checkup</SelectItem>
                      <SelectItem value="testing">Vision Testing</SelectItem>
                      <SelectItem value="eyewear">Spectacles & Eyewear</SelectItem>
                      <SelectItem value="treatment">Eye Treatment</SelectItem>
                      <SelectItem value="consultation">Personalized Consultation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="date" className="text-slate-900 font-semibold">Preferred Date</Label>
                    <Input id="date" type="date" className="h-12 rounded-xl border-slate-200" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="time" className="text-slate-900 font-semibold">Preferred Time</Label>
                    <Input id="time" type="time" className="h-12 rounded-xl border-slate-200" />
                  </div>
                </div>
                <Button className="mt-4 h-14 rounded-xl bg-blue-600 text-lg font-bold hover:bg-blue-700">
                  Request Appointment
                </Button>
                <p className="text-center text-xs text-slate-400">
                  By submitting, you agree to our terms and conditions.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section id="contact" className="relative overflow-hidden bg-blue-600 py-24 text-white">
        <div className="absolute inset-0 -z-0">
          <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-blue-900/20 blur-3xl" />
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
          <h2 className="mb-6 text-4xl font-bold md:text-6xl">Ready for Better Vision?</h2>
          <p className="mx-auto mb-12 max-w-2xl text-xl text-blue-100">
            Visit us today at Suraram Colony or reach out via phone or WhatsApp for any inquiries. 
            We're here to help you see the world more clearly.
          </p>
          
          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
            <Button 
              size="lg" 
              onClick={() => window.open(`tel:${PHONE}`)}
              className="h-16 w-full rounded-full bg-white px-10 text-xl font-bold text-blue-600 hover:bg-blue-50 sm:w-auto"
            >
              <Phone className="mr-3" /> Call {PHONE}
            </Button>
            <Button 
              size="lg" 
              onClick={() => window.open(`https://wa.me/${WHATSAPP.replace(/\s/g, '')}`)}
              className="h-16 w-full rounded-full bg-green-500 px-10 text-xl font-bold text-white hover:bg-green-600 sm:w-auto"
            >
              <MessageCircle className="mr-3" /> WhatsApp Us
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-16 text-slate-400">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <div className="mb-6 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                  <Eye size={18} strokeWidth={2.5} />
                </div>
                <span className="text-xl font-bold tracking-tight text-white">
                  CLASSIC<span className="text-blue-600">EYE</span>
                </span>
              </div>
              <p className="mb-6 max-w-sm leading-relaxed">
                Professional ophthalmology clinic and premium optical store dedicated 
                to providing comprehensive eye care solutions in Hyderabad.
              </p>
              <div className="flex gap-4">
                {/* Social placeholders if needed */}
              </div>
            </div>

            <div>
              <h4 className="mb-6 font-bold text-white uppercase tracking-wider text-sm">Quick Links</h4>
              <ul className="space-y-4">
                {["Services", "About", "Gallery", "Appointment", "Location", "FAQ"].map((item) => (
                  <li key={item}>
                    <button 
                      onClick={() => scrollToSection(item.toLowerCase())}
                      className="transition-colors hover:text-white"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-6 font-bold text-white uppercase tracking-wider text-sm">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="mt-1 shrink-0 text-blue-500" />
                  <span>{ADDRESS}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="shrink-0 text-blue-500" />
                  <span>{PHONE}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock size={18} className="shrink-0 text-blue-500" />
                  <span>10 AM - 10 PM Daily</span>
                </li>
              </ul>
            </div>
          </div>

          <Separator className="my-12 bg-slate-800" />
          
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <p className="text-sm">
              © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
            </p>
            <div className="flex gap-8 text-sm">
              <button className="hover:text-white">Privacy Policy</button>
              <button className="hover:text-white">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.open(`https://wa.me/${WHATSAPP.replace(/\s/g, '')}`)}
        className="fixed bottom-8 right-8 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl shadow-green-500/30 transition-transform hover:bg-green-600"
      >
        <MessageCircle size={32} fill="currentColor" />
      </motion.button>
    </div>
  );
}
