import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Search, Calendar, Phone, Home, Bed, DollarSign, MapPin } from "lucide-react";

export default function Component() {
  // Sample data - replace with actual data
  const availableHouses = 12;
  const totalRooms = 48;
  const clientName = "Sarah Johnson";
  const companyName = "Coastal Rentals";

  const sampleHouses = [
    {
      id: "CR-001",
      name: "Oceanview Villa",
      rooms: 4,
      pricePerNight: 25000,
      location: "Beachfront District",
      available: true,
    },
    {
      id: "CR-002",
      name: "Mountain Retreat",
      rooms: 3,
      pricePerNight: 18000,
      location: "Highland Area",
      available: true,
    },
    {
      id: "CR-003",
      name: "City Center Loft",
      rooms: 2,
      pricePerNight: 12000,
      location: "Downtown",
      available: true,
    },
    {
      id: "CR-004",
      name: "Garden House",
      rooms: 5,
      pricePerNight: 30000,
      location: "Suburban Gardens",
      available: true,
    },
  ];

  // Helper function to format amounts in Kenyan Shillings
  function formatKES(amount: number): string {
    return `KES ${amount.toLocaleString()}`;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="text-center space-y-4 pt-8">
          <h1 className="text-4xl font-bold text-gray-900">
            Welcome to {companyName} Rental 
          </h1>
          <p className="text-xl text-gray-600">Hello {clientName},</p>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            We currently have{" "}
            <span className="font-semibold text-blue-600">{availableHouses} houses</span> available
            for rent. Each house offers a varying number of rooms to suit your needs.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-white/80 backdrop-blur-sm border-blue-200">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl text-blue-700">
                <Home className="w-8 h-8" />
                Available Houses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-center text-blue-600">{availableHouses}</div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-green-200">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl text-green-700">
                <Bed className="w-8 h-8" />
                Total Available Rooms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-center text-green-600">{totalRooms}</div>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action Buttons */}
        <Card className="bg-white/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-center text-2xl">
              Explore our listings and book your ideal rental home today!
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <Button size="lg" className="h-16 text-lg bg-blue-600 hover:bg-blue-700">
                <Search className="w-6 h-6 mr-2" />
                View Available Houses
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-16 text-lg border-green-600 text-green-700 hover:bg-green-50"
              >
                <Calendar className="w-6 h-6 mr-2" />
                Check Availability Calendar
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-16 text-lg border-purple-600 text-purple-700 hover:bg-purple-50"
              >
                <Phone className="w-6 h-6 mr-2" />
                Contact Us for Help
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Featured Properties */}
        <Card className="bg-white/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-2xl">Featured Available Properties</CardTitle>
            <CardDescription>
              Here are some of our most popular rental homes currently available
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {sampleHouses.map((house) => (
                <Card
                  key={house.id}
                  className="border-gray-200 hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{house.name}</CardTitle>
                        <CardDescription className="flex items-center gap-1 mt-1">
                          <MapPin className="w-4 h-4" />
                          {house.location}
                        </CardDescription>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        ID: {house.id}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Bed className="w-5 h-5 text-gray-600" />
                        <span className="font-medium">{house.rooms} Rooms</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-gray-600" />
                        <span className="font-bold text-lg">
                          {formatKES(house.pricePerNight)}/night
                        </span>
                      </div>
                    </div>
                    <Separator />
                    <div className="flex justify-between items-center">
                      <Badge className="bg-green-100 text-green-800 border-green-300">
                        Available Now
                      </Badge>
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="bg-white/90 backdrop-blur-sm border-gray-200">
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <p className="text-gray-600">
                Need assistance? Our team is here to help you find the perfect rental home.
              </p>
              <div className="flex justify-center items-center gap-4 text-sm text-gray-500">
                <span>Email: rentals@{companyName.toLowerCase().replace(/\s+/g, "")}.com</span>
                <span>Phone: (555) 123-4567</span>
                <span>Hours: Available 24/7</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}