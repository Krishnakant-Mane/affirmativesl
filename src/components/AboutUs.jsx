import React from 'react'
import { Shield, Compass, HandHeart, Users, Target, Eye } from 'lucide-react'

const AboutUs = () => {
  return (
    <>
      <div id='1' className="relative w-full h-screen bg-cover bg-center" style={{ backgroundImage: `url('https://res.cloudinary.com/dxlysvpud/image/upload/v1786689750/AboutUsLandingpage_tucv7g.png')` }}>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Hero Content */}
        <div className="relative z-10 w-full h-full flex flex-col justify-end pb-24 md:pb-32 px-6 md:px-16 lg:px-24">
          <div className="max-w-3xl">
            <h4 className="text-[#C59B27] font-heading font-bold text-xs tracking-widest uppercase mb-4">
              ABOUT US
            </h4>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Freight handled by people who answer the phone
            </h1>
            <p className="font-sans text-gray-200 text-sm md:text-base leading-relaxed max-w-2xl">
              Founded in 2014, Meridian Freight Solutions has grown from a single clearance desk into a full-service forwarding operation across two countries.
            </p>
          </div>
        </div>
      </div>

      <div id='2' className="relative z-20 bg-white w-full rounded-t-[2.5rem] -mt-10 px-6 md:px-16 lg:px-24 py-16 md:py-24">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20 mb-16 md:mb-24">
            <div className="flex-1">
                <h4 className="text-[#C59B27] font-heading font-bold text-xs tracking-widest uppercase mb-4">
                    OUR STORY
                </h4>
                <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-[#334155] mb-6">
                    Built one cleared shipment at a time
                </h2>
                
                <div className="font-sans text-gray-600 space-y-5 text-sm md:text-base leading-relaxed">
                    <p>
                        We started with a customs desk and a conviction: most freight problems are not
                        transport problems, they are paperwork and communication problems. Clear those,
                        and cargo moves.
                    </p>
                    <p>
                        That focus turned into an in-house brokerage, then ocean and air desks, then a project
                        team for cargo that refuses to fit a container. Today we operate from Mumbai,
                        India with a branch serving United Arab Emirates, supported by agents on all major
                        trade lanes.
                    </p>
                    <p>
                        We are deliberately not the largest forwarder in the market. We are the one whose
                        coordinator you know by name.
                    </p>
                </div>
            </div>
            
            <div className="flex-1 w-full lg:w-1/2">
                <img 
                    src="https://res.cloudinary.com/dxlysvpud/image/upload/v1786687180/Img2_yeyjhb.png" 
                    alt="Logistics team at port" 
                    className="w-full h-100 object-cover"
                />
            </div>
        </div>

        {/* Bottom Cards Section */}
        <div className="flex flex-col md:flex-row gap-8 lg:gap-10">
            {/* Vision Card */}
            <div className="flex-1 bg-white rounded-3xl border border-gray-200 p-8 md:p-10 hover:shadow-lg transition-shadow duration-300">
                <h4 className="text-[#C59B27] font-heading font-bold text-xs tracking-widest uppercase mb-4">
                    VISION
                </h4>
                <h3 className="font-heading text-xl md:text-2xl font-bold text-[#334155] mb-4 leading-snug">
                    To be the forwarder shippers stop shopping around for
                </h3>
                <p className="font-sans text-gray-600 text-sm md:text-base leading-relaxed">
                    A logistics partner whose reliability makes tendering feel unnecessary because the routing holds, the clearance lands and the invoice matches the quote.
                </p>
            </div>

            {/* Mission Card */}
            <div className="flex-1 bg-white rounded-3xl border border-gray-200 p-8 md:p-10 hover:shadow-lg transition-shadow duration-300">
                <h4 className="text-[#C59B27] font-heading font-bold text-xs tracking-widest uppercase mb-4">
                    MISSION
                </h4>
                <h3 className="font-heading text-xl md:text-2xl font-bold text-[#334155] mb-4 leading-snug">
                    Remove the friction between cargo and its destination
                </h3>
                <p className="font-sans text-gray-600 text-sm md:text-base leading-relaxed">
                    By owning clearance in-house, coordinating every leg under one file, and staffing each account with a person who is accountable for the outcome.
                </p>
            </div>
        </div>
      </div>

      <div id='3' className="bg-[#F8F9FA] w-full px-6 md:px-16 lg:px-24 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12 md:mb-16">
                <h4 className="text-[#C59B27] font-heading font-bold text-xs tracking-widest uppercase mb-4">
                    CORE VALUES
                </h4>
                <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-[#334155]">
                    What we hold to
                </h2>
            </div>

            {/* Cards using Flexbox */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-8">
                {/* Integrity */}
                <div className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] flex-none bg-white rounded-3xl border border-gray-100 p-8 hover:shadow-lg transition-all duration-300">
                    <Shield className="text-[#C59B27] w-6 h-6 mb-5" strokeWidth={1.5} />
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-[#334155] mb-3">Integrity</h3>
                    <p className="font-sans text-gray-600 text-sm md:text-base leading-relaxed">
                        The rate we quote is the rate we invoice. Surprises belong in the weather, not the ledger.
                    </p>
                </div>

                {/* Precision */}
                <div className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] flex-none bg-white rounded-3xl border border-gray-100 p-8 hover:shadow-lg transition-all duration-300">
                    <Compass className="text-[#C59B27] w-6 h-6 mb-5" strokeWidth={1.5} />
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-[#334155] mb-3">Precision</h3>
                    <p className="font-sans text-gray-600 text-sm md:text-base leading-relaxed">
                        Declarations, dimensions and documents checked before they leave our desk.
                    </p>
                </div>

                {/* Ownership */}
                <div className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] flex-none bg-white rounded-3xl border border-gray-100 p-8 hover:shadow-lg transition-all duration-300">
                    <HandHeart className="text-[#C59B27] w-6 h-6 mb-5" strokeWidth={1.5} />
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-[#334155] mb-3">Ownership</h3>
                    <p className="font-sans text-gray-600 text-sm md:text-base leading-relaxed">
                        A named coordinator carries the file from booking to proof of delivery.
                    </p>
                </div>

                {/* Partnership */}
                <div className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] flex-none bg-white rounded-3xl border border-gray-100 p-8 hover:shadow-lg transition-all duration-300">
                    <Users className="text-[#C59B27] w-6 h-6 mb-5" strokeWidth={1.5} />
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-[#334155] mb-3">Partnership</h3>
                    <p className="font-sans text-gray-600 text-sm md:text-base leading-relaxed">
                        We plan around your production calendar, not our booking convenience.
                    </p>
                </div>

                {/* Consistency */}
                <div className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] flex-none bg-white rounded-3xl border border-gray-100 p-8 hover:shadow-lg transition-all duration-300">
                    <Target className="text-[#C59B27] w-6 h-6 mb-5" strokeWidth={1.5} />
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-[#334155] mb-3">Consistency</h3>
                    <p className="font-sans text-gray-600 text-sm md:text-base leading-relaxed">
                        Fixed-day services and repeatable processes beat one-off heroics.
                    </p>
                </div>

                {/* Transparency */}
                <div className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] flex-none bg-white rounded-3xl border border-gray-100 p-8 hover:shadow-lg transition-all duration-300">
                    <Eye className="text-[#C59B27] w-6 h-6 mb-5" strokeWidth={1.5} />
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-[#334155] mb-3">Transparency</h3>
                    <p className="font-sans text-gray-600 text-sm md:text-base leading-relaxed">
                        Milestones, exceptions and costs visible while there is still time to act.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </>
  )
}

export default AboutUs