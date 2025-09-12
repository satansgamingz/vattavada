import React from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { 
  Clock, 
  Users, 
  MessageCircle, 
  Phone, 
  TreePine, 
  Mountain, 
  Compass,
  Camera,
  Utensils,
  Sunrise
} from 'lucide-react';
import { mockExperiences, whatsappNumber } from '../mock';

export const ExperiencesPage = () => {
  const handleWhatsApp = (experienceTitle) => {
    const message = `Hi! I'm interested in the ${experienceTitle} experience. Can you provide more details?`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const additionalExperiences = [
    {
      id: 4,
      title: "Sunrise Trekking",
      price: 1200,
      duration: "5 hours",
      description: "Early morning trek to catch the spectacular sunrise over the Western Ghats",
      image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&h=400&fit=crop",
      highlights: ["Professional guide", "Light breakfast", "Photography spots", "Small groups"]
    },
    {
      id: 5,
      title: "Spice Plantation Walk",
      price: 400,
      duration: "2 hours",
      description: "Guided walk through organic spice plantations with tastings",
      image: "https://images.unsplash.com/photo-1596040226097-b5cde5d72421?w=600&h=400&fit=crop",
      highlights: ["Organic spices", "Local guide", "Tasting session", "Take home samples"]
    },
    {
      id: 6,
      title: "Village Cultural Tour",
      price: 800,
      duration: "4 hours",
      description: "Immerse yourself in local culture and traditional Kerala lifestyle",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
      highlights: ["Village interactions", "Traditional crafts", "Local cuisine", "Cultural insights"]
    }
  ];

  const allExperiences = [...mockExperiences, ...additionalExperiences];

  return (
    <div className="min-h-screen bg-green-50/30">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
            Vattavada Experiences
          </h1>
          <p className="text-green-600 max-w-2xl mx-auto text-lg">
            Create unforgettable memories with our curated experiences in Kerala's pristine hill station. 
            From adventure activities to cultural immersions, discover the authentic beauty of Vattavada.
          </p>
        </div>

        {/* Experiences Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {allExperiences.map((experience) => (
            <Card key={experience.id} className="group hover:shadow-xl transition-all duration-300 border-green-100 hover:border-green-200">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={experience.image}
                  alt={experience.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-3 left-3 bg-green-600 text-white">
                  {experience.duration}
                </Badge>
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl text-green-800 group-hover:text-green-600 transition-colors">
                  {experience.title}
                </CardTitle>
                <CardDescription className="text-green-600">
                  {experience.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                {experience.highlights && (
                  <div className="mb-4">
                    <h4 className="font-medium text-green-800 mb-2">Highlights:</h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      {experience.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <div className="flex items-center justify-between mb-4">
                  <div className="text-2xl font-bold text-green-800">
                    ₹{experience.price}
                    <span className="text-sm font-normal text-green-600">/person</span>
                  </div>
                  <div className="flex items-center space-x-1 text-green-600">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">{experience.duration}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Button
                    onClick={() => handleWhatsApp(experience.title)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Book via WhatsApp
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full border-green-600 text-green-600 hover:bg-green-50"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call for Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-green-100">
          <h2 className="text-2xl font-bold text-green-800 text-center mb-8">
            Why Choose Our Experiences?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <TreePine className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-green-800 mb-2">Local Guides</h3>
              <p className="text-green-600 text-sm">Experienced local guides with deep knowledge of the area</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-green-800 mb-2">Small Groups</h3>
              <p className="text-green-600 text-sm">Intimate group sizes for personalized experiences</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Camera className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-green-800 mb-2">Photo Opportunities</h3>
              <p className="text-green-600 text-sm">Capture stunning moments at the best locations</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Utensils className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-green-800 mb-2">Local Cuisine</h3>
              <p className="text-green-600 text-sm">Taste authentic Kerala flavors during your experience</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">Ready for an Adventure?</h2>
          <p className="text-green-100 mb-6 max-w-2xl mx-auto">
            Book your Vattavada experience today and create memories that will last a lifetime. 
            Our team is ready to help you plan the perfect adventure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => handleWhatsApp("multiple experiences")}
              className="bg-white text-green-600 hover:bg-green-50"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              WhatsApp Us
            </Button>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              <Phone className="h-4 w-4 mr-2" />
              Call Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};