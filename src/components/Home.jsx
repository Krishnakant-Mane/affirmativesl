import React, { useEffect } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { Ship, Plane, Truck, FileCheck, Package, Warehouse, Box, LayoutGrid, PackageOpen, Layers, Boxes, ShieldCheck, PackagePlus, Anchor, ArrowRight, Rocket, Car, HeartPulse, Zap, Factory, Pickaxe, Fuel, ShoppingBag, FlaskConical, Route, CheckCircle } from 'lucide-react'
import { useForm } from 'react-hook-form'

const AnimatedNumber = ({ value }) => {
    const count = useMotionValue(0)
    const rounded = useTransform(count, Math.round)

    useEffect(() => {
        const animation = animate(count, value, { duration: 2, ease: "easeOut" })
        return animation.stop
    }, [count, value])

    return <motion.span>{rounded}</motion.span>
}

const Home = () => {
    const { register, handleSubmit, reset } = useForm();

    const onSubmit = (data) => {
        console.log(data);
        reset();
    };

  return (
    <>
        <div id='1' className="relative w-full h-screen bg-cover bg-center flex items-center" style={{ backgroundImage: `url('https://res.cloudinary.com/dxlysvpud/image/upload/v1786684571/ASLogistic_wom3ju.png')` }}>
            
            <div className="relative z-10 w-full px-6 md:px-16 lg:px-24 pt-40">
                <h3 className="font-heading text-[#E8B931] font-bold text-sm md:text-sm tracking-widest uppercase mb-1">
                    Affirmative Shipping & Logistics
                </h3>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-[3rem] font-bold text-white leading-tight mb-1">
                    Navigating Possibilities,<br />Delivering Certainty
                </h1>
                <p className="font-sans text-gray-200 text-base md:text-base max-w-2xl mb-4 leading-relaxed">
                    Ocean, air and inland freight moved end to end booked, cleared and delivered by one accountable team across Mumbai, India and United Arab Emirates.
                </p>
                
                <div className="flex flex-wrap items-center gap-4 mb-8">
                    <button className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/70 text-white hover:bg-white hover:text-black transition-colors duration-300 font-sans text-sm md:text-base">
                        Get a Quote
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <path d="M16 8L8 16"></path>
                            <path d="M9 8h7v7"></path>
                        </svg>
                    </button>
                    <button className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/70 text-white hover:bg-white hover:text-black transition-colors duration-300 font-sans text-sm md:text-base">
                        Explore Services
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14"></path>
                            <path d="M12 5l7 7-7 7"></path>
                        </svg>
                    </button>
                </div>
                
                <div className="inline-flex flex-wrap md:flex-nowrap items-center gap-10 md:gap-16 bg-white/5 backdrop-blur-md border border-white/20 border-x-2 border-x-white px-8 py-5 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-white/05 to-transparent pointer-events-none"></div>
                    <div className="text-center relative z-10 ">
                        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-medium text-white mb-1"><AnimatedNumber value={12} />+</h2>
                        <p className="font-sans text-white text-xs md:text-sm">Years of Expertise</p>
                    </div>
                    <div className="text-center relative z-10">
                        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-medium text-white mb-1"><AnimatedNumber value={14} />+</h2>
                        <p className="font-sans text-white text-xs md:text-sm">Logistics Services</p>
                    </div>
                    <div className="text-center relative z-10">
                        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-medium text-white mb-1"><AnimatedNumber value={2} />+</h2>
                        <p className="font-sans text-white text-xs md:text-sm">Countries Served</p>
                    </div>
                </div>
            </div>
        </div>

        <div id='2' className="relative z-20 bg-white w-full rounded-t-[2.5rem] -mt-10 px-6 md:px-16 lg:px-24 py-16 md:py-24">
            <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
                <div className="flex-1">
                    <h4 className="text-[#C59B27] font-heading font-bold text-xs tracking-widest uppercase mb-4">
                        Who Are We
                    </h4>
                    <h2 className="font-heading text-3xl md:text-3xl lg:text-4xl font-bold text-[#334155] mb-6">
                        Logistics Built on Reliability
                    </h2>
                    
                    <div className="font-sans text-gray-600 space-y-6 text-sm md:text-base leading-relaxed mb-10">
                        <p>
                            AFFIRMATIVE SHIPPING & LOGISTICS is a trusted freight forwarding and logistics
                            company providing reliable, end-to-end cargo movement solutions across ocean, air,
                            and inland transportation. We support businesses with efficient shipment planning and
                            coordination, ensuring cargo moves smoothly from origin to destination.
                        </p>
                        <p>
                            From customs clearance and documentation to cargo handling, equipment
                            coordination, and destination delivery, our team manages every critical stage of the
                            shipment. With a focus on transparency, responsiveness, and dependable execution,
                            we ensure every shipment is handled with care and precision.
                        </p>
                        <p>
                            Our commitment is simple: reliable logistics, clear communication, and seamless
                            delivery.
                        </p>
                    </div>

                    <button className="flex items-center gap-2 px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-300 font-sans text-sm font-medium">
                        Read More 
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14"></path>
                            <path d="M12 5l7 7-7 7"></path>
                        </svg>
                    </button>
                </div>
                
                <div className="flex-1 w-full lg:w-1/2">
                    <img 
                        src="https://res.cloudinary.com/dxlysvpud/image/upload/v1786687180/Img2_yeyjhb.png" 
                        alt="Logistics team at port" 
                        className="w-full h-115 object-cover"
                    />
                </div>
            </div>
        </div>

        <div id='3' className="bg-[#F8F9FA] w-full px-6 md:px-16 lg:px-24 py-16 md:py-24">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h4 className="text-[#C59B27] font-heading font-bold text-xs tracking-widest uppercase mb-4">
                    WHAT WE DO
                </h4>
                <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-[#334155] mb-6">
                    Our Services
                </h2>
                <p className="font-sans text-gray-600 text-sm md:text-base leading-relaxed">
                    Fourteen service lines, one operations team. Everything below is coordinated under a single file
                    reference so nothing gets handed off and lost.
                </p>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
                {[
                    { icon: Ship, title: "Sea/ Ocean Freight", desc: "FCL and LCL ocean movements on every major trade lane, planned around your sailing schedule." },
                    { icon: Plane, title: "Air Freight", desc: "Time-critical airlift with consolidated, direct and charter options across global gateways." },
                    { icon: Truck, title: "Land / Inland Freight", desc: "FTL and LTL road movements, cross-border trucking and first- and last-mile connectivity." },
                    { icon: FileCheck, title: "Customs Clearance", desc: "Licensed brokerage that keeps declarations accurate and cargo moving without hold-ups." },
                    { icon: Package, title: "Project Cargo", desc: "Engineered movement of heavy-lift, out-of-gauge and turnkey plant consignments." },
                    { icon: Warehouse, title: "Warehousing", desc: "Bonded and general storage with inventory visibility and value-added handling." },
                    { icon: Box, title: "Door-to-Door Delivery", desc: "One accountable partner from the shipper's dock to the consignee's floor." },
                    { icon: LayoutGrid, title: "3PL Services", desc: "Outsourced logistics management covering storage, fulfilment and distribution." },
                    { icon: PackageOpen, title: "Break Bulk", desc: "Non-containerised cargo handled with the right gear, lashing and port supervision." },
                    { icon: Layers, title: "FCL Consolidation", desc: "Multiple supplier consignments merged into full containers to cut per-unit cost." },
                    { icon: Boxes, title: "LCL Consolidation", desc: "Weekly groupage sailings for cargo that does not fill a container." },
                    { icon: ShieldCheck, title: "Cargo Insurance", desc: "All-risk marine cover arranged per shipment or under an open policy." },
                    { icon: PackagePlus, title: "Packaging Services", desc: "Export-grade crating, palletising and ISPM-15 treated packing." },
                    { icon: Anchor, title: "NVOCC", desc: "Own-house bills of lading and container control on nominated trade lanes." }
                ].map((service, index) => (
                    <div key={index} className="bg-white rounded-2xl border border-gray-100 p-8 w-full md:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] flex flex-col items-start hover:shadow-lg transition-shadow duration-300">
                        <service.icon className="w-6 h-6 text-gray-800 mb-6" strokeWidth={1.25} />
                        <h3 className="font-heading text-lg font-bold text-[#334155] mb-3">{service.title}</h3>
                        <p className="font-sans text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
                            {service.desc}
                        </p>
                        <a href="#" className="flex items-center gap-2 font-sans text-sm font-medium text-gray-800 hover:text-[#C59B27] transition-colors mt-auto">
                            Read more <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>
                ))}
            </div>
        </div>

        <div id='4' className="bg-white w-full px-6 md:px-16 lg:px-24 py-16 md:py-24">
            <div className="text-center max-w-3xl mx-auto mb-12">
                <h4 className="text-[#C59B27] font-heading font-bold text-xs tracking-widest uppercase mb-3">
                    SECTOR EXPERIENCE
                </h4>
                <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-[#334155]">
                    Industries we serve
                </h2>
            </div>

            <div className="flex flex-col items-center gap-6">
                <div className="flex flex-wrap justify-center gap-4 md:gap-6 w-full">
                    {[
                        { icon: Rocket, label: "Aerospace & Defense" },
                        { icon: Car, label: "Automotive" },
                        { icon: HeartPulse, label: "Healthcare" },
                        { icon: Zap, label: "Energy" },
                        { icon: Factory, label: "Industrial" }
                    ].map((item, index) => (
                        <div key={index} className="bg-white rounded-2xl border border-gray-200 py-6 px-4 w-[160px] md:w-[210px] flex flex-col items-center justify-center hover:shadow-md transition-shadow duration-300">
                            <item.icon className="w-8 h-8 text-[#E8B931] mb-4" strokeWidth={1.25} />
                            <span className="font-sans text-gray-700 text-sm font-medium text-center">{item.label}</span>
                        </div>
                    ))}
                </div>
                <div className="flex flex-wrap justify-center gap-4 md:gap-6 w-full">
                    {[
                        { icon: Pickaxe, label: "Mining" },
                        { icon: Fuel, label: "Oil & Gas" },
                        { icon: ShoppingBag, label: "Retail" },
                        { icon: FlaskConical, label: "Chemical & Petrochemical" }
                    ].map((item, index) => (
                        <div key={index} className="bg-white rounded-2xl border border-gray-200 py-6 px-4 w-[160px] md:w-[210px] flex flex-col items-center justify-center hover:shadow-md transition-shadow duration-300">
                            <item.icon className="w-8 h-8 text-[#E8B931] mb-4" strokeWidth={1.25} />
                            <span className="font-sans text-gray-700 text-sm font-medium text-center">{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        <div id='5' className="bg-[#0B1528] w-full px-6 md:px-16 lg:px-24 py-20 md:py-28">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h4 className="text-[#C59B27] font-heading font-bold text-xs tracking-widest uppercase mb-4">
                    WHY CHOOSE US
                </h4>
                <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                    Six reasons shippers stay with us
                </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-6 max-w-7xl mx-auto">
                {[
                    { icon: Route, num: "01", title: "Twelve years on the trade lanes", desc: "A decade-plus of moving cargo through the same ports, carriers and authorities you depend on." },
                    { icon: Ship, num: "02", title: "Cross-border expertise", desc: "Origin and destination teams on both sides of the shipment, working one shared file." },
                    { icon: FileCheck, num: "03", title: "Customs without delays", desc: "In-house licensed brokers who file it right the first time and resolve queries before demurrage starts." },
                    { icon: Layers, num: "04", title: "End-to-end coordination", desc: "Pickup, carriage, clearance and final mile handled under one accountable plan." },
                    { icon: ShieldCheck, num: "05", title: "Secure cargo handling", desc: "Export-grade packing, sealed transport and insured movement across every leg of the journey." },
                    { icon: Package, num: "06", title: "Round-the-clock response", desc: "A named coordinator who answers, in your time zone, whenever the shipment needs a decision." }
                ].map((item, index) => (
                    <div key={index} className="bg-white/[0.02] rounded-2xl border border-slate-700/60 p-8 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex flex-col items-start hover:bg-white/[0.04] transition-colors duration-300">
                        <div className="flex justify-between items-start w-full mb-6">
                            <item.icon className="w-7 h-7 text-[#E8B931]" strokeWidth={1.5} />
                            <span className="font-sans text-slate-500 text-lg font-medium">{item.num}</span>
                        </div>
                        <h3 className="font-heading text-xl font-bold text-white mb-3">{item.title}</h3>
                        <p className="font-sans text-slate-400 text-sm leading-relaxed">
                            {item.desc}
                        </p>
                    </div>
                ))}
            </div>
        </div>

        <div id='6' className="bg-[#F8F9FA] w-full px-6 md:px-16 lg:px-24 py-16 md:py-24">
            <div className="text-center max-w-3xl mx-auto mb-12">
                <h4 className="text-[#C59B27] font-heading font-bold text-xs tracking-widest uppercase mb-3">
                    CLIENT FEEDBACK
                </h4>
                <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-[#334155]">
                    What our clients say
                </h2>
            </div>

            <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 max-w-5xl mx-auto">
                {/* Card 1 */}
                <div className="bg-white rounded-2xl border border-gray-100 p-8 flex-1 flex flex-col hover:shadow-md transition-shadow duration-300">
                    <div className="flex items-center gap-4 mb-5">
                        <img 
                            src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                            alt="Rahul Menon" 
                            className="w-10 h-10 rounded-full object-cover"
                        />
                        <h4 className="font-heading font-bold text-[#334155] text-sm md:text-base">Rahul Menon</h4>
                    </div>
                    <p className="font-sans text-gray-600 text-base md:text-lg leading-relaxed">
                        &quot;They took over a shipment that had been sitting at the port for eleven days and had it cleared inside forty-eight hours. We moved our entire India lane to them the following quarter.&quot;
                    </p>
                </div>

                {/* Card 2 */}
                <div className="bg-white rounded-2xl border border-gray-100 p-8 flex-1 flex flex-col hover:shadow-md transition-shadow duration-300">
                    <div className="flex items-center gap-4 mb-5">
                        <img 
                            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1364&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                            alt="Aisha Al-Farsi" 
                            className="w-10 h-10 rounded-full object-cover"
                        />
                        <h4 className="font-heading font-bold text-[#334155] text-sm md:text-base">Aisha Al-Farsi</h4>
                    </div>
                    <p className="font-sans text-gray-600 text-base md:text-lg leading-relaxed">
                        &quot;Our chemical consignments need paperwork that survives scrutiny. In three years there has not been a single declaration query we had to chase ourselves.&quot;
                    </p>
                </div>
            </div>
        </div>

        <div id='7' className="bg-[#0B1528] w-full px-6 md:px-16 lg:px-24 py-16 md:py-24">
            <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20 max-w-7xl mx-auto">
                <div className="flex-1 w-full text-white lg:pt-10">
                    <h4 className="text-[#C59B27] font-heading font-bold text-xs tracking-widest uppercase mb-4">
                        GET A QUOTE
                    </h4>
                    <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                        Tell us what needs to move
                    </h2>
                    <p className="font-sans text-slate-400 text-sm md:text-base leading-relaxed mb-10 max-w-lg">
                        Send the origin, destination, commodity and dimensions. A coordinator responds with a rate and routing within one working day.
                    </p>

                    <div className="space-y-5">
                        <div className="flex items-center gap-4">
                            <CheckCircle className="text-[#C59B27] w-5 h-5 flex-shrink-0" strokeWidth={1.5} />
                            <span className="font-sans text-slate-200 text-sm md:text-base">No obligation, no automated call-backs</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <CheckCircle className="text-[#C59B27] w-5 h-5 flex-shrink-0" strokeWidth={1.5} />
                            <span className="font-sans text-slate-200 text-sm md:text-base">Named coordinator from the first reply</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <CheckCircle className="text-[#C59B27] w-5 h-5 flex-shrink-0" strokeWidth={1.5} />
                            <span className="font-sans text-slate-200 text-sm md:text-base">Rate valid with routing, transit time and inclusions</span>
                        </div>
                    </div>
                </div>

                <div className="flex-1 w-full">
                    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
                        <h3 className="font-heading text-[#334155] text-2xl md:text-3xl font-bold mb-8">
                            Request a quote
                        </h3>
                        
                        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="flex flex-col flex-1 gap-2">
                                    <label className="font-sans text-slate-600 text-sm font-medium">Full name</label>
                                    <input {...register("fullName")} className="border border-gray-200 rounded-xl px-4 py-3 font-sans text-sm outline-none focus:border-[#C59B27] transition-colors" />
                                </div>
                                <div className="flex flex-col flex-1 gap-2">
                                    <label className="font-sans text-slate-600 text-sm font-medium">Email</label>
                                    <input {...register("email")} type="email" className="border border-gray-200 rounded-xl px-4 py-3 font-sans text-sm outline-none focus:border-[#C59B27] transition-colors" />
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="flex flex-col flex-1 gap-2">
                                    <label className="font-sans text-slate-600 text-sm font-medium">Phone</label>
                                    <input {...register("phone")} className="border border-gray-200 rounded-xl px-4 py-3 font-sans text-sm outline-none focus:border-[#C59B27] transition-colors" />
                                </div>
                                <div className="flex flex-col flex-1 gap-2">
                                    <label className="font-sans text-slate-600 text-sm font-medium">Service required</label>
                                    <input {...register("service")} className="border border-gray-200 rounded-xl px-4 py-3 font-sans text-sm outline-none focus:border-[#C59B27] transition-colors" />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="font-sans text-slate-600 text-sm font-medium">Shipment details</label>
                                <textarea {...register("details")} rows="4" className="border border-gray-200 rounded-xl px-4 py-3 font-sans text-sm outline-none focus:border-[#C59B27] transition-colors resize-none"></textarea>
                            </div>

                            <button type="submit" className="bg-[#E8B931] hover:bg-[#C59B27] text-gray-900 font-sans font-semibold text-base py-3.5 px-8 rounded-xl transition-colors duration-300 self-start mt-2">
                                Send Request
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
        </>
  )
}

export default Home