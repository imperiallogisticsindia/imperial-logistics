import { IndiaMap } from "vardhan-maps/react";
import L from "leaflet";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Tooltip,
  GeoJSON
} from "react-leaflet";

import { getState } from "vardhan-maps/data";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Menu,
  Globe2,
  Truck,
  Package,
  ShieldCheck,
  Clock3,
  Network,
  ChevronRight,
  Phone,
  MessageCircle,
  Mail,
  MapPin
} from "lucide-react";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);
const biharBoundary = getState("Bihar");
console.log("BIHAR DATA:", biharBoundary);

const networkCities = [
  { name: "Patna", position: [25.5941, 85.1376],},
  { name: "Muzaffarpur", position: [26.1209, 85.3647] },
  { name: "Bhagalpur", position: [25.2425, 86.9842],  hub: true  },
  { name: "Begusarai", position: [25.4182, 86.1272] },
  { name: "Saharsa", position: [25.8835, 86.6006] },
  { name: "Ranchi", position: [23.3441, 85.3096] },
  { name: "Dhanbad", position: [23.7957, 86.4304] },
  { name: "Deoghar", position: [24.4854, 86.6947] },
  { name: "Dumka", position: [24.2678, 87.2490] },
  { name: "Kishanganj", position: [26.1025, 87.9553] },
{ name: "Siliguri", position: [26.7271, 88.3953] },
{ name: "Lucknow", position: [26.8467, 80.9462] },
{ name: "Gaya", position: [24.7955, 84.9994] },
{ name: "Motihari", position: [26.6486, 84.9166] }
];

const createCityIcon = (isHub) =>
  L.divIcon({
    className: "imperial-city-icon",
    html: `<div class="${isHub ? "city-hub-dot" : "city-dot"}"></div>`,
    iconSize: isHub ? [22, 22] : [12, 12],
    iconAnchor: isHub ? [11, 11] : [6, 6]
  });

function ImperialNetworkMap() {
  const hub = networkCities[0];

  return (
    <div className="india-map">
      <div className="map-grid"></div>
      <div className="map-glow"></div>

      <MapContainer
        className="imperial-leaflet-map"
        center={[25.5, 85.2]}
        zoom={5}        
        scrollWheelZoom={false}
      >
        <TileLayer
  attribution='&copy; OpenStreetMap contributors'
  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  
  
  
/>



        {networkCities.slice(1).map((city) => (
          <Polyline
            key={city.name}
            positions={[hub.position, city.position]}
            pathOptions={{
              color: "#d6ad63",
              weight: 2,
              opacity: 0.9,
              dashArray: "8 10",
              className: "imperial-route-line"
            }}
          />
        ))}

        {networkCities.map((city) => (
          <Marker
            key={city.name}
            position={city.position}
            icon={createCityIcon(city.hub)}
          >
            <Tooltip
              permanent
              direction="top"
              offset={[0, -8]}
              className="imperial-city-tooltip"
            >
              {city.hub ? "Bhagalpur • MAIN HUB" : city.name}
            </Tooltip>
          </Marker>
        ))}
      </MapContainer>

      <div className="map-bottom-label">
        <Globe2 size={15} />
        <span>VISION: PAN-INDIA CONNECTIVITY</span>
      </div>
    </div>
  );
}

function App() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-tag, .hero-title, .hero-description, .hero-actions", {
        y: 45,
        opacity: 0,
        duration: 1,
        stagger: 0.18,
        ease: "power3.out",
        delay: 0.2
      });

      gsap.from(".truck-visual", {
        x: 150,
        opacity: 0,
        scale: 0.85,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.4
      });

      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.from(element, {
          y: 65,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        });
      });

      gsap.to(".orbit-ring", {
        rotation: 360,
        duration: 35,
        repeat: -1,
        ease: "none"
      });

      gsap.to(".floating-dot", {
        y: -18,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        stagger: 0.4,
        ease: "sine.inOut"
      });

      gsap.from(".route-line", {
        strokeDashoffset: 1000,
        duration: 3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".network-section",
          start: "top 65%"
        }
      });

      gsap.from(".stat-number", {
        innerText: 0,
        duration: 1.8,
        snap: { innerText: 1 },
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".stats-section",
          start: "top 80%"
        }
      });
    });

    return () => ctx.revert();
  }, []);

  const services = [
    {
      number: "01",
      icon: <Truck />,
      title: "Fleet Transportation",
      description:
        "Reliable vehicle deployment for business logistics and dedicated transportation contracts."
    },
    {
      number: "02",
      icon: <Package />,
      title: "Contract Logistics",
      description:
        "Flexible transportation solutions designed around your operational requirements."
    },
    {
      number: "03",
      icon: <Network />,
      title: "Pan-India Network",
      description:
        "Connecting businesses across regions through an expanding transportation network."
    }
  ];

  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="brand">
          <div className="brand-symbol">I</div>
          <div className="brand-text">
            <span>IMPERIAL</span>
            <small>LOGISTICS</small>
          </div>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#network">Our Network</a>
          <a href="#fleet">Our Fleet</a>
        </div>

        <a href="#contact" className="nav-contact">
          Let's Connect <ArrowUpRight size={16} />
        </a>

        <a href="#contact" className="mobile-menu">
          <Menu />
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-grid"></div>
        <div className="hero-glow"></div>

        <div className="hero-content">
          <div className="hero-tag">
            <span className="live-dot"></span>
            YOUR TRUSTED LOGISTICS PARTNER
          </div>

          <h1 className="hero-title">
            MOVING
            <br />
            <span>BUSINESS</span>
            <br />
            <span className="outline-text">FORWARD.</span>
          </h1>

          <p className="hero-description">
            Connecting businesses across India through dependable
            transportation, dedicated fleets and a network built for
            possibilities.
          </p>

          <div className="hero-actions">
            <a href="#network" className="gold-button">
              Explore Our Network <ArrowUpRight size={18} />
            </a>
            <a href="#about" className="text-button">
              Discover Imperial <ArrowRight size={17} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit-ring">
            <div className="orbit-point"></div>
          </div>
          <div className="orbit-ring orbit-two"></div>
          <div className="floating-dot dot-one"></div>
          <div className="floating-dot dot-two"></div>

          <div className="visual-label">
            <span>01 / 04</span>
            <span>BUILT TO MOVE</span>
          </div>

          <div className="truck-visual">
            <div className="truck-light"></div>
            <div className="truck-container">
              <div className="container-lines"></div>
              <span>IMPERIAL</span>
              <small>LOGISTICS</small>
            </div>
            <div className="truck-cabin">
              <div className="cabin-window"></div>
              <div className="cabin-door"></div>
              <div className="cabin-light"></div>
            </div>
            <div className="truck-chassis"></div>
            <div className="truck-wheel wheel-one"><i></i></div>
            <div className="truck-wheel wheel-two"><i></i></div>
            <div className="truck-wheel wheel-three"><i></i></div>
            <div className="truck-shadow"></div>
          </div>

          <div className="visual-caption">
            <span>INDIA</span>
            <div></div>
            <span>WITHOUT LIMITS</span>
          </div>
        </div>

        <div className="hero-bottom">
          <span>01 — TRANSPORTATION REDEFINED</span>
          <a href="#about">
            SCROLL TO EXPLORE <ArrowDown size={15} />
          </a>
          <span>EST. 2026</span>
        </div>
      </section>

      <section className="intro-section" id="about">
        <div className="section-label reveal">
          <span>01 / WHO WE ARE</span>
          <div></div>
        </div>

        <div className="intro-layout">
          <h2 className="intro-heading reveal">
            MORE THAN
            <br />
            <span>TRANSPORT.</span>
            <br />
            A PROMISE.
          </h2>

          <div className="intro-copy reveal">
            <span className="gold-kicker">THE IMPERIAL APPROACH</span>
            <p>
              At Imperial Logistics, we believe transportation is more
              than moving goods from one place to another. It is about
              connecting opportunities, enabling businesses and
              delivering on every commitment.
            </p>
            <a href="#services" className="underlined-link">
              DISCOVER OUR APPROACH <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="stats-section">
          <div className="stat">
            <span className="stat-number" data-value="2026">2026</span>
            <small>YEAR ESTABLISHED</small>
          </div>
          <div className="stat">
            <span className="stat-number">INDIA</span>
            <small>OUR EXPANDING REACH</small>
          </div>
          <div className="stat">
            <span className="stat-number">24/7</span>
            <small>COMMITMENT TO MOVEMENT</small>
          </div>
        </div>
      </section>

      <section className="network-section" id="network">
        <div className="section-label reveal">
          <span>02 / OUR CONNECTIVITY</span>
          <div></div>
        </div>

        <div className="network-heading reveal">
          <div>
            <span className="gold-kicker">ROOTED IN BIHAR. CONNECTED TO INDIA.</span>
            <h2>
              ONE NETWORK.
              <br />
              <span>ENDLESS REACH.</span>
            </h2>
          </div>
          <p>
            From our roots in Bihar to destinations across the nation,
            our vision is to create a connected transportation network
            that moves businesses forward.
          </p>
        </div>

        <div className="india-map">
        <div className="map-grid"></div>
         <div className="map-glow"></div>

          <div className="india-map-data">
          <ImperialNetworkMap />
                </div>

  <div className="map-bottom-label">
    <Globe2 size={15} />
    <span>VISION: PAN-INDIA CONNECTIVITY</span>
  </div>
</div>

        <div className="network-footer">
          <span>FROM BIHAR, FOR INDIA.</span>
          <span>OUR NETWORK IS GROWING <ArrowUpRight size={15} /></span>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-label reveal">
          <span>03 / WHAT WE DO</span>
          <div></div>
        </div>

        <div className="services-heading reveal">
          <span className="gold-kicker">OUR CAPABILITIES</span>
          <h2>
            MOVING WITH
            <br />
            <span>PURPOSE.</span>
          </h2>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card reveal" key={service.number}>
              <div className="service-top">
                <span>{service.number}</span>
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact">
                EXPLORE <ChevronRight size={15} />
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="fleet-section" id="fleet">
        <div className="fleet-visual">
          <div className="fleet-glow"></div>
          <div className="fleet-orbit"></div>
          <Truck className="fleet-icon" strokeWidth={0.8} />
          <span className="fleet-vertical">POWERING MOVEMENT</span>
          <span className="fleet-counter">IL / FLEET</span>
        </div>

        <div className="fleet-copy reveal">
          <span className="gold-kicker">04 / OUR FLEET</span>
          <h2>
            THE RIGHT
            <br />
            VEHICLE.
            <br />
            <span>THE RIGHT</span>
            <br />
            DIRECTION.
          </h2>
          <p>
            A flexible fleet network designed to meet diverse
            transportation requirements, from pickup vehicles to
            larger commercial trucks.
          </p>
          <div className="fleet-types">
            <span>CONTAINER PICKUPS</span>
            <span>OPEN PICKUPS</span>
            <span>COMMERCIAL TRUCKS</span>
          </div>
          <a href="#contact" className="gold-button">
            DISCUSS YOUR REQUIREMENTS <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      <section className="promise-section">
        <div className="section-label reveal">
          <span>05 / THE IMPERIAL STANDARD</span>
          <div></div>
        </div>
        <div className="promise-grid">
          <div className="promise-item reveal">
            <ShieldCheck />
            <h3>RELIABILITY</h3>
            <p>Dependable transportation and professional operations.</p>
          </div>
          <div className="promise-item reveal">
            <Clock3 />
            <h3>COMMITMENT</h3>
            <p>Focused on timely coordination and delivery schedules.</p>
          </div>
          <div className="promise-item reveal">
            <Network />
            <h3>FLEXIBILITY</h3>
            <p>Transportation solutions built around business needs.</p>
          </div>
          <div className="promise-item reveal">
            <Globe2 />
            <h3>CONNECTIVITY</h3>
            <p>An expanding network with a nationwide vision.</p>
          </div>
        </div>
      </section>

      
<section className="contact-section" id="contact">
  <div className="contact-glow"></div>

  <span className="gold-kicker reveal">LET'S MOVE FORWARD</span>

  <h2 className="reveal">
    YOUR BUSINESS.
    <br />
    OUR <span>COMMITMENT.</span>
  </h2>

  <p className="reveal">
    Looking for a dependable transportation partner?
    Let's build something that moves your business forward.
  </p>

  <div className="contact-grid reveal">

    <div className="contact-card">
      <div className="contact-icon">
        <Phone size={23} />
      </div>
      <span className="contact-label">CALL OUR TEAM</span>
      <h3>Let's Talk Business</h3>
      <a href="tel:+918076729063">+91 80767 29063</a>
      <a href="tel:+919113766212">+91 91137 66212</a>
    </div>

    <a
      href="https://wa.me/919113766212"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-card"
    >
      <div className="contact-icon">
        <MessageCircle size={23} />
      </div>
      <span className="contact-label">WHATSAPP</span>
      <h3>Connect Instantly</h3>
      <span>+91 91137 66212</span>
      <span className="contact-action">
        SEND A MESSAGE <ArrowUpRight size={15} />
      </span>
    </a>

    <a
      href="mailto:imperiallogisticsindia@gmail.com"
      className="contact-card"
    >
      <div className="contact-icon">
        <Mail size={23} />
      </div>
      <span className="contact-label">EMAIL US</span>
      <h3>Start a Conversation</h3>
      <span className="contact-email">
         imperiallogisticsindia@gmail.com
      </span>
      <span className="contact-action">
         SEND AN EMAIL <ArrowUpRight size={15} />
      </span>
    </a>

    <a
      href="https://www.google.com/maps/search/?api=1&query=Sarmaspur%2C+Bhagalpur%2C+Bihar+812005%2C+India"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-card"
    >
      <div className="contact-icon">
        <MapPin size={23} />
      </div>
      <span className="contact-label">OUR LOCATION</span>
      <h3>Visit Our Office</h3>
      <span>Sarmaspur, Bhagalpur</span>
      <span>812005, Bihar, India</span>
      <span className="contact-action">
        VIEW LOCATION <ArrowUpRight size={15} />
      </span>
    </a>

  </div>
</section>


      <footer className="footer">
        <div className="footer-top">
          <a href="#home" className="brand">
            <div className="brand-symbol">I</div>
            <div className="brand-text">
              <span>IMPERIAL</span>
              <small>LOGISTICS</small>
            </div>
          </a>
          <p>CONNECTING POSSIBILITIES. MOVING INDIA.</p>
          <a href="#home" className="back-top">
            BACK TO TOP <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 IMPERIAL LOGISTICS. ALL RIGHTS RESERVED.</span>
          <span>ROOTED IN BIHAR. CONNECTED TO INDIA.</span>
        </div>
      </footer>
    </main>
  );
}

export default App;
