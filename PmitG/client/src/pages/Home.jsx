import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Star, Users, Award } from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: <Star className="h-8 w-8 text-pudding-500" />,
      title: "Premium Quality",
      description: "Made with the finest ingredients and traditional recipes"
    },
    {
      icon: <Users className="h-8 w-8 text-pudding-500" />,
      title: "Family Tradition",
      description: "Passed down through generations of pudding masters"
    },
    {
      icon: <Award className="h-8 w-8 text-pudding-500" />,
      title: "Award Winning",
      description: "Recognized by culinary experts worldwide"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <div className="text-8xl mb-4">🍮</div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              PuddingmitGabel
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
              Experience the finest puddings in the world, served with our signature forks. 
              A culinary journey that transforms simple dessert into an extraordinary experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/menu"
                className="btn btn-primary text-lg inline-flex items-center justify-center"
              >
                Explore Menu
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/about"
                className="btn btn-secondary text-lg"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Why Choose PuddingmitGabel?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-pudding-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Experience the Magic?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Join thousands of satisfied customers who have discovered the perfect pudding experience.
          </p>
          <Link
            to="/menu"
            className="btn btn-primary text-lg inline-flex items-center"
          >
            Order Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            What Our Customers Say
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card p-6">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "The most incredible pudding I've ever tasted. The presentation with the fork is genius!"
              </p>
              <p className="font-semibold text-gray-900">- Sarah M.</p>
            </div>
            
            <div className="card p-6">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "A family tradition that never disappoints. The quality is unmatched."
              </p>
              <p className="font-semibold text-gray-900">- James L.</p>
            </div>
            
            <div className="card p-6">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "Every bite is a journey. PuddingmitGabel has set the standard for desserts."
              </p>
              <p className="font-semibold text-gray-900">- Maria R.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
