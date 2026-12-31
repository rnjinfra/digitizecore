import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";


export default function AdminDashboard() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  const [enquiryToDelete, setEnquiryToDelete] = useState(null);
const [deletingId, setDeletingId] = useState(null);

  const username = sessionStorage.getItem("adminUsername") || "Admin";

  // Delete enquiry
const deleteEnquiry = async (id) => {
  setDeletingId(id);
  setError("");

  try {
    const API_URL = import.meta.env.VITE_API_URL;
    const token = sessionStorage.getItem("adminToken");

    const response = await fetch(`${API_URL}/api/enquiries/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to delete enquiry.");
    }

    setEnquiries((prev) =>
      prev.filter((item) => item._id !== id)
    );

    setSelectedEnquiry(null);
    setEnquiryToDelete(null);
  } catch (err) {
    setError(err.message || "Unable to delete enquiry.");
  } finally {
    setDeletingId(null);
  }
};

  // Fetch all enquiries
  const fetchEnquiries = async () => {
    setLoading(true);
    setError("");

    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const token = sessionStorage.getItem("adminToken");

      const response = await fetch(`${API_URL}/api/enquiries`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch enquiries.");
      }

      setEnquiries(data.enquiries || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  // Update enquiry status
  const updateStatus = async (id, status) => {
    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const token = sessionStorage.getItem("adminToken");

      const response = await fetch(
        `${API_URL}/api/enquiries/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update status.");
      }

      setEnquiries((previousEnquiries) =>
        previousEnquiries.map((item) =>
          item._id === id
            ? { ...item, status: data.enquiry.status }
            : item
        )
      );

      setSelectedEnquiry((previous) =>
        previous?._id === id
          ? { ...previous, status: data.enquiry.status }
          : previous
      );
    } catch (err) {
      alert(err.message || "Something went wrong.");
    }
  };

  // Logout
  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminUsername");
    navigate("/admin", { replace: true });
  };

  // Search and filter enquiries
  const filteredEnquiries = enquiries.filter((item) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      item.name?.toLowerCase().includes(search) ||
      item.mobileNumber?.includes(search) ||
      item.email?.toLowerCase().includes(search) ||
      item.company?.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Dashboard statistics
  const stats = [
    {
      title: "Total Enquiries",
      value: enquiries.length,
      icon: MessageSquare,
    },
    {
      title: "New Enquiries",
      value: enquiries.filter((item) => item.status === "New").length,
      icon: Users,
    },
    {
      title: "Contacted",
      value: enquiries.filter((item) => item.status === "Contacted").length,
      icon: LayoutDashboard,
    },
    {
      title: "Quoted",
      value: enquiries.filter((item) => item.status === "Quoted").length,
      icon: Settings,
    },
    {
      title: "Closed",
      value: enquiries.filter((item) => item.status === "Closed").length,
      icon: Settings,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f4] flex">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
  className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#292522] text-white flex flex-col transform transition-transform duration-300 ${
    sidebarOpen
      ? "translate-x-0"
      : "-translate-x-full lg:translate-x-0"
  }`}
>
        <div className="p-5 border-b border-white/10 flex justify-between items-center gap-2">
 <img
  src="/digitizecore-og.png"
  alt="DigitizeCore"
  className="h-12 w-auto max-w-[175px] object-contain"
/>

  <button
    onClick={() => setSidebarOpen(false)}
    className="lg:hidden shrink-0"
    aria-label="Close navigation"
  >
    <X size={22} />
  </button>
</div>

        <nav className="flex-1 p-4 space-y-2">

          {/* Dashboard */}
          <button
            onClick={() => {
              navigate("/admin/dashboard");
              setSidebarOpen(false);
            }}
            className="flex items-center gap-3 bg-[#b94725] rounded-lg px-4 py-3 w-full text-left"
          >
            <LayoutDashboard size={19} />
            <span className="font-medium">Dashboard</span>
          </button>

          {/* Clickable Enquiries */}
          <button
            onClick={() => {
              navigate("/admin/enquiries");
              setSidebarOpen(false);
            }}
            className="flex w-full items-center gap-3 px-4 py-3 text-gray-300 hover:bg-white/10 hover:text-white rounded-lg transition"
          >
            <MessageSquare size={19} />
            <span>Enquiries</span>
          </button>

                    {/* Quotations */}
          <button
            onClick={() => {
              navigate("/admin/quotations");
              setSidebarOpen(false);
            }}
            className="flex w-full items-center gap-3 px-4 py-3 text-gray-300 hover:bg-white/10 hover:text-white rounded-lg transition"
          >
            <FileText size={19} />
            <span>Quotations</span>
          </button>

        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-gray-300 hover:bg-white/10 hover:text-white rounded-lg transition"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Topbar */}
        <header className="bg-white border-b border-gray-200 px-5 md:px-8 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-[#292522]"
            >
              <Menu size={24} />
            </button>

            <div>
              <h2 className="text-xl font-bold text-[#292522]">
                Dashboard
              </h2>
              <p className="text-sm text-gray-500">
                DigitizeCore Admin Panel
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={fetchEnquiries}
              disabled={loading}
              className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium text-[#292522] hover:bg-gray-100 disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              <span>Refresh</span>
            </button>

            <div className="text-right">
              <p className="text-sm font-semibold text-[#292522]">
                {username}
              </p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <div className="p-5 md:p-8">

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#292522]">
              Welcome back, {username}!
            </h2>
            <p className="text-gray-500 mt-2">
              Here's an overview of your business enquiries.
            </p>
          </div>

          {loading && (
            <p className="text-sm text-gray-500 mb-5">
              Loading enquiries...
            </p>
          )}

          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-4 mb-5">
              {error}
            </p>
          )}

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
                >
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-gray-500">
                      {item.title}
                    </p>

                    <div className="w-10 h-10 bg-[#b94725]/10 text-[#b94725] rounded-lg flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                  </div>

                  <h3 className="text-3xl font-bold text-[#292522] mt-5">
                    {item.value}
                  </h3>
                </div>
              );
            })}
          </div>

          {/* Recent Enquiries */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm mt-8 p-6">

            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
              <div>
                <h3 className="text-lg font-bold text-[#292522]">
                  Recent Enquiries
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Latest customer enquiries received.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Search name, mobile, email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border border-gray-200 rounded-lg px-4 py-2 text-sm text-[#292522] outline-none focus:border-[#b94725] w-full sm:w-64"
                />

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#292522] bg-white outline-none focus:border-[#b94725]"
                >
                  <option value="All">All Status</option>
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Quoted">Quoted</option>
                  <option value="Closed">Closed</option>
                </select>

                <span className="text-sm text-gray-500 self-center">
                  {filteredEnquiries.length} records
                </span>
              </div>
            </div>

            {enquiries.length === 0 ? (
              <div className="text-center py-10 text-gray-500">
                No enquiries found.
              </div>
            ) : filteredEnquiries.length === 0 ? (
              <div className="text-center py-10 text-gray-500">
                No matching enquiries found.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-200 text-sm text-gray-500">
                      <th className="py-3 pr-4">Customer</th>
                      <th className="py-3 pr-4">Company</th>
                      <th className="py-3 pr-4">Message</th>
                      <th className="py-3 pr-4">Mobile</th>
                      <th className="py-3 pr-4">Service</th>
                      <th className="py-3 pr-4">Date</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3 pr-4">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredEnquiries.slice(0, 10).map((item) => (
                      <tr
                        key={item._id}
                        className="border-b border-gray-100 last:border-0"
                      >
                        <td className="py-4 pr-4">
                          <p className="font-semibold text-[#292522]">
                            {item.name}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {item.email}
                          </p>
                        </td>

                        <td className="py-4 pr-4 text-sm text-gray-600">
                          {item.company || "—"}
                        </td>

                        <td className="py-4 pr-4 text-sm text-gray-600 max-w-xs">
                          <p className="truncate" title={item.message}>
                            {item.message}
                          </p>
                        </td>

                        <td className="py-4 pr-4">
                          <a
                            href={`https://wa.me/91${item.mobileNumber}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-green-600 hover:text-green-700 hover:underline"
                          >
                            {item.mobileNumber}
                          </a>
                        </td>

                        <td className="py-4 pr-4 text-sm text-gray-600">
                          {item.service}
                        </td>

                        <td className="py-4 pr-4 text-sm text-gray-600">
                          {new Date(item.createdAt).toLocaleDateString("en-IN")}
                        </td>

                        <td className="py-4 pr-4">
                          <select
                            value={item.status}
                            onChange={(e) =>
                              updateStatus(item._id, e.target.value)
                            }
                            className={`border rounded-lg px-3 py-2 text-sm font-semibold outline-none ${
                              item.status === "New"
                                ? "bg-orange-50 text-orange-700 border-orange-200"
                                : item.status === "Contacted"
                                ? "bg-blue-50 text-blue-700 border-blue-200"
                                : item.status === "Quoted"
                                ? "bg-purple-50 text-purple-700 border-purple-200"
                                : "bg-green-50 text-green-700 border-green-200"
                            }`}
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Quoted">Quoted</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </td>

<td className="py-4 pr-4">
  <div className="flex items-center gap-3">
    <button
      onClick={() => setSelectedEnquiry(item)}
      className="text-sm font-semibold text-[#b94725] hover:underline"
    >
      View Details
    </button>

    <button
      onClick={() => setEnquiryToDelete(item)}
      className="inline-flex items-center gap-1 text-sm font-semibold text-red-600 hover:underline"
    >
      <Trash2 size={15} />
      Delete
    </button>
  </div>
</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Enquiry Details Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">

            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-[#292522]">
                Enquiry Details
              </h3>

              <button
                onClick={() => setSelectedEnquiry(null)}
                className="text-gray-500 hover:text-red-600 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500">Customer Name</p>
                <p className="font-semibold text-[#292522]">
                  {selectedEnquiry.name}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Mobile Number</p>
                <p className="font-semibold text-[#292522]">
                  {selectedEnquiry.mobileNumber}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="font-semibold text-[#292522]">
                  {selectedEnquiry.email}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Company</p>
                <p className="font-semibold text-[#292522]">
                  {selectedEnquiry.company || "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Service Required</p>
                <p className="font-semibold text-[#292522]">
                  {selectedEnquiry.service}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Customer Message</p>
                <p className="text-[#292522] bg-gray-50 rounded-lg p-4 mt-1 whitespace-pre-wrap">
                  {selectedEnquiry.message}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Current Status</p>
                <p className="font-semibold text-[#b94725]">
                  {selectedEnquiry.status}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Enquiry Date</p>
                <p className="font-semibold text-[#292522]">
                  {new Date(selectedEnquiry.createdAt).toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedEnquiry(null)}
              className="w-full mt-6 bg-[#292522] hover:bg-[#b94725] text-white py-3 rounded-lg font-semibold transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
{enquiryToDelete && (
  <div className="fixed inset-0 z-[110] bg-black/50 flex items-center justify-center p-4">
    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 bg-red-50 rounded-full">
          <Trash2 size={22} className="text-red-600" />
        </div>

        <h3 className="text-lg font-bold text-[#292522]">
          Delete Enquiry?
        </h3>
      </div>

      <p className="text-sm text-gray-600 mb-6">
        Are you sure you want to permanently delete the enquiry from{" "}
        <strong>{enquiryToDelete.name}</strong>?
        This action cannot be undone.
      </p>

      <div className="flex justify-end gap-3">
        <button
          onClick={() => setEnquiryToDelete(null)}
          disabled={deletingId === enquiryToDelete._id}
          className="px-4 py-2.5 rounded-lg border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          onClick={() => deleteEnquiry(enquiryToDelete._id)}
          disabled={deletingId === enquiryToDelete._id}
          className="px-4 py-2.5 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 disabled:opacity-50"
        >
          {deletingId === enquiryToDelete._id
            ? "Deleting..."
            : "Yes, Delete"}
        </button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}