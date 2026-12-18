
import { useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  ArrowLeft,
  Eye,
  X,
  Mail,
  Phone,
  Building2,
  CalendarDays,
  MessageSquare,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Enquiries() {
  const navigate = useNavigate();

  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [updatingId, setUpdatingId] = useState(null);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [enquiryToDelete, setEnquiryToDelete] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const enquiriesPerPage = 10;
  const API_URL = import.meta.env.VITE_API_URL;

  // Fetch enquiries
  const fetchEnquiries = async () => {
    setLoading(true);
    setError("");

    try {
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
  const updateStatus = async (id, newStatus) => {
    setUpdatingId(id);
    setError("");

    try {
      const token = sessionStorage.getItem("adminToken");

      const response = await fetch(
        `${API_URL}/api/enquiries/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update status.");
      }

      const updatedStatus = data.enquiry?.status || newStatus;

      setEnquiries((prev) =>
        prev.map((item) =>
          item._id === id
            ? { ...item, status: updatedStatus }
            : item
        )
      );

      setSelectedEnquiry((prev) =>
        prev?._id === id
          ? { ...prev, status: updatedStatus }
          : prev
      );
    } catch (err) {
      setError(err.message || "Status update failed.");
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete enquiry
  const deleteEnquiry = async (id) => {
    setDeletingId(id);
    setError("");

    try {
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

  // Filter enquiries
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

  // Reset page when search or filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  // Pagination
  const totalPages = Math.ceil(
    filteredEnquiries.length / enquiriesPerPage
  );

  const safeCurrentPage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  );

  const indexOfLastEnquiry = safeCurrentPage * enquiriesPerPage;
  const indexOfFirstEnquiry = indexOfLastEnquiry - enquiriesPerPage;

  const currentEnquiries = filteredEnquiries.slice(
    indexOfFirstEnquiry,
    indexOfLastEnquiry
  );

  // Format date
  const formatDate = (date) => {
    return date
      ? new Date(date).toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "short",
        })
      : "—";
  };

  return (
    <div className="min-h-screen bg-[#f5f5f4]">

      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-5 md:px-8 py-5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-[#292522]">
              DigitizeCore
            </h1>
            <p className="text-sm text-gray-500">
              Enquiry Management
            </p>
          </div>

          <button
            onClick={() => navigate("/admin/dashboard")}
            className="flex items-center gap-2 text-sm font-semibold text-[#292522] hover:text-[#b94725]"
          >
            <ArrowLeft size={17} />
            Dashboard
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-5 md:px-8 py-8">

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#292522]">
            All Enquiries
          </h2>
          <p className="text-gray-500 mt-2">
            View and manage all customer enquiries.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6">
          <div className="flex flex-col md:flex-row gap-4">

            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search customer, mobile, email or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-3 text-sm text-[#292522] outline-none focus:border-[#b94725]"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-gray-200 rounded-lg px-4 py-3 text-sm text-[#292522] bg-white outline-none focus:border-[#b94725]"
            >
              <option value="All">All Status</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Quoted">Quoted</option>
              <option value="Closed">Closed</option>
            </select>

            <button
              onClick={fetchEnquiries}
              disabled={loading}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#292522] text-white hover:bg-[#b94725] disabled:opacity-50"
            >
              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          <p className="text-sm text-gray-500 mt-4">
            Showing {filteredEnquiries.length} of {enquiries.length} enquiries
          </p>
        </div>

        {/* Error and Loading */}
        {loading && (
          <p className="text-gray-500 py-6">
            Loading enquiries...
          </p>
        )}

        {error && (
          <p className="text-red-600 bg-red-50 border border-red-200 rounded-lg p-4 mb-5">
            {error}
          </p>
        )}

        {/* Enquiry Table */}
        {!loading && (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

            {filteredEnquiries.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No enquiries found.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">

                  <thead className="bg-gray-50">
                    <tr className="text-sm text-gray-500 border-b border-gray-200">
                      <th className="px-5 py-4">Customer</th>
                      <th className="px-5 py-4">Company</th>
                      <th className="px-5 py-4">Mobile</th>
                      <th className="px-5 py-4">Service</th>
                      <th className="px-5 py-4">Date</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentEnquiries.map((item) => (
                      <tr
                        key={item._id}
                        className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
                      >
                        <td className="px-5 py-4">
                          <p className="font-semibold text-[#292522]">
                            {item.name}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {item.email}
                          </p>
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-600">
                          {item.company || "—"}
                        </td>

                        <td className="px-5 py-4 text-sm">
                          <a
                            href={`https://wa.me/91${item.mobileNumber}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-green-600 hover:underline"
                          >
                            {item.mobileNumber}
                          </a>
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-600">
                          {item.service}
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-600">
                          {new Date(item.createdAt).toLocaleDateString("en-IN")}
                        </td>

                        <td className="px-5 py-4">
                          <select
                            value={item.status}
                            disabled={updatingId === item._id}
                            onChange={(e) =>
                              updateStatus(item._id, e.target.value)
                            }
                            className="text-xs font-semibold px-3 py-2 rounded-lg border border-gray-200 bg-white text-[#292522] outline-none focus:border-[#b94725] disabled:opacity-50"
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Quoted">Quoted</option>
                            <option value="Closed">Closed</option>
                          </select>

                          {updatingId === item._id && (
                            <p className="text-xs text-gray-400 mt-1">
                              Updating...
                            </p>
                          )}
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => setSelectedEnquiry(item)}
                              className="inline-flex items-center gap-2 text-sm font-semibold text-[#b94725] hover:underline"
                            >
                              <Eye size={16} />
                              View
                            </button>

                            <button
                              onClick={() => setEnquiryToDelete(item)}
                              className="inline-flex items-center gap-2 text-sm font-semibold text-red-600 hover:underline"
                            >
                              <Trash2 size={16} />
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

            {/* Pagination Controls */}
            {filteredEnquiries.length > 0 && (
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-5 py-4 border-t border-gray-200">

                <p className="text-sm text-gray-500">
                  Showing {indexOfFirstEnquiry + 1} to{" "}
                  {Math.min(indexOfLastEnquiry, filteredEnquiries.length)} of{" "}
                  {filteredEnquiries.length} enquiries
                </p>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(1, prev - 1))
                    }
                    disabled={safeCurrentPage === 1}
                    className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-semibold text-[#292522] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Previous
                  </button>

                  <span className="text-sm font-semibold text-[#292522]">
                    Page {safeCurrentPage} of {totalPages}
                  </span>

                  <button
                    onClick={() =>
                      setCurrentPage((prev) =>
                        Math.min(totalPages, prev + 1)
                      )
                    }
                    disabled={safeCurrentPage === totalPages}
                    className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-semibold text-[#292522] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

          </div>
        )}
      </main>

      {/* Enquiry Details Modal */}
      {selectedEnquiry && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelectedEnquiry(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
              <div>
                <h3 className="text-xl font-bold text-[#292522]">
                  Enquiry Details
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Customer enquiry information
                </p>
              </div>

              <button
                onClick={() => setSelectedEnquiry(null)}
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100"
                aria-label="Close enquiry details"
              >
                <X size={21} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">
                  Customer
                </p>
                <p className="text-lg font-bold text-[#292522]">
                  {selectedEnquiry.name}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div className="flex items-start gap-3">
                  <Mail size={19} className="text-[#b94725] mt-1" />
                  <div>
                    <p className="text-xs text-gray-400">Email</p>
                    <a
                      href={`mailto:${selectedEnquiry.email}`}
                      className="text-sm text-[#292522] hover:text-[#b94725] break-all"
                    >
                      {selectedEnquiry.email || "—"}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={19} className="text-[#b94725] mt-1" />
                  <div>
                    <p className="text-xs text-gray-400">Mobile</p>
                    <a
                      href={`https://wa.me/91${selectedEnquiry.mobileNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#292522] hover:text-[#b94725]"
                    >
                      {selectedEnquiry.mobileNumber || "—"}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 size={19} className="text-[#b94725] mt-1" />
                  <div>
                    <p className="text-xs text-gray-400">Company</p>
                    <p className="text-sm text-[#292522]">
                      {selectedEnquiry.company || "—"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarDays size={19} className="text-[#b94725] mt-1" />
                  <div>
                    <p className="text-xs text-gray-400">Submitted On</p>
                    <p className="text-sm text-[#292522]">
                      {formatDate(selectedEnquiry.createdAt)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">
                  Requested Service
                </p>
                <p className="text-sm font-semibold text-[#292522]">
                  {selectedEnquiry.service || "—"}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare size={17} className="text-[#b94725]" />
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                    Enquiry Message
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-700 whitespace-pre-wrap">
                  {selectedEnquiry.message || "No message provided."}
                </div>
              </div>

              <div className="border-t border-gray-100 pt-5">
                <label className="block text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">
                  Update Enquiry Status
                </label>

                <select
                  value={selectedEnquiry.status}
                  disabled={updatingId === selectedEnquiry._id}
                  onChange={(e) =>
                    updateStatus(selectedEnquiry._id, e.target.value)
                  }
                  className="w-full md:w-64 border border-gray-200 rounded-lg px-4 py-3 text-sm text-[#292522] bg-white outline-none focus:border-[#b94725] disabled:opacity-50"
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Quoted">Quoted</option>
                  <option value="Closed">Closed</option>
                </select>

                {updatingId === selectedEnquiry._id && (
                  <p className="text-xs text-gray-400 mt-2">
                    Updating status...
                  </p>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end px-6 py-4 border-t border-gray-200">
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="px-5 py-2.5 rounded-lg bg-[#292522] text-white text-sm font-semibold hover:bg-[#b94725]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {enquiryToDelete && (
        <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4">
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
