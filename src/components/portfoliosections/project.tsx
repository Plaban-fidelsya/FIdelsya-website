import React from 'react';
import { motion } from 'framer-motion';
import {
  FaMobileAlt, FaLaptop, FaHospital, FaFileMedical, FaServer,
  FaBarcode, FaPrint, FaShareAlt, FaHome, FaStethoscope, FaUsers
} from 'react-icons/fa';
import SectionTitle from '../../title/SectionTitle';
import { Container } from '../ui/Container';

// --- PHONE MOCKUP ELEMENT ---
const PhoneMockup: React.FC<{ children: React.ReactNode; bgClass?: string }> = ({ children, bgClass = "bg-white" }) => (
  <div className="relative mx-auto border-[6px] border-slate-900 rounded-[2.5rem] h-[340px] w-[170px] shadow-2xl overflow-hidden bg-slate-950 select-none">
    <div className="absolute top-0 inset-x-0 h-4 bg-slate-900 z-30 flex items-center justify-center">
      <div className="w-12 h-2 rounded-full bg-slate-800" />
    </div>
    <div className={`h-full w-full pt-4 pb-2 px-2 flex flex-col ${bgClass}`}>
      <div className="flex justify-between items-center px-1 text-[8px] font-bold text-slate-400 mb-1">
        <span>09:41</span>
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
          <span className="w-2.5 h-1.5 bg-slate-400 rounded-sm" />
        </div>
      </div>
      <div className="flex-1 flex flex-col overflow-hidden text-slate-800">
        {children}
      </div>
    </div>
  </div>
);

// --- TABLET MOCKUP ELEMENT ---
const TabletMockup: React.FC<{ children: React.ReactNode; bgClass?: string }> = ({ children, bgClass = "bg-slate-900" }) => (
  <div className="relative mx-auto border-[8px] border-slate-900 rounded-2xl h-[240px] w-[340px] shadow-2xl overflow-hidden bg-slate-950 select-none">
    <div className="absolute top-1/2 left-0.5 w-1.5 h-4 bg-slate-900 rounded-r-md transform -translate-y-1/2 z-30" />
    <div className={`h-full w-full p-3 flex flex-col ${bgClass}`}>
      {children}
    </div>
  </div>
);

// --- LAPTOP MOCKUP ELEMENT ---
const LaptopMockup: React.FC<{ children: React.ReactNode; bgClass?: string }> = ({ children, bgClass = "bg-white" }) => (
  <div className="relative mx-auto select-none" style={{ width: 320 }}>
    {/* Screen */}
    <div className="relative border-[6px] border-slate-800 rounded-t-xl overflow-hidden shadow-2xl" style={{ height: 190 }}>
      <div className={`h-full w-full flex flex-col ${bgClass}`}>
        {/* Browser bar */}
        <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-100 border-b border-slate-200">
          <span className="w-2 h-2 rounded-full bg-red-400" />
          <span className="w-2 h-2 rounded-full bg-yellow-400" />
          <span className="w-2 h-2 rounded-full bg-green-400" />
          <div className="flex-1 mx-2 bg-white rounded text-[7px] text-slate-400 px-2 py-0.5 border border-slate-200">
            app.fidelsya.com
          </div>
        </div>
        <div className="flex-1 overflow-hidden">
          {children}
        </div>
      </div>
    </div>
    {/* Base */}
    <div className="h-3 bg-slate-700 rounded-b-sm mx-2" />
    <div className="h-1.5 bg-slate-600 rounded-b-lg mx-0" />
  </div>
);

export default function ProjectPage() {
  const projects = [
    {
      title: "MEDCLOUD REPORTING",
      eyebrow: "The Next Evolution in Intelligent Medical Reporting",
      icon: FaFileMedical,
      iconBg: "from-blue-500 to-sky-400",
      description: "In today's fast-paced healthcare environment where diagnostic efficiency and patient communication are paramount, the MedCloud Reporting Tool represents a quantum leap in medical data management. This sophisticated enhancement to our MedCloud Print Server transforms routine imaging outputs into structured, intelligent, and actionable patient reports with unprecedented precision and speed.",
      platforms: "Windows Application",
      backend: "C# .NET Core Web API (RESTful) + DICOM Protocol Suite + GOOGLE Outh 2.0",
      database: "MySQL",
      responsibilities: "Fidelsya Technology was responsible for creating and delivering the web & tablet responsive frontends, configuring medical text-to-speech dictation integrations, auto-generating structured PDF templates, and securing DICOM metadata ingestion endpoints.",
      themeColor: "text-blue-600",
      pillClass: "bg-blue-50 border-blue-100 text-blue-700",
      bgBlob: "from-blue-600/25 to-sky-400/25",
      accentColor: "#2563EB",
      mockup: (
        <div className="relative flex justify-center items-center h-full w-full gap-2">
          <div className="transform -rotate-6 translate-x-4 scale-95 transition-transform duration-500 hover:rotate-0 hover:scale-100 z-10">
            <PhoneMockup bgClass="bg-slate-50">
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-200">
                <span className="text-[9px] font-extrabold text-blue-600">MedCloud</span>
                <span className="text-[7px] bg-emerald-50 text-emerald-600 px-1 rounded-full font-bold">PACS Sync</span>
              </div>
              <div className="mt-2 text-left">
                <span className="text-[8px] font-bold text-slate-400">PATIENT SCANS</span>
                <div className="space-y-1 mt-1">
                  {[
                    { id: "MRI-402", patient: "Emma Watson", type: "Brain Scan", status: "Pending" },
                    { id: "CT-889", patient: "Robert Downey", type: "Chest CT", status: "Draft" }
                  ].map((scan) => (
                    <div key={scan.id} className="p-1 bg-white border border-slate-100 rounded shadow-sm text-[7px]">
                      <div className="flex justify-between font-bold">
                        <span className="text-slate-800">{scan.patient}</span>
                        <span className="text-blue-500">{scan.id}</span>
                      </div>
                      <div className="flex justify-between text-[6px] text-slate-400 mt-0.5">
                        <span>{scan.type}</span>
                        <span className="text-amber-500 font-semibold">{scan.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </PhoneMockup>
          </div>
          <div className="transform rotate-6 -translate-x-4 scale-95 transition-transform duration-500 hover:rotate-0 hover:scale-100 z-20">
            <PhoneMockup bgClass="bg-white">
              <div className="flex items-center justify-between pb-1 border-b border-slate-200">
                <span className="text-[9px] font-extrabold text-slate-800">Report Details</span>
                <span className="text-[7px] text-slate-400 font-medium">Draft</span>
              </div>
              <div className="mt-2 text-left flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[7px] text-slate-400 font-bold block">CLINICAL OBSERVATION</span>
                  <p className="text-[6px] text-slate-600 leading-normal mt-1 bg-slate-50 p-1.5 rounded border border-slate-100 font-medium">
                    Diagnostic imaging reveals clear pulmonary consolidation. Normal cardiac contours. No focal pleural effusions. Immediate follow-up advised.
                  </p>
                </div>
                <div className="pb-1">
                  <div className="border-t border-slate-100 pt-1.5 flex justify-between items-center">
                    <span className="text-[6px] text-slate-400">Radiologist Signature</span>
                    <span className="text-[6px] font-semibold text-slate-800 underline">Dr. S. Miller</span>
                  </div>
                  <button className="w-full mt-2 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-[7px] font-bold shadow transition-colors">
                    Sign & Deploy Report
                  </button>
                </div>
              </div>
            </PhoneMockup>
          </div>
        </div>
      )
    },
    {
      title: "MEDPRINT SERVER",
      eyebrow: "The Definitive Enterprise DICOM Printing Solution",
      icon: FaPrint,
      iconBg: "from-indigo-600 to-purple-500",
      description: "In the high-stakes world of medical imaging, where precision, efficiency, and reliability are non-negotiable, the MedPrint Server emerges as the pinnacle of automated DICOM printing excellence. Designed for modern healthcare environments, this Windows-based orchestration engine transcends conventional print management by delivering seamless, intelligent, and auditable control over film outputs and printer endpoints.",
      platforms: "Windows Application",
      backend: "C# .NET Core & Native DICOM Protocol Suite",
      database: "SQLDB",
      responsibilities: "Designed background print orchestration queue controllers, configured custom film calibration parameters (lookup tables), and created the React-based server monitoring console dashboard.",
      themeColor: "text-indigo-600",
      pillClass: "bg-indigo-50 border-indigo-100 text-indigo-700",
      bgBlob: "from-indigo-900/20 to-purple-600/20",
      accentColor: "#4F46E5",
      mockup: (
        <div className="relative flex justify-center items-center h-full w-full">
          <div className="transform -rotate-2 hover:rotate-0 transition-transform duration-500 z-10 scale-95">
            <TabletMockup bgClass="bg-slate-900 text-white">
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-bold tracking-wide text-slate-200">MEDPRINT MONITOR</span>
                </div>
                <span className="text-[8px] text-slate-500 font-bold">192.168.1.144</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-left flex-1">
                <div className="col-span-1 bg-slate-800/60 p-1.5 rounded border border-slate-800 flex flex-col justify-between">
                  <div>
                    <span className="text-[7px] text-slate-500 uppercase font-semibold">Active Jobs</span>
                    <p className="text-[16px] font-black text-indigo-400 leading-none mt-1">4</p>
                  </div>
                  <span className="text-[6px] text-emerald-400">● 8 Printers Online</span>
                </div>
                <div className="col-span-2 bg-slate-800/60 p-1.5 rounded border border-slate-800 flex flex-col justify-between">
                  <span className="text-[7px] text-slate-500 uppercase font-semibold">Queue Bandwidth (Hour)</span>
                  <div className="flex items-end gap-1.5 h-16 pt-1">
                    {[35, 60, 45, 90, 75, 40, 85].map((val, idx) => (
                      <div key={idx} className="flex-1 bg-indigo-500/80 rounded-t-sm transition-all hover:bg-indigo-400" style={{ height: `${val}%` }} />
                    ))}
                  </div>
                </div>
                <div className="col-span-3 bg-slate-950 p-1 rounded border border-slate-800/80 text-[6px] text-slate-400 flex items-center justify-between font-mono">
                  <span>[09:41:20] PACS_CR_01 &gt; SONY_UP_DF550_A</span>
                  <span className="text-emerald-500">PRINTED OK</span>
                </div>
              </div>
            </TabletMockup>
          </div>
        </div>
      )
    },
    {
      title: "PARCHI INVENTORY",
      eyebrow: "Mobile-First Inventory & Invoicing App for Small Businesses",
      icon: FaBarcode,
      iconBg: "from-rose-500 to-orange-500",
      description: "Parchi is a smart, mobile-first inventory and invoice management solution designed for small and medium businesses. It digitizes paper bills (parchis), automates stock tracking, and simplifies vendor payments. The app allows users to create invoices, track deliveries, monitor stock levels in real time, and replace traditional paper ledger systems with secure cloud storage.",
      platforms: "Android, iOS (React Native Native Shells)",
      backend: "Node.js & Express API Gateway Server",
      database: "MongoDB & Redis Cache clusters",
      responsibilities: "Implemented high-speed barcode camera scanner module, designed offline-first client-side database caching mechanism, and integrated automated bill generation PDF templates.",
      themeColor: "text-rose-600",
      pillClass: "bg-rose-50 border-rose-100 text-rose-700",
      bgBlob: "from-rose-500/25 to-orange-400/25",
      accentColor: "#F43F5E",
      mockup: (
        <div className="relative flex justify-center items-center h-full w-full gap-2">
          <div className="transform -rotate-6 translate-x-4 scale-95 transition-transform duration-500 hover:rotate-0 hover:scale-100 z-10">
            <PhoneMockup bgClass="bg-rose-50/20">
              <div className="flex items-center justify-between pb-1.5 border-b border-rose-100">
                <span className="text-[9px] font-extrabold text-rose-600">Parchi Shop</span>
                <span className="text-[7px] text-slate-500 font-semibold">Stock Alerts</span>
              </div>
              <div className="mt-2 text-left">
                <span className="text-[8px] font-bold text-slate-400">CURRENT INVENTORY</span>
                <div className="space-y-1 mt-1">
                  {[
                    { name: "iPhone 15 Pro", stock: 12, price: "$999" },
                    { name: "Wireless Mic", stock: 45, price: "$120" },
                    { name: "Type-C Cord", stock: 180, price: "$9" }
                  ].map((item, idx) => (
                    <div key={idx} className="p-1 bg-white border border-rose-50 rounded shadow-sm text-[7px] flex justify-between items-center">
                      <div>
                        <div className="font-bold text-slate-800">{item.name}</div>
                        <div className="text-[5.5px] text-slate-400 mt-0.5">Stock: {item.stock}</div>
                      </div>
                      <span className="font-black text-rose-600 text-[8px]">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </PhoneMockup>
          </div>
          <div className="transform rotate-6 -translate-x-4 scale-95 transition-transform duration-500 hover:rotate-0 hover:scale-100 z-20">
            <PhoneMockup bgClass="bg-white">
              <div className="flex items-center justify-between pb-1 border-b border-slate-200">
                <span className="text-[9px] font-extrabold text-slate-800">New Bill</span>
                <span className="text-[7px] text-emerald-500 font-bold">Total: $1,008</span>
              </div>
              <div className="mt-2 text-left flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[7px] text-slate-400 font-bold block">ITEMS ADDED</span>
                  <div className="space-y-1 mt-1 bg-slate-50 p-1.5 rounded border border-slate-100">
                    <div className="flex justify-between text-[6px] text-slate-600 font-semibold">
                      <span>iPhone 15 Pro x1</span><span>$999.00</span>
                    </div>
                    <div className="flex justify-between text-[6px] text-slate-600 font-semibold">
                      <span>Type-C Cord x1</span><span>$9.00</span>
                    </div>
                  </div>
                </div>
                <div className="pb-1">
                  <div className="bg-emerald-50/50 p-1 rounded border border-emerald-100 flex items-center justify-between">
                    <span className="text-[6px] text-emerald-700 font-bold">Recipient</span>
                    <span className="text-[6px] font-semibold text-slate-600">Alex Smith</span>
                  </div>
                  <button className="w-full mt-2 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[7px] font-bold shadow flex items-center justify-center gap-1 transition-colors">
                    <FaShareAlt size={6} />
                    Send Bill via WhatsApp
                  </button>
                </div>
              </div>
            </PhoneMockup>
          </div>
        </div>
      )
    },

    // ─── NEW PROJECT 4: HomeleaseHub ───────────────────────────────────────────
    {
      title: "HOMELEASEHUB",
      eyebrow: "Modern Real Estate Web Platform for Property Listings & Leasing",
      icon: FaHome,
      iconBg: "from-emerald-500 to-teal-400",
      description: "HomeleaseHub is a full-featured real estate web application that streamlines property discovery, listing management, and lease processing for both agents and prospective tenants. The platform enables property owners to publish detailed listings with images, pricing, and availability, while buyers and renters can search, filter, and enquire in real time. An integrated admin panel gives real estate managers complete control over inventory, leads, and user activity.",
      platforms: "Web Application (Responsive, Desktop & Mobile)",
      backend: "ASP.NET Core Web API (RESTful)",
      database: "MySQL & Redux (Client State Management)",
      responsibilities: "Built the full React frontend with Redux state management, designed the property listing and detail pages, implemented advanced search & filter logic, developed the admin dashboard for property CRUD operations, and integrated the ASP.NET backend APIs for authentication, listings, and enquiry workflows.",
      themeColor: "text-emerald-600",
      pillClass: "bg-emerald-50 border-emerald-100 text-emerald-700",
      bgBlob: "from-emerald-500/20 to-teal-400/20",
      accentColor: "#059669",
      mockup: (
        <div className="relative flex justify-center items-center h-full w-full">
          <div className="transform -rotate-1 hover:rotate-0 transition-transform duration-500 z-10">
            <LaptopMockup bgClass="bg-white">
              {/* App header */}
              <div className="flex items-center justify-between px-3 py-1.5 bg-emerald-600">
                <span className="text-[9px] font-extrabold text-white tracking-wide">HomeleaseHub</span>
                <div className="flex gap-2">
                  <span className="text-[7px] text-emerald-100 font-semibold">Buy</span>
                  <span className="text-[7px] text-emerald-100 font-semibold">Rent</span>
                  <span className="text-[7px] bg-white text-emerald-700 px-1.5 py-0.5 rounded font-bold">List Property</span>
                </div>
              </div>
              {/* Search bar */}
              <div className="px-3 py-1.5 bg-emerald-50 border-b border-emerald-100 flex items-center gap-1.5">
                <div className="flex-1 bg-white border border-emerald-200 rounded text-[7px] px-2 py-1 text-slate-400">
                  🔍 Search city, locality, property type...
                </div>
                <span className="text-[7px] bg-emerald-600 text-white px-2 py-1 rounded font-bold">Search</span>
              </div>
              {/* Listings grid */}
              <div className="p-2 grid grid-cols-2 gap-1.5 overflow-hidden">
                {[
                  { name: "Sunrise Apartments", loc: "Bhubaneswar", price: "₹18,000/mo", beds: "3 BHK", tag: "For Rent", tagColor: "bg-blue-100 text-blue-700" },
                  { name: "Green Villa Estate", loc: "Cuttack", price: "₹62 Lac", beds: "4 BHK", tag: "For Sale", tagColor: "bg-emerald-100 text-emerald-700" },
                  { name: "Urban Studio Loft", loc: "Puri Road", price: "₹9,500/mo", beds: "1 BHK", tag: "For Rent", tagColor: "bg-blue-100 text-blue-700" },
                  { name: "Prestige Heights", loc: "Nayapalli", price: "₹85 Lac", beds: "3 BHK", tag: "For Sale", tagColor: "bg-emerald-100 text-emerald-700" },
                ].map((p, i) => (
                  <div key={i} className="bg-slate-50 border border-slate-100 rounded p-1.5 text-left">
                    <div className="w-full h-8 bg-gradient-to-br from-emerald-100 to-teal-100 rounded mb-1 flex items-center justify-center">
                      <FaHome className="text-emerald-400 text-sm" />
                    </div>
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-[6px] font-extrabold text-slate-800 truncate">{p.name}</span>
                      <span className={`text-[5px] px-1 py-0.5 rounded font-bold ${p.tagColor}`}>{p.tag}</span>
                    </div>
                    <div className="text-[5.5px] text-slate-400">{p.loc} · {p.beds}</div>
                    <div className="text-[7px] font-black text-emerald-600 mt-0.5">{p.price}</div>
                  </div>
                ))}
              </div>
            </LaptopMockup>
          </div>
        </div>
      )
    },

    // ─── NEW PROJECT 5: Dignosos Website ──────────────────────────────────────
    {
      title: "DIGNOSOS",
      eyebrow: "Dynamic Doctor Consultation & Appointment Booking Platform",
      icon: FaStethoscope,
      iconBg: "from-cyan-500 to-blue-500",
      description: "Dignosos is a comprehensive healthcare web platform that bridges patients and doctors through a seamless online consultation and appointment booking experience. Patients can browse verified specialist profiles, view availability slots, and book confirmed appointments instantly. A powerful admin panel gives clinic administrators full control over doctor schedules, patient records, appointment statuses, and platform analytics — making end-to-end healthcare workflow management effortless.",
      platforms: "Web Application (Responsive), Admin Panel",
      backend: "ASP.NET Core Web API (RESTful)",
      database: "MySQL (Relational Schema for Appointments & Records)",
      responsibilities: "Designed and built the patient-facing React frontend including doctor search, profile, and booking flows; developed the admin panel with role-based access for appointment management, doctor onboarding, and analytics; integrated ASP.NET REST APIs for authentication, scheduling, and real-time slot management.",
      themeColor: "text-cyan-600",
      pillClass: "bg-cyan-50 border-cyan-100 text-cyan-700",
      bgBlob: "from-cyan-500/20 to-blue-500/20",
      accentColor: "#0891B2",
      mockup: (
        <div className="relative flex justify-center items-center h-full w-full gap-2">
          {/* Phone: Patient booking view */}
          <div className="transform -rotate-6 translate-x-4 scale-95 transition-transform duration-500 hover:rotate-0 hover:scale-100 z-10">
            <PhoneMockup bgClass="bg-slate-50">
              <div className="flex items-center justify-between pb-1.5 border-b border-cyan-100">
                <span className="text-[9px] font-extrabold text-cyan-600">Dignosos</span>
                <span className="text-[7px] bg-cyan-50 text-cyan-600 px-1 rounded-full font-bold">Book Now</span>
              </div>
              <div className="mt-1.5 text-left">
                <span className="text-[7px] font-bold text-slate-400 uppercase">Available Doctors</span>
                <div className="space-y-1 mt-1">
                  {[
                    { name: "Dr. A. Patel", spec: "Cardiologist", slots: "3 slots free", avail: true },
                    { name: "Dr. S. Roy", spec: "Dermatologist", slots: "Next: 4 PM", avail: true },
                    { name: "Dr. P. Nair", spec: "Neurologist", slots: "Fully booked", avail: false },
                  ].map((d, i) => (
                    <div key={i} className="p-1 bg-white border border-slate-100 rounded shadow-sm text-[7px] flex items-center gap-1.5">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-200 to-blue-200 flex items-center justify-center flex-shrink-0">
                        <FaStethoscope className="text-cyan-600" style={{ fontSize: 7 }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-slate-800 truncate">{d.name}</div>
                        <div className="text-[5.5px] text-slate-400">{d.spec}</div>
                      </div>
                      <span className={`text-[5.5px] font-bold px-1 py-0.5 rounded ${d.avail ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-400"}`}>
                        {d.slots}
                      </span>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-2 py-1 bg-cyan-600 text-white rounded text-[7px] font-bold shadow">
                  Confirm Appointment
                </button>
              </div>
            </PhoneMockup>
          </div>
          {/* Phone: Admin panel view */}
          <div className="transform rotate-6 -translate-x-4 scale-95 transition-transform duration-500 hover:rotate-0 hover:scale-100 z-20">
            <PhoneMockup bgClass="bg-slate-900">
              <div className="flex items-center justify-between pb-1 border-b border-slate-700">
                <span className="text-[9px] font-extrabold text-cyan-400">Admin Panel</span>
                <span className="text-[7px] text-emerald-400 font-bold">● Live</span>
              </div>
              <div className="mt-2 text-left space-y-1.5">
                <div className="grid grid-cols-2 gap-1">
                  {[
                    { label: "Today's Appts", val: "38", color: "text-cyan-400" },
                    { label: "Doctors Online", val: "12", color: "text-emerald-400" },
                    { label: "Pending Review", val: "5", color: "text-amber-400" },
                    { label: "Total Patients", val: "1.2k", color: "text-purple-400" },
                  ].map((s, i) => (
                    <div key={i} className="bg-slate-800 rounded p-1.5 border border-slate-700">
                      <div className={`text-[12px] font-black ${s.color}`}>{s.val}</div>
                      <div className="text-[6px] text-slate-500 font-semibold mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-slate-800 rounded p-1.5 border border-slate-700">
                  <span className="text-[7px] text-slate-400 font-bold uppercase">Recent Bookings</span>
                  <div className="space-y-0.5 mt-1">
                    {[
                      { patient: "Riya Sharma", doc: "Dr. A. Patel", time: "10:30 AM", status: "Confirmed" },
                      { patient: "Manoj Das", doc: "Dr. S. Roy", time: "11:00 AM", status: "Pending" },
                    ].map((b, i) => (
                      <div key={i} className="flex justify-between items-center text-[6px]">
                        <span className="text-slate-300 font-semibold">{b.patient}</span>
                        <span className={`font-bold ${b.status === "Confirmed" ? "text-emerald-400" : "text-amber-400"}`}>{b.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </PhoneMockup>
          </div>
        </div>
      )
    },

    // ─── NEW PROJECT 6: Employee Management System ─────────────────────────────
    {
      title: "EMPLOYEE MANAGEMENT SYSTEM",
      eyebrow: "Centralized HR & Workforce Management Web Application",
      icon: FaUsers,
      iconBg: "from-violet-600 to-fuchsia-500",
      description: "The Employee Management System is a robust, enterprise-grade HR web platform designed to centralize and automate all aspects of workforce administration. From onboarding new hires to tracking attendance, managing leave approvals, and generating payroll summaries, the system gives HR teams and department managers a single source of truth for every employee record. Role-based access ensures that employees, managers, and admins each see exactly what they need.",
      platforms: "Web Application (Responsive, Desktop-first)",
      backend: "ASP.NET Core Web API (RESTful)",
      database: "MySQL (Normalized HR Schema)",
      responsibilities: "Developed the full React frontend with role-based routing and protected views; built the employee directory, attendance tracker, leave management, and payroll summary modules; designed the admin dashboard for org-level reporting; integrated ASP.NET APIs for secure CRUD operations across all HR entities.",
      themeColor: "text-violet-600",
      pillClass: "bg-violet-50 border-violet-100 text-violet-700",
      bgBlob: "from-violet-600/20 to-fuchsia-500/20",
      accentColor: "#7C3AED",
      mockup: (
        <div className="relative flex justify-center items-center h-full w-full">
          <div className="transform rotate-1 hover:rotate-0 transition-transform duration-500 z-10">
            <LaptopMockup bgClass="bg-white">
              {/* App header */}
              <div className="flex items-center justify-between px-3 py-1.5 bg-violet-700">
                <span className="text-[9px] font-extrabold text-white tracking-wide">EmpSystem</span>
                <div className="flex items-center gap-2">
                  <span className="text-[7px] text-violet-200 font-semibold">Dashboard</span>
                  <span className="text-[7px] text-violet-200 font-semibold">Employees</span>
                  <span className="text-[7px] text-violet-200 font-semibold">Payroll</span>
                  <div className="w-4 h-4 rounded-full bg-violet-300 flex items-center justify-center">
                    <span className="text-[5px] font-bold text-violet-800">AD</span>
                  </div>
                </div>
              </div>
              {/* Stats row */}
              <div className="grid grid-cols-4 gap-1.5 px-3 py-1.5 bg-violet-50 border-b border-violet-100">
                {[
                  { label: "Total Staff", val: "248", color: "text-violet-700" },
                  { label: "Present Today", val: "214", color: "text-emerald-600" },
                  { label: "On Leave", val: "18", color: "text-amber-600" },
                  { label: "Open Requests", val: "7", color: "text-rose-600" },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <div className={`text-[11px] font-black ${s.color}`}>{s.val}</div>
                    <div className="text-[5.5px] text-slate-400 font-semibold">{s.label}</div>
                  </div>
                ))}
              </div>
              {/* Employee table */}
              <div className="px-2 pt-1 overflow-hidden">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[7px] font-extrabold text-slate-500 uppercase tracking-wide">Employee Directory</span>
                  <span className="text-[6px] bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded font-bold">+ Add Employee</span>
                </div>
                <table className="w-full text-[6px]">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100">
                      <th className="text-left py-0.5 px-1 text-slate-400 font-bold">Name</th>
                      <th className="text-left py-0.5 px-1 text-slate-400 font-bold">Dept</th>
                      <th className="text-left py-0.5 px-1 text-slate-400 font-bold">Status</th>
                      <th className="text-left py-0.5 px-1 text-slate-400 font-bold">Leave</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: "Priya Mehta", dept: "Engineering", status: "Active", leave: "0 pending" },
                      { name: "Rohit Sinha", dept: "Design", status: "Active", leave: "1 pending" },
                      { name: "Anika Das", dept: "HR", status: "On Leave", leave: "Approved" },
                      { name: "Saurav Pal", dept: "Finance", status: "Active", leave: "0 pending" },
                    ].map((e, i) => (
                      <tr key={i} className="border-b border-slate-50 hover:bg-violet-50/40">
                        <td className="py-0.5 px-1 font-semibold text-slate-700">{e.name}</td>
                        <td className="py-0.5 px-1 text-slate-400">{e.dept}</td>
                        <td className="py-0.5 px-1">
                          <span className={`px-1 py-0.5 rounded font-bold ${e.status === "Active" ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"}`}>
                            {e.status}
                          </span>
                        </td>
                        <td className="py-0.5 px-1 text-slate-400">{e.leave}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </LaptopMockup>
          </div>
        </div>
      )
    },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50/30 min-h-screen pt-28 pb-16">
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1.5px,transparent_1.5px)] [background-size:36px_36px] opacity-35 pointer-events-none" />

      <section className="relative overflow-hidden">
        <Container>
          <SectionTitle
            title="Our "
            highlight="Projects"
            subtitle="Custom applications, healthcare systems, real estate platforms, and scalable enterprise tools crafted for business growth."
          />

          <div className="mt-16 space-y-16">
            {projects.map((project, idx) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.68, delay: idx * 0.08, ease: "easeOut" }}
                  className="bg-white rounded-[2rem] border border-slate-100 shadow-[0_12px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] transition-all duration-500 p-8 md:p-10 flex flex-col lg:flex-row items-center gap-12 group"
                >
                  {/* Left Column */}
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${project.iconBg} flex items-center justify-center text-white shadow-lg`}>
                        <Icon className="text-2xl" />
                      </div>
                      <div>
                        <span className={`text-[10px] tracking-wider uppercase font-extrabold px-3 py-1 rounded-full border ${project.pillClass}`}>
                          Featured App
                        </span>
                      </div>
                    </div>

                    <h2 className="text-3xl font-black text-slate-800 tracking-tight leading-none">
                      {project.title}
                    </h2>
                    <p className="text-slate-500 font-bold text-sm mt-2 leading-relaxed">
                      {project.eyebrow}
                    </p>

                    <p className="text-slate-500 text-xs leading-relaxed mt-4 bg-slate-50/50 rounded-xl p-4 border border-slate-50">
                      {project.description}
                    </p>

                    <div className="mt-6 border-t border-slate-100 pt-6 space-y-3">
                      {[
                        { label: "Platforms", value: project.platforms },
                        { label: "Backend", value: project.backend },
                        { label: "Database", value: project.database },
                        { label: "What We Did", value: project.responsibilities },
                      ].map((row) => (
                        <div key={row.label} className="grid grid-cols-12 text-xs">
                          <span className="col-span-3 text-slate-400 font-extrabold uppercase tracking-wide text-[10px]">{row.label}:</span>
                          <span className={`col-span-9 font-semibold ${row.label === "What We Did" ? "text-slate-500 leading-relaxed font-normal" : "text-slate-700"}`}>
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column - Mockup */}
                  <div className="w-full lg:w-[440px] xl:w-[480px] h-[400px] flex items-center justify-center relative flex-shrink-0">
                    <div className={`absolute inset-4 rounded-[2rem] bg-gradient-to-tr ${project.bgBlob} blur-2xl z-0 transform group-hover:scale-105 transition-transform duration-500`} />
                    <div className={`absolute inset-6 rounded-[2rem] bg-gradient-to-br ${project.bgBlob} opacity-85 z-0`} />
                    <div className="relative z-10 w-full h-full flex items-center justify-center">
                      {project.mockup}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>
    </div>
  );
}