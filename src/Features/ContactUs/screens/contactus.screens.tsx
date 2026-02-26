import { faClock, faEnvelope, faHeadset, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import ContactUsForm from '../components/ContactUsForm'
import { faFacebookF, faInstagram, faLinkedinIn, faTwitter } from '@fortawesome/free-brands-svg-icons'
import Link from 'next/link'

export default function ContactUsScreens() {
  return (
    <>
    <div className='min-h-screen bg-gray-50/50'>
    <div className="bg-linear-to-br from-primary-600 via-primary-500 to-primary-400 text-white">
    <div className="container mx-auto px-4 py-10 sm:py-14">
    <nav className="flex items-center gap-2 text-sm text-white/70 mb-6 flex-wrap">
    <a className="hover:text-white transition-colors" href="/">Home</a>
    <span className="text-white/40">/</span>
    <span className="text-white font-medium">Contact Us</span>
    </nav>
    <div className="flex items-center gap-5">
    <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30">
    <FontAwesomeIcon icon={faHeadset} className="text-3xl"/>
    </div>
    <div>
    <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Contact Us</h1>
    <p className="text-white/80 mt-1">We'd love to hear from you. Get in touch with our team.</p>
    </div>
    </div>
    </div>
    </div>

    <div className='container mx-auto px-4 py-12'>
    <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
    <div className="lg:col-span-1 space-y-6">
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
    <div className="flex items-start gap-4">
    <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
    <FontAwesomeIcon icon={faPhone} className=" text-primary-600 text-lg"/>
    </div>
    <div>
    <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
    <p className="text-gray-500 text-sm mb-2">Mon-Fri from 8am to 6pm</p>
    <Link href="tel:+18001234567" className="text-primary-600 font-medium hover:underline">+1 (800) 123-4567</Link>
    </div>
    </div>
    </div>
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
    <div className="flex items-start gap-4">
    <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
    <FontAwesomeIcon icon={faEnvelope} className=" text-primary-600 text-lg"/>
    </div>
    <div>
    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
    <p className="text-gray-500 text-sm mb-2">We'll respond within 24 hours</p>
    <Link href="mailto:support@freshcart.com" className="text-primary-600 font-medium hover:underline">support@freshcart.com</Link>
    </div>
    </div>
    </div>
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
    <div className="flex items-start gap-4">
    <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
    <FontAwesomeIcon icon={faLocationDot} className=" text-primary-600 text-lg"/>
    </div>
    <div>
    <h3 className="font-semibold text-gray-900 mb-1">Office</h3>
    <p className="text-gray-500 text-sm">123 Commerce Street<br/>New York, NY 10001<br/>United States</p>
    </div>
    </div>
    </div>
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
    <div className="flex items-start gap-4">
    <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
    <FontAwesomeIcon icon={faClock} className=" text-primary-600 text-lg"/>
    </div>
    <div>
    <h3 className="font-semibold text-gray-900 mb-1">Business Hours</h3>
    <p className="text-gray-500 text-sm">Monday - Friday: 8am - 6pm<br/>Saturday: 9am - 4pm<br/>Sunday: Closed</p>
    </div>
    </div>
    </div>
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
    <h3 className="font-semibold text-gray-900 mb-4">Follow Us</h3>
    <div className="flex items-center gap-3">
    <Link href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-primary-600 hover:text-white transition-colors">
    <FontAwesomeIcon icon={faFacebookF} />
    </Link>
    <Link href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-primary-600 hover:text-white transition-colors">
    <FontAwesomeIcon icon={faTwitter} />
    </Link>
    <Link href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-primary-600 hover:text-white transition-colors">
    <FontAwesomeIcon icon={faInstagram} />
    </Link>
    <Link href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-primary-600 hover:text-white transition-colors">
    <FontAwesomeIcon icon={faLinkedinIn} />
    </Link>
    </div>
    </div>
    </div>
    <div className="lg:col-span-2">
    <ContactUsForm/>
    </div>



    </div>
    </div>
    </div>
    </>
  )
}
