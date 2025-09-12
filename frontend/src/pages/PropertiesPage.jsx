import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Slider } from '../components/ui/slider';
import { Separator } from '../components/ui/separator';
import { 
  Search, 
  Filter, 
  MapPin, 
  Users, 
  Star, 
  ChevronRight,
  SlidersHorizontal
} from 'lucide-react';
import { mockProperties, searchProperties } from '../mock';

export const PropertiesPage = () => {
  const [searchParams] = useSearchParams();
  const [filteredProperties, setFilteredProperties] = useState(mockProperties);
  const [filters, setFilters] = useState({
    priceRange: [1000, 6000],
    type: 'all',
    capacity: '',
    search: ''
  });
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    // Apply filters
    let filtered = searchProperties(filters);
    
    if (filters.search) {
      filtered = filtered.filter(property =>
        property.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        property.description.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    
    setFilteredProperties(filtered);
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      priceRange: [1000, 6000],
      type: 'all',
      capacity: '',
      search: ''
    });
  };

  const FilterPanel = ({ className = '' }) => (
    <div className={`space-y-6 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-green-800">Filters</h3>
        <Button variant="ghost" size="sm" onClick={clearFilters} className="text-green-600">
          Clear All
        </Button>
      </div>
      
      <Separator />
      
      {/* Search */}
      <div className="space-y-2">
        <Label className="text-green-800 font-medium">Search Properties</Label>
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-green-500" />
          <Input
            placeholder="Search by name or description..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="pl-10 border-green-200 focus:border-green-500"
          />
        </div>
      </div>
      
      {/* Price Range */}
      <div className="space-y-3">
        <Label className="text-green-800 font-medium">Price Range (per night)</Label>
        <div className="px-3">
          <Slider
            value={filters.priceRange}
            onValueChange={(value) => handleFilterChange('priceRange', value)}
            max={6000}
            min={1000}
            step={100}
            className="w-full"
          />
          <div className="flex justify-between mt-2 text-sm text-green-600">
            <span>₹{filters.priceRange[0]}</span>
            <span>₹{filters.priceRange[1]}</span>
          </div>
        </div>
      </div>
      
      {/* Property Type */}
      <div className="space-y-2">
        <Label className="text-green-800 font-medium">Property Type</Label>
        <Select value={filters.type} onValueChange={(value) => handleFilterChange('type', value)}>
          <SelectTrigger className="border-green-200 focus:border-green-500">
            <SelectValue placeholder="Select type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="cottage">Cottage</SelectItem>
            <SelectItem value="resort">Resort</SelectItem>
            <SelectItem value="homestay">Homestay</SelectItem>
            <SelectItem value="tent">Tent</SelectItem>
            <SelectItem value="farmstay">Farmstay</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      {/* Capacity */}
      <div className="space-y-2">
        <Label className="text-green-800 font-medium">Minimum Guests</Label>
        <Input
          type="number"
          placeholder="Number of guests"
          value={filters.capacity}
          onChange={(e) => handleFilterChange('capacity', e.target.value)}
          className="border-green-200 focus:border-green-500"
          min="1"
          max="10"
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-green-50/30">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
            Properties in Vattavada
          </h1>
          <p className="text-green-600 mb-6">
            Discover {filteredProperties.length} amazing stays in Kerala's pristine hill station
          </p>
          
          {/* Mobile Filter Toggle */}
          <div className="md:hidden mb-6">
            <Button
              variant="outline"
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="border-green-600 text-green-600"
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Filters */}
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <Card className="border-green-100">
                <CardContent className="p-6">
                  <FilterPanel />
                </CardContent>
              </Card>
            </div>
          </div>
          
          {/* Mobile Filters */}
          {showMobileFilters && (
            <div className="lg:hidden col-span-1 mb-6">
              <Card className="border-green-100">
                <CardContent className="p-6">
                  <FilterPanel />
                </CardContent>
              </Card>
            </div>
          )}

          {/* Properties Grid */}
          <div className="lg:col-span-3">
            {filteredProperties.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-green-600 text-lg mb-4">No properties found matching your criteria</p>
                <Button onClick={clearFilters} className="bg-green-600 hover:bg-green-700 text-white">
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <Card key={property.id} className="group hover:shadow-xl transition-all duration-300 border-green-100 hover:border-green-200">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <Badge className="absolute top-3 left-3 bg-green-600 text-white">
                        {property.type}
                      </Badge>
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur rounded-full p-2">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{property.rating}</span>
                        </div>
                      </div>
                    </div>
                    
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg text-green-800 group-hover:text-green-600 transition-colors line-clamp-2">
                        {property.title}
                      </CardTitle>
                      <CardDescription className="flex items-center space-x-4 text-green-600">
                        <span className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>{property.capacity}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span className="truncate">{property.location}</span>
                        </span>
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="pt-0">
                      <p className="text-green-700 text-sm mb-4 line-clamp-2">
                        {property.description}
                      </p>
                      
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-xl font-bold text-green-800">
                          ₹{property.price.toLocaleString()}
                          <span className="text-sm font-normal text-green-600">/night</span>
                        </div>
                        <span className="text-sm text-green-600">
                          {property.reviews} reviews
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mb-4">
                        {property.amenities.slice(0, 2).map((amenity, index) => (
                          <Badge key={index} variant="secondary" className="text-xs bg-green-50 text-green-700">
                            {amenity}
                          </Badge>
                        ))}
                        {property.amenities.length > 2 && (
                          <Badge variant="secondary" className="text-xs bg-green-50 text-green-700">
                            +{property.amenities.length - 2}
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
};