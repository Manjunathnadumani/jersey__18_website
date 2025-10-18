import { useState, useEffect } from "react";
import {
  Calendar,
  Users,
  Clock,
  Search,
  Plus,
  Award,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import chiefGuestPhoto from "./assets/images.jpg";

const eventTypes = [
  "All",
  "Technical",
  "Workshop",
  "Cultural",
  "Seminar",
  "Sports",
];

// Mock event API
const eventAPI = {
  events: [
    {
      id: 1,
      title: "INDIAN PREMIER LEAGUE 2025",
      description: " RCB V/S CSK ",
      date: "2025-11-15",
      time: "10:00 AM",
      venue: " chinnaswamy stadium",
      type: "club",
      capacity: 50000000,
      attendees: 45000000,
      registeredUsers: [],
    },
    {
      id: 2,
      title: " Senior",
      description: "Explore the future of yours",
      date: "2025-11-20",
      time: "2:00 PM",
      venue: "Auditorium",
      type: "Seminar",
      capacity: 200,
      attendees: 150,
      registeredUsers: [],
    },
  ],
  getAllEvents() {
    return this.events;
  },
  createEvent(data) {
    const newEvent = {
      ...data,
      id: this.events.length + 1,
      attendees: 0,
      registeredUsers: [],
    };
    this.events.push(newEvent);
  },
  updateEvent(id, data) {
    const index = this.events.findIndex((e) => e.id === id);
    if (index !== -1) {
      this.events[index] = { ...this.events[index], ...data };
    }
  },
  deleteEvent(id) {
    this.events = this.events.filter((e) => e.id !== id);
  },
  registerAttendee(id, data) {
    const event = this.events.find((e) => e.id === id);
    if (event) {
      event.registeredUsers.push(data);
      event.attendees += 1;
    }
  },
};

// Event Card Component
function EventCard({ event, onRegister, onEdit, onDelete }) {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-300 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
      <div className="flex items-start justify-between mb-4">
        <span className="px-3 py-1 bg-black text-white text-xs font-bold rounded-full shadow-lg">
          {event.type}
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(event)}
            className="text-blue-600 hover:text-blue-800 text-sm font-semibold transition-colors"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(event.id)}
            className="text-red-600 hover:text-red-800 text-sm font-semibold transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
      <p className="text-gray-700 text-sm mb-4">{event.description}</p>
      <div className="space-y-2 text-sm text-gray-600 mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          <span>{event.date}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          <span>{event.time}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          <span>{event.venue}</span>
        </div>
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4" />
          <span>
            {event.attendees} / {event.capacity} registered
          </span>
        </div>
      </div>
      <button
        onClick={() => onRegister(event)}
        className="w-full bg-black hover:bg-gray-800 text-white font-bold py-2 px-4 rounded transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed shadow-lg"
        disabled={event.attendees >= event.capacity}
      >
        {event.attendees >= event.capacity ? "Event Full" : "Register Now"}
      </button>
    </div>
  );
}

// Event Modal Component
function EventModal({ open, onClose, onSubmit, event, mode }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    venue: "",
    type: "Technical",
    capacity: 50,
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (event && mode !== "register") {
      setFormData({
        title: event.title || "",
        description: event.description || "",
        date: event.date || "",
        time: event.time || "",
        venue: event.venue || "",
        type: event.type || "Technical",
        capacity: event.capacity || 50,
        name: "",
        email: "",
        phone: "",
      });
    } else if (mode === "create" || mode === "register") {
      setFormData({
        title: "",
        description: "",
        date: "",
        time: "",
        venue: "",
        type: "Technical",
        capacity: 50,
        name: "",
        email: "",
        phone: "",
      });
    }
  }, [event, mode]);

  if (!open) return null;

  const handleSubmit = () => {
    onSubmit(formData);
    setFormData({
      title: "",
      description: "",
      date: "",
      time: "",
      venue: "",
      type: "Technical",
      capacity: 50,
      name: "",
      email: "",
      phone: "",
    });
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white border-2 border-gray-300 rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scaleIn">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          {mode === "register"
            ? "Register for Event"
            : mode === "edit"
            ? "Edit Event"
            : "Create Event"}
        </h2>
        <div className="space-y-4">
          {mode === "register" ? (
            <>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full bg-gray-50 border border-gray-300 rounded px-4 py-2 text-gray-900 focus:border-black focus:outline-none transition-colors"
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full bg-gray-50 border border-gray-300 rounded px-4 py-2 text-gray-900 focus:border-black focus:outline-none transition-colors"
              />
              <input
                type="tel"
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full bg-gray-50 border border-gray-300 rounded px-4 py-2 text-gray-900 focus:border-black focus:outline-none transition-colors"
              />
            </>
          ) : (
            <>
              <input
                type="text"
                placeholder="Event Title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full bg-gray-50 border border-gray-300 rounded px-4 py-2 text-gray-900 focus:border-black focus:outline-none transition-colors"
              />
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full bg-gray-50 border border-gray-300 rounded px-4 py-2 text-gray-900 focus:border-black focus:outline-none transition-colors"
                rows={3}
              />
              <input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                className="w-full bg-gray-50 border border-gray-300 rounded px-4 py-2 text-gray-900 focus:border-black focus:outline-none transition-colors"
              />
              <input
                type="time"
                value={formData.time}
                onChange={(e) =>
                  setFormData({ ...formData, time: e.target.value })
                }
                className="w-full bg-gray-50 border border-gray-300 rounded px-4 py-2 text-gray-900 focus:border-black focus:outline-none transition-colors"
              />
              <input
                type="text"
                placeholder="Venue"
                value={formData.venue}
                onChange={(e) =>
                  setFormData({ ...formData, venue: e.target.value })
                }
                className="w-full bg-gray-50 border border-gray-300 rounded px-4 py-2 text-gray-900 focus:border-black focus:outline-none transition-colors"
              />
              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({ ...formData, type: e.target.value })
                }
                className="w-full bg-gray-50 border border-gray-300 rounded px-4 py-2 text-gray-900 focus:border-black focus:outline-none transition-colors"
              >
                {eventTypes
                  .filter((t) => t !== "All")
                  .map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
              </select>
              <input
                type="number"
                placeholder="Capacity"
                value={formData.capacity}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    capacity: parseInt(e.target.value),
                  })
                }
                className="w-full bg-gray-50 border border-gray-300 rounded px-4 py-2 text-gray-900 focus:border-black focus:outline-none transition-colors"
                min="1"
              />
            </>
          )}
          <div className="flex gap-4 pt-2">
            <button
              onClick={handleSubmit}
              className="flex-1 bg-black hover:bg-gray-800 text-white font-bold py-2 px-4 rounded transition-all duration-300 shadow-lg"
            >
              {mode === "register"
                ? "Register"
                : mode === "edit"
                ? "Update"
                : "Create"}
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-900 font-bold py-2 px-4 rounded transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Index() {
  const [events, setEvents] = useState(eventAPI.getAllEvents());
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");

  const openModal = (mode, event = null) => {
    setModalMode(mode);
    setSelectedEvent(event);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedEvent(null);
  };

  const handleSubmitEvent = (data) => {
    if (modalMode === "create") {
      eventAPI.createEvent(data);
    } else if (modalMode === "edit" && selectedEvent) {
      eventAPI.updateEvent(selectedEvent.id, data);
    }
    setEvents(eventAPI.getAllEvents());
    closeModal();
  };

  const handleRegisterAttendee = (data) => {
    if (selectedEvent) {
      eventAPI.registerAttendee(selectedEvent.id, data);
      setEvents(eventAPI.getAllEvents());
      closeModal();
    }
  };

  const handleDeleteEvent = (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      eventAPI.deleteEvent(id);
      setEvents(eventAPI.getAllEvents());
    }
  };

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "All" || event.type === filterType;
    return matchesSearch && matchesType;
  });

  const totalAttendees = events.reduce((sum, e) => sum + e.attendees, 0);
  const upcomingEvents = events.filter(
    (e) => new Date(e.date) > new Date()
  ).length;

  return (
    <div className="min-h-screen bg-white text-gray-900 relative overflow-x-hidden">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes slideIn {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 20px rgba(0, 0, 0, 0.1); }
          50% { box-shadow: 0 0 30px rgba(0, 0, 0, 0.2); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
        .animate-slideIn {
          animation: slideIn 0.6s ease-out;
        }
        .animate-pulse-glow {
          animation: pulseGlow 2s ease-in-out infinite;
        }
        .toi-serif {
          font-family: Georgia, 'Times New Roman', serif;
        }
      `}</style>

      {/* Header with Times of India Branding */}
      <header className="bg-white shadow-md sticky top-0 z-50 border-b-4 border-black">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <div className="text-left">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black toi-serif tracking-wide">
                  THE TIMES OF INDIA
                </h1>
                <p className="text-xs md:text-sm font-semibold text-gray-700 tracking-widest mt-1 toi-serif">
                  THE OLD LADY OF BORI BUNDER | INDIA'S LEADING NEWSPAPER
                </p>
              </div>
            </div>
            <button
              onClick={() => openModal("create")}
              className="bg-black hover:bg-gray-800 text-white font-bold py-2 px-4 rounded flex items-center gap-2 shadow-lg transition-all duration-300"
            >
              <Plus className="w-5 h-5" />
              CREATE EVENT
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section with Virat Kohli */}
      <section className="bg-gradient-to-b from-gray-100 to-white py-20 md:py-28 border-b-2 border-gray-200 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10 animate-slideIn">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-black mb-6 toi-serif">
            SPECIAL EVENT ANNOUNCEMENT
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 font-semibold mb-12 tracking-wide toi-serif">
            Times of India Presents: Exclusive Events with Distinguished Guests
          </p>

          {/* Chief Guest Card - Virat Kohli */}
          <div className="inline-flex items-center gap-6 p-8 bg-gradient-to-r from-white via-gray-50 to-white backdrop-blur-sm border-4 border-black rounded-lg max-w-3xl animate-pulse-glow shadow-2xl">
            <div className="relative">
              <div className="absolute inset-0 bg-black/10 rounded-full blur-xl" />
              <img
                src={chiefGuestPhoto}
                alt="Chief Guest Virat Kohli"
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-black shadow-xl relative z-10"
              />
              <Award className="w-10 h-10 text-yellow-500 absolute -top-2 -right-2 z-20 drop-shadow-lg" />
            </div>
            <div className="text-left">
              <p className="text-sm md:text-base text-gray-600 font-bold uppercase tracking-wider toi-serif">
                Special Chief Guest
              </p>
              <p className="text-4xl md:text-5xl font-black text-black my-2 toi-serif">
                VIRAT KOHLI
              </p>
              <p className="text-sm md:text-base italic text-gray-700 toi-serif">
                Cricket Legend | Former Indian Captain | Brand Ambassador
              </p>
              <p className="text-xs md:text-sm text-gray-600 mt-2 max-w-md">
                One of the greatest batsmen of all time, ICC Male Cricketer of
                the Decade, and inspirational leader
              </p>
            </div>
          </div>

          <div className="mt-8 text-sm text-gray-600 toi-serif italic">
            "The nation's leading newspaper brings you closer to excellence"
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 space-y-8">
        {/* Search and Filter */}
        <div className="bg-white border-2 border-gray-300 rounded-lg p-6 space-y-4 shadow-lg">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-300">
            <Search className="w-5 h-5 text-black" />
            <input
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 bg-transparent border-0 outline-none text-gray-900 placeholder-gray-500"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {eventTypes.map((type) => (
              <button
                key={type}
                className={`px-4 py-2 rounded-full font-bold transition-all duration-300 ${
                  filterType === type
                    ? "bg-black text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 border border-gray-300 hover:border-black hover:bg-gray-200"
                }`}
                onClick={() => setFilterType(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border-2 border-gray-300 rounded-lg p-6 flex items-center gap-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <div className="w-16 h-16 rounded-xl bg-black flex items-center justify-center shadow-lg">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600 font-semibold toi-serif">
                Total Events
              </p>
              <p className="text-3xl font-bold text-black">{events.length}</p>
            </div>
          </div>

          <div className="bg-white border-2 border-gray-300 rounded-lg p-6 flex items-center gap-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <div className="w-16 h-16 rounded-xl bg-black flex items-center justify-center shadow-lg">
              <Users className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600 font-semibold toi-serif">
                Total Participants
              </p>
              <p className="text-3xl font-bold text-black">{totalAttendees}</p>
            </div>
          </div>

          <div className="bg-white border-2 border-gray-300 rounded-lg p-6 flex items-center gap-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <div className="w-16 h-16 rounded-xl bg-black flex items-center justify-center shadow-lg">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600 font-semibold toi-serif">
                Upcoming Events
              </p>
              <p className="text-3xl font-bold text-black">{upcomingEvents}</p>
            </div>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onRegister={(e) => openModal("register", e)}
              onEdit={(e) => openModal("edit", e)}
              onDelete={handleDeleteEvent}
            />
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="bg-white border-2 border-gray-300 rounded-lg p-12 text-center shadow-lg">
            <p className="text-gray-600 text-lg toi-serif">
              No events found matching your criteria
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-black mt-20 border-t-4 border-gray-900">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
            <div>
              <h4 className="text-lg font-bold mb-4 toi-serif">Contact Us</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>events@timesofindia.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+91 6366621956</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4 toi-serif">Address</h4>
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 mt-1" />
                <p>
                  The Times of India Building
                  <br />
                  Dr. Dadabhai Naoroji Road
                  <br />
                  Mumbai, Maharashtra 400001
                </p>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4 toi-serif">About TOI</h4>
              <div className="space-y-2 text-sm">
                <p className="cursor-pointer hover:underline transition-colors">
                  India's Leading Newspaper
                </p>
                <p className="cursor-pointer hover:underline transition-colors">
                  Established 1838
                </p>
                <p className="cursor-pointer hover:underline transition-colors">
                  Subscribe Today
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-400">
            <p className="toi-serif">
              © 2025 The Times of India. All rights reserved. | Bennett, Coleman
              & Co. Ltd.
            </p>
          </div>
        </div>
      </footer>

      {/* Modal */}
      <EventModal
        open={showModal}
        onClose={closeModal}
        onSubmit={
          modalMode === "register" ? handleRegisterAttendee : handleSubmitEvent
        }
        event={selectedEvent}
        mode={modalMode}
      />
    </div>
  );
}
