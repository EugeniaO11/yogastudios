import React, { useState, useEffect } from 'react';
// Type definitions
interface Teacher {
  id: number;
  name: string;
  specialties: string[];
  experience: string;
  location: string;
  rating: number;
  hourlyRate: string;
  bio: string;
  certifications: string[];
  availability: string[];
}

interface Studio {
  id: number;
  name: string;
  location: string;
  type: string;
  size: string;
  seeking: string[];
  rate: string;
  contact: string;
  description: string;
  requirements: string[];
}
import { User, MapPin, Star, Calendar, Mail, Phone, Search, Filter, Plus, Building, Users, Award, Clock } from 'lucide-react';

const YogaConnect = () => {
  const [currentView, setCurrentView] = useState<string>('home');
  const [userType, setUserType] = useState<string | null>(null);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [studios, setStudios] = useState<Studio[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [locationFilter, setLocationFilter] = useState<string>('');
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [selectedStudio, setSelectedStudio] = useState<Studio | null>(null);

  // Sample data
  useEffect(() => {
    setTeachers([
      {
        id: 1,
        name: "Sarah Chen",
        specialties: ["Vinyasa", "Yin Yoga", "Meditation"],
        experience: "5 years",
        location: "New York, NY",
        rating: 4.9,
        hourlyRate: "$75-100",
        bio: "Certified yoga instructor with expertise in mindfulness and therapeutic yoga.",
        certifications: ["RYT-500", "Yin Yoga Certified"],
        availability: ["Mon-Wed", "Weekends"]
      },
      {
        id: 2,
        name: "Marcus Rodriguez",
        specialties: ["Ashtanga", "Power Yoga", "Breathwork"],
        experience: "8 years",
        location: "Los Angeles, CA",
        rating: 4.8,
        hourlyRate: "$80-120",
        bio: "Dynamic instructor specializing in strength-building practices.",
        certifications: ["RYT-500", "Ashtanga Certified"],
        availability: ["Tue-Thu", "Evenings"]
      },
      {
        id: 3,
        name: "Emma Thompson",
        specialties: ["Hatha", "Prenatal", "Restorative"],
        experience: "6 years",
        location: "Austin, TX",
        rating: 4.9,
        hourlyRate: "$60-85",
        bio: "Gentle approach focusing on accessibility and healing.",
        certifications: ["RYT-200", "Prenatal Certified"],
        availability: ["Mon-Fri", "Mornings"]
      }
    ]);

    setStudios([
      {
        id: 1,
        name: "Zen Flow Studio",
        location: "New York, NY",
        type: "Boutique Studio",
        size: "2 studios, 30 students max",
        seeking: ["Vinyasa", "Yin Yoga"],
        rate: "$50-75/class",
        contact: "info@zenflow.com",
        description: "Modern studio in Manhattan seeking experienced instructors.",
        requirements: ["RYT-200 minimum", "2+ years experience"]
      },
      {
        id: 2,
        name: "Power Yoga Collective",
        location: "Los Angeles, CA",
        type: "Fitness-focused",
        size: "3 studios, 50 students max",
        seeking: ["Power Yoga", "Ashtanga", "HIIT Yoga"],
        rate: "$60-90/class",
        contact: "hiring@poweryogacollective.com",
        description: "High-energy studio looking for dynamic instructors.",
        requirements: ["RYT-500 preferred", "Power yoga experience"]
      },
      {
        id: 3,
        name: "Peaceful Mind Wellness",
        location: "Austin, TX",
        type: "Wellness Center",
        size: "1 studio, 20 students max",
        seeking: ["Hatha", "Restorative", "Meditation"],
        rate: "$45-65/class",
        contact: "contact@peacefulmind.com",
        description: "Holistic wellness center seeking gentle yoga instructors.",
        requirements: ["RYT-200 minimum", "Trauma-informed training preferred"]
      }
    ]);
  }, []);

  const TeacherRegistrationForm = () => {
    const [formData, setFormData] = useState<Omit<Teacher, 'id' | 'rating'> & { email: string; phone: string }>({
      name: '',
      specialties: [],
      experience: '',
      location: '',
      hourlyRate: '',
      bio: '',
      certifications: [],
      availability: [],
      email: '',
      phone: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      const newTeacher = { ...formData, id: teachers.length + 1, rating: 5.0 };
      setTeachers([...teachers, newTeacher]);
      setCurrentView('teachers');
    };

    return (
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Join as a Yoga Teacher</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
            <input
              type="text"
              placeholder="Location (City, State)"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Years of Experience"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              value={formData.experience}
              onChange={(e) => setFormData({...formData, experience: e.target.value})}
            />
            <input
              type="text"
              placeholder="Hourly Rate (e.g., $50-75)"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              value={formData.hourlyRate}
              onChange={(e) => setFormData({...formData, hourlyRate: e.target.value})}
            />
          </div>

          <input
            type="text"
            placeholder="Yoga Specialties (e.g., Vinyasa, Hatha, Yin)"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            value={formData.specialties.join(', ')}
            onChange={(e) => setFormData({...formData, specialties: e.target.value.split(', ')})}
          />

          <input
            type="text"
            placeholder="Certifications (e.g., RYT-200, RYT-500)"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            value={formData.certifications.join(', ')}
            onChange={(e) => setFormData({...formData, certifications: e.target.value.split(', ')})}
          />

          <textarea
            placeholder="Tell us about your teaching style and experience..."
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            value={formData.bio}
            onChange={(e) => setFormData({...formData, bio: e.target.value})}
          ></textarea>

          <input
            type="text"
            placeholder="Availability (e.g., Mon-Wed, Weekends)"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
            value={formData.availability.join(', ')}
            onChange={(e) => setFormData({...formData, availability: e.target.value.split(', ')})}
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all"
          >
            Create Teacher Profile
          </button>
        </form>
      </div>
    );
  };

  const StudioRegistrationForm = () => {
    const [formData, setFormData] = useState<Omit<Studio, 'id' | 'contact'> & { email: string; phone: string }>({
      name: '',
      email: '',
      phone: '',
      location: '',
      type: '',
      size: '',
      seeking: [],
      rate: '',
      description: '',
      requirements: []
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      const newStudio = { ...formData, id: studios.length + 1, contact: formData.email };
      setStudios([...studios, newStudio]);
      setCurrentView('studios');
    };

    return (
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Register Your Studio</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Studio Name"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
            <input
              type="email"
              placeholder="Contact Email"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
            <input
              type="text"
              placeholder="Location (City, State)"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
              required
            >
              <option value="">Studio Type</option>
              <option value="Boutique Studio">Boutique Studio</option>
              <option value="Fitness-focused">Fitness-focused</option>
              <option value="Wellness Center">Wellness Center</option>
              <option value="Hot Yoga">Hot Yoga</option>
              <option value="Community Center">Community Center</option>
            </select>
            <input
              type="text"
              placeholder="Studio Size (e.g., 2 rooms, 30 students)"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={formData.size}
              onChange={(e) => setFormData({...formData, size: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Seeking Instructors For (e.g., Vinyasa, Hatha)"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={formData.seeking.join(', ')}
              onChange={(e) => setFormData({...formData, seeking: e.target.value.split(', ')})}
            />
            <input
              type="text"
              placeholder="Rate per Class (e.g., $50-75)"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={formData.rate}
              onChange={(e) => setFormData({...formData, rate: e.target.value})}
            />
          </div>

          <textarea
            placeholder="Describe your studio and what you're looking for in instructors..."
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
          ></textarea>

          <input
            type="text"
            placeholder="Requirements (e.g., RYT-200, 2+ years experience)"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            value={formData.requirements.join(', ')}
            onChange={(e) => setFormData({...formData, requirements: e.target.value.split(', ')})}
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-teal-700 transition-all"
          >
            Register Studio
          </button>
        </form>
      </div>
    );
  };

  const TeacherCard: React.FC<{ teacher: Teacher }> = ({ teacher }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">{teacher.name}</h3>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">{teacher.location}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-500 fill-current" />
          <span className="text-sm font-semibold">{teacher.rating}</span>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <h4 className="font-semibold text-gray-700 mb-2">Specialties</h4>
          <div className="flex flex-wrap gap-2">
            {teacher.specialties.map((specialty, index) => (
              <span key={index} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                {specialty}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-500">Experience:</span>
            <p className="font-semibold">{teacher.experience}</p>
          </div>
          <div>
            <span className="text-gray-500">Rate:</span>
            <p className="font-semibold">{teacher.hourlyRate}</p>
          </div>
        </div>

        {teacher.bio && (
          <p className="text-gray-600 text-sm">{teacher.bio}</p>
        )}

        <div className="flex justify-between items-center pt-4">
          <button
            onClick={() => setSelectedTeacher(teacher)}
            className="text-purple-600 hover:text-purple-700 font-semibold"
          >
            View Full Profile
          </button>
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
            Contact Teacher
          </button>
        </div>
      </div>
    </div>
  );

  const StudioCard: React.FC<{ studio: Studio }> = ({ studio }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center">
            <Building className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">{studio.name}</h3>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">{studio.location}</span>
            </div>
          </div>
        </div>
        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
          {studio.type}
        </span>
      </div>

      <div className="space-y-3">
        <div>
          <h4 className="font-semibold text-gray-700 mb-2">Seeking Instructors For</h4>
          <div className="flex flex-wrap gap-2">
            {studio.seeking.map((style, index) => (
              <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                {style}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-500">Size:</span>
            <p className="font-semibold">{studio.size}</p>
          </div>
          <div>
            <span className="text-gray-500">Rate:</span>
            <p className="font-semibold">{studio.rate}</p>
          </div>
        </div>

        <p className="text-gray-600 text-sm">{studio.description}</p>

        <div className="flex justify-between items-center pt-4">
          <button
            onClick={() => setSelectedStudio(studio)}
            className="text-blue-600 hover:text-blue-700 font-semibold"
          >
            View Details
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );

  const filteredTeachers = teachers.filter(teacher => 
    teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (locationFilter && teacher.location.toLowerCase().includes(locationFilter.toLowerCase()))
  );

  const filteredStudios = studios.filter(studio => 
    studio.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    studio.seeking.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (locationFilter && studio.location.toLowerCase().includes(locationFilter.toLowerCase()))
  );

  if (currentView === 'teacher-signup') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-8">
        <div className="container mx-auto px-4">
          <button
            onClick={() => setCurrentView('home')}
            className="mb-6 text-purple-600 hover:text-purple-700 font-semibold"
          >
            ← Back to Home
          </button>
          <TeacherRegistrationForm />
        </div>
      </div>
    );
  }

  if (currentView === 'studio-signup') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 py-8">
        <div className="container mx-auto px-4">
          <button
            onClick={() => setCurrentView('home')}
            className="mb-6 text-blue-600 hover:text-blue-700 font-semibold"
          >
            ← Back to Home
          </button>
          <StudioRegistrationForm />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div 
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setCurrentView('home')}
            >
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                YogaConnect
              </h1>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <button
                onClick={() => setCurrentView('teachers')}
                className={`font-semibold transition-colors ${currentView === 'teachers' ? 'text-purple-600' : 'text-gray-600 hover:text-purple-600'}`}
              >
                Find Teachers
              </button>
              <button
                onClick={() => setCurrentView('studios')}
                className={`font-semibold transition-colors ${currentView === 'studios' ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
              >
                Find Studios
              </button>
              <button
                onClick={() => setCurrentView('teacher-signup')}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all"
              >
                Join as Teacher
              </button>
              <button
                onClick={() => setCurrentView('studio-signup')}
                className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-teal-700 transition-all"
              >
                Register Studio
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {currentView === 'home' && (
          <div>
            {/* Hero Section */}
            <section className="text-center py-16 mb-16">
              <h2 className="text-5xl font-bold text-gray-800 mb-6">
                Connect Yoga Teachers with
                <span className="block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Perfect Studio Opportunities
                </span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                The premier platform for yoga professionals to find meaningful connections, 
                expand their practice, and grow their careers in the yoga community.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setCurrentView('teacher-signup')}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
                >
                  <User className="w-5 h-5 inline mr-2" />
                  I'm a Teacher
                </button>
                <button
                  onClick={() => setCurrentView('studio-signup')}
                  className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-teal-700 transition-all shadow-lg"
                >
                  <Building className="w-5 h-5 inline mr-2" />
                  I'm a Studio
                </button>
              </div>
            </section>

            {/* Features */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Smart Matching</h3>
                <p className="text-gray-600">Advanced algorithms match teachers with studios based on style, location, and preferences.</p>
              </div>
              <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Verified Profiles</h3>
                <p className="text-gray-600">All teachers and studios are verified with certifications and references.</p>
              </div>
              <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Flexible Scheduling</h3>
                <p className="text-gray-600">Easy scheduling tools and availability management for seamless coordination.</p>
              </div>
            </section>

            {/* Quick Preview */}
            <section>
              <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">Discover Our Community</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-semibold text-purple-600 mb-4 flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Featured Teachers
                  </h4>
                  <div className="space-y-4">
                    {teachers.slice(0, 2).map(teacher => (
                      <TeacherCard key={teacher.id} teacher={teacher} />
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
                    <Building className="w-5 h-5" />
                    Featured Studios
                  </h4>
                  <div className="space-y-4">
                    {studios.slice(0, 2).map(studio => (
                      <StudioCard key={studio.id} studio={studio} />
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {currentView === 'teachers' && (
          <div>
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search teachers by name or specialty..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="relative">
                <MapPin className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Filter by location..."
                  className="w-full md:w-64 pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800">Available Yoga Teachers</h2>
              <span className="text-gray-600">{filteredTeachers.length} teachers found</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTeachers.map(teacher => (
                <TeacherCard key={teacher.id} teacher={teacher} />
              ))}
            </div>
          </div>
        )}

        {currentView === 'studios' && (
          <div>
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search studios by name or yoga style..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="relative">
                <MapPin className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Filter by location..."
                  className="w-full md:w-64 pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800">Studios Seeking Instructors</h2>
              <span className="text-gray-600">{filteredStudios.length} opportunities found</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStudios.map(studio => (
                <StudioCard key={studio.id} studio={studio} />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Teacher Profile Modal */}
      {selectedTeacher && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{selectedTeacher.name}</h2>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{selectedTeacher.location}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="font-semibold">{selectedTeacher.rating}</span>
                      <span className="text-gray-500">rating</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedTeacher(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">About</h3>
                  <p className="text-gray-600">{selectedTeacher.bio}</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Experience</h3>
                    <p className="text-gray-600">{selectedTeacher.experience}</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Hourly Rate</h3>
                    <p className="text-gray-600">{selectedTeacher.hourlyRate}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Specialties</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedTeacher.specialties.map((specialty, index) => (
                      <span key={index} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Certifications</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedTeacher.certifications.map((cert, index) => (
                      <span key={index} className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Availability</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedTeacher.availability.map((time, index) => (
                      <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                        {time}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all">
                    <Mail className="w-5 h-5 inline mr-2" />
                    Send Message
                  </button>
                  <button className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all">
                    <Calendar className="w-5 h-5 inline mr-2" />
                    Schedule Interview
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Studio Profile Modal */}
      {selectedStudio && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center">
                    <Building className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{selectedStudio.name}</h2>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{selectedStudio.location}</span>
                    </div>
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm mt-2 inline-block">
                      {selectedStudio.type}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedStudio(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">About Our Studio</h3>
                  <p className="text-gray-600">{selectedStudio.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Studio Size</h3>
                    <p className="text-gray-600">{selectedStudio.size}</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Rate per Class</h3>
                    <p className="text-gray-600">{selectedStudio.rate}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Seeking Instructors For</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedStudio.seeking.map((style, index) => (
                      <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                        {style}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Requirements</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedStudio.requirements.map((req, index) => (
                      <span key={index} className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full">
                        {req}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Contact Information</h3>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="w-4 h-4" />
                    <span>{selectedStudio.contact}</span>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button className="flex-1 bg-gradient-to-r from-blue-600 to-teal-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-teal-700 transition-all">
                    <Mail className="w-5 h-5 inline mr-2" />
                    Apply Now
                  </button>
                  <button className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all">
                    <Phone className="w-5 h-5 inline mr-2" />
                    Contact Studio
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                  <Users className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-xl font-bold">YogaConnect</h3>
              </div>
              <p className="text-gray-400">Connecting yoga teachers with studios for meaningful opportunities and growth.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Teachers</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Find Opportunities</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Build Profile</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Teacher Resources</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Studios</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Find Teachers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Post Opportunities</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Studio Resources</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 YogaConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default YogaConnect;