import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Calendar } from '../components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { 
  Search, 
  MapPin, 
  Users, 
  Star, 
  Shield, 
  Phone, 
  TreePine, 
  Mountain, 
  Tent, 
  Home,
  CalendarDays,
  ChevronRight,
  Wifi,
  Car,
  Coffee,
  Campfire
} from 'lucide-react';
import { mockProperties, mockTestimonials } from '../mock';
import { format } from 'date-fns';

export const HomePage = () => {
  const [checkInDate, setCheckInDate] = useState();
  const [checkOutDate, setCheckOutDate] = useState();
  const [guests, setGuests] = useState(2);

  const featuredProperties = mockProperties.filter(property => property.featured);

  const handleSearch = () => {
    // Navigate to properties page with search params
    const searchParams = new URLSearchParams();
    if (checkInDate) searchParams.set('checkin', format(checkInDate, 'yyyy-MM-dd'));
    if (checkOutDate) searchParams.set('checkout', format(checkOutDate, 'yyyy-MM-dd'));
    if (guests) searchParams.set('guests', guests.toString());
    
    window.location.href = `/properties?${searchParams.toString()}`;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] bg-gradient-to-br from-green-900 via-green-800 to-emerald-800 overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=1920&h=1080&fit=crop')`
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/60 via-green-800/40 to-emerald-800/60"></div>
        
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Discover
              <span className="block text-emerald-300">Vattavada</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 text-green-100 leading-relaxed">
              Experience the pristine beauty of Kerala's highest hill station. From cozy cottages to luxury resorts, find your perfect mountain retreat.
            </p>
            
            {/* Search Bar */}
            <div className="bg-white/95 backdrop-blur rounded-2xl p-6 shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label className="text-green-800 font-medium">Destination</Label>
                  <div className="flex items-center space-x-2 p-3 bg-green-50 rounded-lg">
                    <MapPin className="h-4 w-4 text-green-600" />
                    <span className="text-green-800 font-medium">Vattavada</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label className="text-green-800 font-medium">Check-in</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal">
                        <CalendarDays className="h-4 w-4 mr-2 text-green-600" />
                        {checkInDate ? format(checkInDate, 'MMM dd') : 'Select date'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={checkInDate}
                        onSelect={setCheckInDate}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                
                <div className="space-y-2">
                  <Label className="text-green-800 font-medium">Check-out</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal">
                        <CalendarDays className="h-4 w-4 mr-2 text-green-600" />
                        {checkOutDate ? format(checkOutDate, 'MMM dd') : 'Select date'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={checkOutDate}
                        onSelect={setCheckOutDate}
                        disabled={(date) => date < new Date() || (checkInDate && date <= checkInDate)}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                
                <div className="space-y-2">
                  <Label className="text-green-800 font-medium">Guests</Label>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-green-600" />
                    <Input
                      type="number"
                      min="1"
                      max="10"
                      value={guests}
                      onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
                      className="border-green-200 focus:border-green-500"
                    />
                  </div>
                </div>
              </div>
              
              <Button 
                onClick={handleSearch}
                className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 text-lg font-medium"
              >
                <Search className="h-5 w-5 mr-2" />
                Search Properties
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
              Featured Properties
            </h2>
            <p className="text-green-600 max-w-2xl mx-auto">
              Handpicked accommodations that offer the best of Vattavada's natural beauty and comfort
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <Card key={property.id} className="group hover:shadow-xl transition-all duration-300 border-green-100 hover:border-green-200">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-4 left-4 bg-green-600 text-white">
                    {property.type}
                  </Badge>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-full p-2">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{property.rating}</span>
                    </div>
                  </div>
                </div>
                
                <CardHeader className="pb-3">
                  <CardTitle className="text-xl text-green-800 group-hover:text-green-600 transition-colors">
                    {property.title}
                  </CardTitle>
                  <CardDescription className="flex items-center space-x-4 text-green-600">
                    <span className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{property.capacity}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{property.location}</span>
                    </span>
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-2xl font-bold text-green-800">
                      ₹{property.price.toLocaleString()}
                      <span className="text-sm font-normal text-green-600">/night</span>
                    </div>
                    <span className="text-sm text-green-600">
                      {property.reviews} reviews
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {property.amenities.slice(0, 3).map((amenity, index) => (
                      <Badge key={index} variant="secondary" className="text-xs bg-green-50 text-green-700">
                        {amenity}
                      </Badge>
                    ))}
                    {property.amenities.length > 3 && (
                      <Badge variant="secondary" className="text-xs bg-green-50 text-green-700">
                        +{property.amenities.length - 3} more
                      </Badge>
                    )}
                  </div>
                  
                  <Link to={`/property/${property.id}`}>
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white group">
                      View Details
                      <ChevronRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/properties">
              <Button size="lg" variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                View All Properties
                <ChevronRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Book With Us */}
      <section className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
              Why Choose VattavadaBooking?
            </h2>
            <p className="text-green-600 max-w-2xl mx-auto">
              Your trusted partner for authentic Vattavada experiences with local expertise and verified stays
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-700 transition-colors">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-green-800 mb-2">Safe & Verified</h3>
              <p className="text-green-600">All properties are personally verified for safety and quality standards</p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-700 transition-colors">
                <TreePine className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-green-800 mb-2">Local Expertise</h3>
              <p className="text-green-600">Deep local knowledge to help you discover hidden gems and experiences</p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-700 transition-colors">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-green-800 mb-2">24/7 Support</h3>
              <p className="text-green-600">Round-the-clock assistance for all your travel needs and queries</p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-700 transition-colors">
                <Mountain className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-green-800 mb-2">Best Locations</h3>
              <p className="text-green-600">Handpicked properties in the most scenic and accessible locations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
              What Our Guests Say
            </h2>
            <p className="text-green-600 max-w-2xl mx-auto">
              Real experiences from travelers who discovered the magic of Vattavada with us
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mockTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-green-100 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-green-800 mb-4 italic">"{testimonial.text}"</p>
                  <div className="flex items-center space-x-3">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-green-800">{testimonial.name}</p>
                      <p className="text-sm text-green-600">{testimonial.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};