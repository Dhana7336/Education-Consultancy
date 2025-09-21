import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ServiceCard from './components/ServiceCard'
import CountryCard from './components/CountryCard'
import Testimonial from './components/Testimonial'
import Footer from './components/Footer'

function App() {
  const services = [
    {
      title: "Admission Guidance",
      description: "Expert assistance in selecting the right university and program for your goals."
    },
    {
      title: "Visa Assistance",
      description: "Comprehensive support for visa applications and documentation."
    },
    {
      title: "Scholarship Help",
      description: "Guidance in finding and applying for scholarships and financial aid."
    }
  ];

  const countries = ["USA", "UK", "Canada", "Australia", "Germany", "France"];

  const testimonials = [
    {
      name: "Sarah Johnson",
      text: "EduConsultancy made my dream of studying in the UK a reality. Their guidance was invaluable throughout the entire process."
    },
    {
      name: "Michael Chen",
      text: "The team helped me secure a scholarship I didn't even know I qualified for. Highly recommended!"
    },
    {
      name: "Priya Sharma",
      text: "From application to visa approval, everything was handled professionally. I'm now studying at my dream university!"
    }
  ];

  return (
    <div className="App">
      <Navbar />
      <Hero />
      
      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard 
                key={index}
                title={service.title} 
                description={service.description} 
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Countries Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Popular Destinations</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {countries.map((country, index) => (
              <CountryCard key={index} country={country} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">What Our Students Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Testimonial 
                key={index}
                name={testimonial.name} 
                text={testimonial.text} 
              />
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

export default App;