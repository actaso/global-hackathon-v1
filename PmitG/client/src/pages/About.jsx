import React from 'react'
import { History, Heart, Award, Users } from 'lucide-react'

const About = () => {
  const milestones = [
    {
      year: "1952",
      title: "The Beginning",
      description: "Founded by grandmother Helga in her small kitchen in Bavaria"
    },
    {
      year: "1978",
      title: "The Signature Fork",
      description: "Introduced our iconic silver fork that became our trademark"
    },
    {
      year: "1995",
      title: "International Recognition",
      description: "Won the European Dessert Excellence Award"
    },
    {
      year: "2010",
      title: "Digital Age",
      description: "Launched our online presence to serve customers worldwide"
    },
    {
      year: "2024",
      title: "Global Expansion",
      description: "Now serving premium puddings to customers across the globe"
    }
  ]

  const values = [
    {
      icon: <Heart className="h-8 w-8 text-pudding-500" />,
      title: "Passion",
      description: "Every pudding is made with love and dedication to excellence"
    },
    {
      icon: <Award className="h-8 w-8 text-pudding-500" />,
      title: "Quality",
      description: "We use only the finest ingredients sourced from trusted suppliers"
    },
    {
      icon: <Users className="h-8 w-8 text-pudding-500" />,
      title: "Community",
      description: "Building connections through the shared joy of exceptional desserts"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="gradient-bg py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Story
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            For over 70 years, PuddingmitGabel has been crafting extraordinary dessert experiences, 
            turning simple puddings into moments of pure joy and connection.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <History className="h-8 w-8 text-pudding-500 mr-3" />
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  A Legacy of Excellence
                </h2>
              </div>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  It all started in 1952 when our founder, grandmother Helga, began making puddings 
                  in her small Bavarian kitchen. What made her puddings special wasn't just the 
                  secret family recipes, but the care and attention she put into every single serving.
                </p>
                <p>
                  The iconic "Gabel" (fork) became our signature when Helga realized that the right 
                  utensil could transform the entire pudding experience. She commissioned a local 
                  silversmith to create the perfect fork – one that would complement the texture 
                  and enhance the enjoyment of each bite.
                </p>
                <p>
                  Today, we honor Helga's legacy by maintaining the same commitment to quality, 
                  craftsmanship, and the belief that a great dessert should be an experience, 
                  not just a treat.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-pudding-100 to-pudding-200 rounded-xl p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4">🍮</div>
                <p className="text-pudding-800 font-medium">
                  "Every pudding tells a story"
                </p>
                <p className="text-pudding-600 text-sm mt-2">
                  - Grandmother Helga
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Our Journey
          </h2>
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-2xl font-bold text-pudding-600">
                    {milestone.year}
                  </span>
                </div>
                <div className="flex-shrink-0 w-4 h-4 bg-pudding-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-gray-600">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Our Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6">
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-pudding-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Become Part of Our Story
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Join the thousands of pudding lovers who have made PuddingmitGabel part of their family traditions.
          </p>
          <a
            href="/menu"
            className="btn btn-primary text-lg"
          >
            Taste Our Legacy
          </a>
        </div>
      </section>
    </div>
  )
}

export default About
