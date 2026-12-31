import { useEffect, useMemo, useState } from "react";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import {
  Plus,
  FileText,
  Download,
  Mail,
  Trash2,
  Eye,
  Pencil,
  X,
  ArrowLeft,
  RefreshCw,
  Search,
  Calculator,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL;

const emptyItem = () => ({
  description: "",
  quantity: 1,
  unitPrice: 0,
});

const initialForm = () => ({
  clientName: "",
  companyName: "",
  email: "",
  mobileNumber: "",
  clientAddress: "",
  projectTitle: "",
  projectDescription: "",
  items: [emptyItem()],
  discountPercent: 0,
  taxPercent: 18,
  validUntil: "",
  notes: "",
});

const currency = (amount) =>
  `Rs. ${new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(amount || 0))}`;

const formatDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

function Quotations() {
  const [quotations, setQuotations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [selectedQuotation, setSelectedQuotation] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [editingQuotation, setEditingQuotation] = useState(null);

  const token = sessionStorage.getItem("adminToken");

  const calculations = useMemo(() => {
    const subtotal = form.items.reduce((sum, item) => {
      return (
        sum +
        Math.max(0, Number(item.quantity) || 0) *
          Math.max(0, Number(item.unitPrice) || 0)
      );
    }, 0);

    const discountAmount =
      subtotal * (Number(form.discountPercent) || 0) / 100;

    const taxableAmount = subtotal - discountAmount;

    const taxAmount =
      taxableAmount * (Number(form.taxPercent) || 0) / 100;

    const total = taxableAmount + taxAmount;

    const firstPayment = Math.round(total * 0.4 * 100) / 100;
    const secondPayment = firstPayment;
    const finalPayment =
      Math.round((total - firstPayment - secondPayment) * 100) / 100;

    return {
      subtotal,
      discountAmount,
      taxAmount,
      total,
      firstPayment,
      secondPayment,
      finalPayment,
    };
  }, [form]);

  const fetchQuotations = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/quotations`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch quotations.");
      }

      setQuotations(data.quotations || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotations();
  }, []);

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const updateItem = (index, field, value) => {
    setForm((previous) => ({
      ...previous,
      items: previous.items.map((item, itemIndex) =>
        itemIndex === index
          ? { ...item, [field]: value }
          : item
      ),
    }));
  };

  const addItem = () => {
    setForm((previous) => ({
      ...previous,
      items: [...previous.items, emptyItem()],
    }));
  };

  const removeItem = (index) => {
    setForm((previous) => ({
      ...previous,
      items:
        previous.items.length > 1
          ? previous.items.filter((_, itemIndex) => itemIndex !== index)
          : previous.items,
    }));
  };

  const handleCreateQuotation = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const response = await fetch(`${API_URL}/api/quotations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to create quotation.");
      }

      setSuccess("Quotation created successfully.");
      setShowForm(false);
      setForm(initialForm());
      await fetchQuotations();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEditQuotation = (quotation) => {
  setError("");
  setSuccess("");

  setEditingQuotation(quotation);

  setForm({
    clientName: quotation.clientName || "",
    companyName: quotation.companyName || "",
    email: quotation.email || "",
    mobileNumber: quotation.mobileNumber || "",
    clientAddress: quotation.clientAddress || "",
    projectTitle: quotation.projectTitle || "",
    projectDescription: quotation.projectDescription || "",
    items: (quotation.items || []).map((item) => ({
      description: item.description || "",
      quantity: item.quantity || 1,
      unitPrice: item.unitPrice || 0,
    })),
    discountPercent: quotation.discountPercent || 0,
    taxPercent: quotation.taxPercent ?? 18,
    validUntil: quotation.validUntil
      ? new Date(quotation.validUntil).toISOString().split("T")[0]
      : "",
    notes: quotation.notes || "",
  });

  setSelectedQuotation(null);
  setShowForm(true);
};

const handleUpdateQuotation = async (event) => {
  event.preventDefault();

  if (!editingQuotation) return;

  try {
    setSaving(true);
    setError("");
    setSuccess("");

    const response = await fetch(
      `${API_URL}/api/quotations/${editingQuotation._id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to update quotation.");
    }

    setSuccess("Quotation updated successfully.");
    setShowForm(false);
    setEditingQuotation(null);
    setForm(initialForm());

    await fetchQuotations();
  } catch (err) {
    setError(err.message);
  } finally {
    setSaving(false);
  }
};

  const updateStatus = async (id, status) => {
    try {
      setError("");
      const response = await fetch(
        `${API_URL}/api/quotations/${id}/status`,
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

      setSelectedQuotation(data.quotation);
      await fetchQuotations();
      setSuccess("Quotation status updated.");
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteQuotation = async (id) => {
    if (!window.confirm("Are you sure you want to delete this quotation?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/quotations/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete quotation.");
      }

      setSelectedQuotation(null);
      await fetchQuotations();
      setSuccess("Quotation deleted successfully.");
    } catch (err) {
      setError(err.message);
    }
  };

  const loadQuotationPDFFonts = async (doc) => {
  const [regularResponse, boldResponse, logoResponse] =
    await Promise.all([
      fetch("/fonts/Inter-Regular.ttf"),
      fetch("/fonts/Inter-Bold.ttf"),
      fetch("/digitizecore-og.png"),
    ]);

  if (!regularResponse.ok || !boldResponse.ok || !logoResponse.ok) {
    throw new Error("Unable to load quotation PDF assets.");
  }

  const toBase64 = async (response) => {
    const buffer = await response.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    let binary = "";

    for (let i = 0; i < bytes.length; i += 8192) {
      binary += String.fromCharCode(
        ...bytes.subarray(i, i + 8192)
      );
    }

    return btoa(binary);
  };

  const [regularFont, boldFont, logoBlob] = await Promise.all([
    toBase64(regularResponse),
    toBase64(boldResponse),
    logoResponse.blob(),
  ]);

  doc.addFileToVFS("Inter-Regular.ttf", regularFont);
  doc.addFont("Inter-Regular.ttf", "Inter", "normal");

  doc.addFileToVFS("Inter-Bold.ttf", boldFont);
  doc.addFont("Inter-Bold.ttf", "Inter", "bold");

  const logoData = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(logoBlob);
  });

  return logoData;
};

const generateQuotationPDF = async (quotation) => {
  const doc = new jsPDF();
  const logoData = await loadQuotationPDFFonts(doc);

  const orange = [185, 71, 37];
  const dark = [41, 37, 34];
  const headerBackground = [8, 13, 24];
  const muted = [105, 105, 105];
  const light = [248, 246, 244];
  const border = [232, 228, 224];

  const pageWidth = 210;
  const margin = 15;
  const contentWidth = 180;

  doc.setFont("Inter", "normal");

  // Brand header
  doc.setFillColor(...headerBackground);
  doc.rect(0, 0, pageWidth, 43, "F");

  doc.setFillColor(...orange);
  doc.rect(0, 43, pageWidth, 1.5, "F");

  const logoProperties = doc.getImageProperties(logoData);
const logoRatio = logoProperties.width / logoProperties.height;

let logoWidth = 42;
let logoHeight = logoWidth / logoRatio;

if (logoHeight > 21) {
  logoHeight = 21;
  logoWidth = logoHeight * logoRatio;
}

doc.addImage(
  logoData,
  "PNG",
  margin,
  8 + (21 - logoHeight) / 2,
  logoWidth,
  logoHeight
);

  doc.setTextColor(255, 255, 255);
  doc.setFont("Inter", "bold");
  doc.setFontSize(9);
  doc.text("DIGITAL TRANSFORMATION AGENCY", margin, 34);

  doc.setFontSize(20);
  doc.text("QUOTATION", 195, 17, { align: "right" });

  doc.setFont("Inter", "normal");
  doc.setFontSize(8);
  doc.setTextColor(225, 220, 216);
  doc.text("A proposal for your business", 195, 24, {
    align: "right",
  });

  // Quotation information
  doc.setTextColor(...dark);
  doc.setFont("Inter", "bold");
  doc.setFontSize(16);
  doc.text("Quotation Details", margin, 59);

  doc.setDrawColor(...border);
  doc.setLineWidth(0.3);
  doc.line(margin, 64, 195, 64);

  const metaY = 73;

  const meta = [
    ["QUOTATION NUMBER", quotation.quotationNumber],
    ["ISSUE DATE", formatDate(quotation.createdAt)],
    ["VALID UNTIL", formatDate(quotation.validUntil)],
  ];

  meta.forEach((item, index) => {
    const x = margin + index * 61;

    doc.setFont("Inter", "bold");
    doc.setFontSize(7);
    doc.setTextColor(...muted);
    doc.text(item[0], x, metaY);

    doc.setFont("Inter", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...dark);
    doc.text(String(item[1] || "-"), x, metaY + 7);
  });

  // Client and project information cards
  const cardY = 91;
  const cardHeight = 55;
  const cardWidth = 87;

  doc.setFillColor(...light);
  doc.roundedRect(margin, cardY, cardWidth, cardHeight, 2, 2, "F");
  doc.roundedRect(108, cardY, cardWidth, cardHeight, 2, 2, "F");

  doc.setFillColor(...orange);
  doc.rect(margin, cardY, 1.5, cardHeight, "F");
  doc.rect(108, cardY, 1.5, cardHeight, "F");

  // Client details
  doc.setFont("Inter", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...orange);
  doc.text("PREPARED FOR", margin + 6, cardY + 10);

  doc.setFont("Inter", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...dark);

  let clientY = cardY + 19;
  const clientName = quotation.clientName || "-";
  const clientLines = doc.splitTextToSize(clientName, 74);
  doc.text(clientLines, margin + 6, clientY);
  clientY += clientLines.length * 5 + 2;

  doc.setFont("Inter", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...muted);

  [
    quotation.companyName,
    quotation.email,
    quotation.mobileNumber,
    quotation.clientAddress,
  ]
    .filter(Boolean)
    .forEach((value) => {
      const lines = doc.splitTextToSize(String(value), 74);

      if (clientY + lines.length * 4 > cardY + cardHeight - 3) {
        return;
      }

      doc.text(lines, margin + 6, clientY);
      clientY += lines.length * 4;
    });

  // Project details
  doc.setFont("Inter", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...orange);
  doc.text("PROJECT OVERVIEW", 114, cardY + 10);

  doc.setFont("Inter", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...dark);

  const projectTitle = doc.splitTextToSize(
    quotation.projectTitle || "-",
    74
  );

  doc.text(projectTitle, 114, cardY + 19);

  doc.setFont("Inter", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...muted);

  const projectDescription = quotation.projectDescription
    ? doc.splitTextToSize(quotation.projectDescription, 74)
    : [];

  if (projectDescription.length) {
    doc.text(
      projectDescription.slice(0, 5),
      114,
      cardY + 19 + projectTitle.length * 5 + 3
    );
  }

  // Quotation items
  let tableStartY = 158;

  doc.setFont("Inter", "bold");
  doc.setFontSize(12);
  doc.setTextColor(...dark);
  doc.text("Quotation Breakdown", margin, tableStartY - 5);

  const tableRows = (quotation.items || []).map((item) => [
    item.description || "",
    String(item.quantity),
    currency(item.unitPrice),
    currency(item.amount),
  ]);

  autoTable(doc, {
    startY: tableStartY,
    margin: { left: margin, right: margin },
    head: [["Description", "Qty", "Unit Price", "Amount"]],
    body: tableRows,
    theme: "grid",
    styles: {
      font: "Inter",
      fontStyle: "normal",
      fontSize: 8.5,
      cellPadding: 5,
      textColor: dark,
      lineColor: border,
      lineWidth: 0.2,
      valign: "middle",
    },
    headStyles: {
      font: "Inter",
      fontStyle: "bold",
      fillColor: dark,
      textColor: 255,
      fontSize: 8,
      cellPadding: 5,
    },
    alternateRowStyles: {
      fillColor: [252, 251, 250],
    },
    columnStyles: {
      0: { cellWidth: 91 },
      1: { cellWidth: 17, halign: "center" },
      2: { cellWidth: 34, halign: "right" },
      3: { cellWidth: 38, halign: "right" },
    },
  });

  // Amount summary
  let y = doc.lastAutoTable.finalY + 10;

  if (y > 225) {
    doc.addPage();
    y = 25;
  }

  const summaryRows = [
    ["Subtotal", currency(quotation.subtotal)],
    [
      `Discount (${quotation.discountPercent}%)`,
      `- ${currency(quotation.discountAmount)}`,
    ],
    [`Tax (${quotation.taxPercent}%)`, currency(quotation.taxAmount)],
  ];

  autoTable(doc, {
    startY: y,
    margin: { left: 103, right: margin },
    body: summaryRows,
    theme: "plain",
    styles: {
      font: "Inter",
      fontSize: 9,
      cellPadding: 3,
      textColor: muted,
    },
    columnStyles: {
      0: { cellWidth: 48 },
      1: { cellWidth: 44, halign: "right" },
    },
    didParseCell(data) {
      if (data.column.index === 0) {
        data.cell.styles.fontStyle = "bold";
      }
    },
  });

  y = doc.lastAutoTable.finalY + 3;

  if (y > 255) {
    doc.addPage();
    y = 25;
  }

  doc.setFillColor(...dark);
  doc.roundedRect(103, y, 92, 16, 2, 2, "F");

  doc.setFont("Inter", "bold");
  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.text("TOTAL AMOUNT", 109, y + 10);

  doc.setFontSize(11);
  doc.setTextColor(255, 190, 165);
  doc.text(currency(quotation.totalAmount), 189, y + 10, {
    align: "right",
  });

  y += 27;

  // Payment terms
  if (quotation.paymentTerms?.length) {
    if (y > 245) {
      doc.addPage();
      y = 25;
    }

    doc.setFont("Inter", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...dark);
    doc.text("Payment Terms", margin, y);

    autoTable(doc, {
      startY: y + 5,
      margin: { left: margin, right: margin },
      head: [["Milestone", "Percentage", "Amount"]],
      body: quotation.paymentTerms.map((term) => [
        term.label,
        `${term.percentage}%`,
        currency(term.amount),
      ]),
      theme: "grid",
      styles: {
        font: "Inter",
        fontSize: 8,
        cellPadding: 4,
        textColor: dark,
        lineColor: border,
      },
      headStyles: {
        font: "Inter",
        fontStyle: "bold",
        fillColor: orange,
        textColor: 255,
      },
      columnStyles: {
        1: { halign: "center" },
        2: { halign: "right" },
      },
    });

    y = doc.lastAutoTable.finalY + 10;
  }

  // Notes
  if (quotation.notes) {
    const noteLines = doc.splitTextToSize(quotation.notes, contentWidth);

    if (y + noteLines.length * 5 + 15 > 275) {
      doc.addPage();
      y = 25;
    }

    doc.setFont("Inter", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...dark);
    doc.text("Additional Notes", margin, y);

    doc.setFont("Inter", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...muted);
    doc.text(noteLines, margin, y + 7);
  }

  // Footer on every page
  const pageCount = doc.internal.getNumberOfPages();

  for (let page = 1; page <= pageCount; page++) {
    doc.setPage(page);

    doc.setDrawColor(...border);
    doc.setLineWidth(0.3);
    doc.line(margin, 280, 195, 280);

    doc.setFont("Inter", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...dark);
    doc.text("DigitizeCore", margin, 287);

    doc.setFont("Inter", "normal");
    doc.setFontSize(7);
    doc.setTextColor(...muted);
    doc.text(
      "Digital Transformation Agency | digitizecore.onrender.com",
      105,
      287,
      { align: "center" }
    );

    doc.text(`Page ${page} of ${pageCount}`, 195, 287, {
      align: "right",
    });
  }

  return doc.output("blob");
};


   const downloadPDF = async (quotation) => {
  try {
    const pdfBlob = await generateQuotationPDF(quotation);
    const pdfUrl = URL.createObjectURL(pdfBlob);

    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = `${quotation.quotationNumber}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(pdfUrl), 1000);
  } catch (error) {
    console.error("Quotation PDF download error:", error);
    setError("Unable to generate quotation PDF. Please try again.");
  }
};


const handleSendQuotationEmail = async (quotation) => {
  if (!quotation.email) {
    setError("Client email address is missing.");
    return;
  }

  const confirmed = window.confirm(
    `Send quotation ${quotation.quotationNumber} to ${quotation.email}?`
  );

  if (!confirmed) return;

  try {
    setSendingEmail(true);
    setError("");
    setSuccess("");

    const pdfBlob = await generateQuotationPDF(quotation);

    const reader = new FileReader();

    const pdfBase64 = await new Promise((resolve, reject) => {
      reader.onload = () => {
        const result = reader.result;
        resolve(result.split(",")[1]);
      };

      reader.onerror = () => reject(
        new Error("Unable to prepare quotation PDF.")
      );

      reader.readAsDataURL(pdfBlob);
    });

    const response = await fetch(
      `${API_URL}/api/quotations/${quotation._id}/send`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ pdfBase64 }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to send quotation email.");
    }

    setSelectedQuotation(data.quotation);
    await fetchQuotations();

    setSuccess("Quotation email sent successfully.");
  } catch (err) {
    setError(err.message || "Unable to send quotation email.");
  } finally {
    setSendingEmail(false);
  }
};


  const filteredQuotations = quotations.filter((quotation) => {
    const matchesSearch = [
      quotation.quotationNumber,
      quotation.clientName,
      quotation.companyName,
      quotation.projectTitle,
    ]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || quotation.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#B94725] focus:ring-2 focus:ring-[#B94725]/10";

  const labelClass = "mb-2 block text-sm font-medium text-gray-700";

  return (
    <div className="min-h-screen bg-[#F5F6F8] p-4 text-gray-900 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-1 text-sm font-medium text-[#B94725]">
              DIGITIZECORE ADMIN
            </p>
            <h1 className="text-2xl font-bold sm:text-3xl">
              Quotations
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Create, manage and download professional client quotations.
            </p>
          </div>

          {!showForm && !selectedQuotation && (
            <button
              onClick={() => {
                setError("");
                setSuccess("");
                setForm(initialForm());
                setShowForm(true);
              }}
              className="flex items-center gap-2 rounded-xl bg-[#B94725] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#9e391d]"
            >
              <Plus size={18} />
              Create Quotation
            </button>
          )}

          {showForm && (
            <button
              onClick={() => setShowForm(false)}
              className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium hover:bg-gray-50"
            >
              <ArrowLeft size={17} />
              Back to Quotations
            </button>
          )}
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            {success}
          </div>
        )}

        {showForm ? (
          <form
  onSubmit={
    editingQuotation
      ? handleUpdateQuotation
      : handleCreateQuotation
  }
  className="space-y-6"
>
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="mb-5 text-lg font-bold">Client Information</h2>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Client Name *</label>
                  <input
                    required
                    className={inputClass}
                    value={form.clientName}
                    onChange={(e) => updateField("clientName", e.target.value)}
                    placeholder="Enter client name"
                  />
                </div>

                <div>
                  <label className={labelClass}>Company Name</label>
                  <input
                    className={inputClass}
                    value={form.companyName}
                    onChange={(e) => updateField("companyName", e.target.value)}
                    placeholder="Enter company name"
                  />
                </div>

                <div>
                  <label className={labelClass}>Email *</label>
                  <input
                    required
                    type="email"
                    className={inputClass}
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="client@example.com"
                  />
                </div>

                <div>
                  <label className={labelClass}>Mobile Number *</label>
                  <input
                    required
                    type="tel"
                    pattern="[6-9][0-9]{9}"
                    maxLength={10}
                    className={inputClass}
                    value={form.mobileNumber}
                    onChange={(e) =>
                      updateField("mobileNumber", e.target.value)
                    }
                    placeholder="10-digit mobile number"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Client Address</label>
                  <textarea
                    rows={2}
                    className={inputClass}
                    value={form.clientAddress}
                    onChange={(e) =>
                      updateField("clientAddress", e.target.value)
                    }
                    placeholder="Client address"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="mb-5 text-lg font-bold">Project Information</h2>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Project Title *</label>
                  <input
                    required
                    className={inputClass}
                    value={form.projectTitle}
                    onChange={(e) =>
                      updateField("projectTitle", e.target.value)
                    }
                    placeholder="e.g. Resort CRM Development"
                  />
                </div>

                <div>
                  <label className={labelClass}>Quotation Valid Until *</label>
                  <input
                    required
                    type="date"
                    min={new Date(Date.now() + 86400000)
                      .toISOString()
                      .split("T")[0]}
                    className={inputClass}
                    value={form.validUntil}
                    onChange={(e) =>
                      updateField("validUntil", e.target.value)
                    }
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Project Description</label>
                  <textarea
                    rows={3}
                    className={inputClass}
                    value={form.projectDescription}
                    onChange={(e) =>
                      updateField("projectDescription", e.target.value)
                    }
                    placeholder="Briefly describe the proposed project..."
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-bold">Services & Pricing</h2>

                <button
                  type="button"
                  onClick={addItem}
                  className="flex items-center gap-2 rounded-lg border border-[#B94725]/30 px-3 py-2 text-sm font-semibold text-[#B94725] hover:bg-orange-50"
                >
                  <Plus size={16} />
                  Add Item
                </button>
              </div>

              <div className="space-y-4">
                {form.items.map((item, index) => (
                  <div
                    key={index}
                    className="grid gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-5">
                      <label className={labelClass}>Description *</label>
                      <input
                        required
                        className={inputClass}
                        value={item.description}
                        onChange={(e) =>
                          updateItem(index, "description", e.target.value)
                        }
                        placeholder="Service or deliverable"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className={labelClass}>Quantity</label>
                      <input
                        required
                        type="number"
                        min="1"
                        step="1"
                        className={inputClass}
                        value={item.quantity}
                        onChange={(e) =>
                          updateItem(index, "quantity", e.target.value)
                        }
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className={labelClass}>Unit Price (₹)</label>
                      <input
                        required
                        type="number"
                        min="0"
                        step="0.01"
                        className={inputClass}
                        value={item.unitPrice}
                        onChange={(e) =>
                          updateItem(index, "unitPrice", e.target.value)
                        }
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className={labelClass}>Amount</label>
                      <div className="flex h-[46px] items-center rounded-xl border border-gray-200 bg-white px-3 text-sm font-semibold">
                        {currency(
                          (Number(item.quantity) || 0) *
                            (Number(item.unitPrice) || 0)
                        )}
                      </div>
                    </div>

                    <div className="flex items-end sm:col-span-1">
                      <button
                        type="button"
                        onClick={() => removeItem(index)}
                        disabled={form.items.length === 1}
                        className="flex h-[46px] w-full items-center justify-center rounded-xl border border-red-200 text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
                        title="Remove item"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
                <h2 className="mb-5 text-lg font-bold">Additional Details</h2>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Discount (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      className={inputClass}
                      value={form.discountPercent}
                      onChange={(e) =>
                        updateField("discountPercent", e.target.value)
                      }
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Tax / GST (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      className={inputClass}
                      value={form.taxPercent}
                      onChange={(e) =>
                        updateField("taxPercent", e.target.value)
                      }
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>Notes & Conditions</label>
                    <textarea
                      rows={4}
                      className={inputClass}
                      value={form.notes}
                      onChange={(e) => updateField("notes", e.target.value)}
                      placeholder="Add project-specific conditions or notes..."
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
                <div className="mb-5 flex items-center gap-2">
                  <Calculator className="text-[#B94725]" size={20} />
                  <h2 className="text-lg font-bold">Quotation Summary</h2>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="font-semibold">
                      {currency(calculations.subtotal)}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Discount</span>
                    <span className="font-semibold text-green-600">
                      - {currency(calculations.discountAmount)}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Tax / GST</span>
                    <span className="font-semibold">
                      {currency(calculations.taxAmount)}
                    </span>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between text-base">
                      <span className="font-bold">Total Amount</span>
                      <span className="text-xl font-bold text-[#B94725]">
                        {currency(calculations.total)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-xl bg-gray-50 p-4">
                  <h3 className="mb-3 text-sm font-bold">
                    Payment Breakdown
                  </h3>

                  {[
                    {
                      label: "Advance Payment",
                      percent: "40%",
                      amount: calculations.firstPayment,
                    },
                    {
                      label: "Development Milestone",
                      percent: "40%",
                      amount: calculations.secondPayment,
                    },
                    {
                      label: "Before Final Handover",
                      percent: "20%",
                      amount: calculations.finalPayment,
                    },
                  ].map((payment) => (
                    <div
                      key={payment.label}
                      className="mb-3 flex justify-between gap-3 text-xs last:mb-0"
                    >
                      <span className="text-gray-500">
                        {payment.label} ({payment.percent})
                      </span>
                      <span className="font-semibold">
                        {currency(payment.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <div className="flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 rounded-xl bg-[#B94725] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#9e391d] disabled:opacity-60"
              >
                {saving
  ? editingQuotation
    ? "Updating..."
    : "Saving..."
  : editingQuotation
    ? "Update Quotation"
    : "Save Quotation"}
              </button>
            </div>
          </form>
        ) : selectedQuotation ? (
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => setSelectedQuotation(null)}
                className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#B94725]"
              >
                <ArrowLeft size={17} />
                Back to List
              </button>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => downloadPDF(selectedQuotation)}
                  className="flex items-center gap-2 rounded-xl bg-[#B94725] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#9e391d]"
                >
                  <Download size={16} />
                  Download PDF
                </button>

                <button
  type="button"
  onClick={() => handleSendQuotationEmail(selectedQuotation)}
  disabled={sendingEmail}
  className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
>
  <Mail size={16} />
  {sendingEmail ? "Sending..." : "Send Email"}
</button>

                <button
                  onClick={() => deleteQuotation(selectedQuotation._id)}
                  className="flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>

            <div className="mb-8 flex flex-wrap items-start justify-between gap-4 border-b border-gray-100 pb-6">
              <div>
                <p className="text-sm font-semibold text-[#B94725]">
                  {selectedQuotation.quotationNumber}
                </p>
                <h2 className="mt-1 text-2xl font-bold">
                  {selectedQuotation.projectTitle}
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  Created {formatDate(selectedQuotation.createdAt)}
                </p>
              </div>

              <div className="min-w-44">
                <label className={labelClass}>Quotation Status</label>
                <select
                  value={selectedQuotation.status}
                  onChange={(e) =>
                    updateStatus(selectedQuotation._id, e.target.value)
                  }
                  className={inputClass}
                >
                  {["Draft", "Sent", "Accepted", "Rejected", "Expired"].map(
                    (status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>

            <div className="mb-8 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="mb-3 text-sm font-bold text-gray-500">
                  CLIENT DETAILS
                </h3>
                <p className="font-semibold">{selectedQuotation.clientName}</p>
                <p className="text-sm text-gray-500">
                  {selectedQuotation.companyName}
                </p>
                <p className="mt-2 text-sm">{selectedQuotation.email}</p>
                <p className="text-sm">{selectedQuotation.mobileNumber}</p>
                <p className="mt-1 text-sm text-gray-500">
                  {selectedQuotation.clientAddress}
                </p>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-bold text-gray-500">
                  PROJECT DETAILS
                </h3>
                <p className="font-semibold">
                  {selectedQuotation.projectTitle}
                </p>
                <p className="mt-2 text-sm text-gray-500">
                  {selectedQuotation.projectDescription}
                </p>
                <p className="mt-3 text-sm">
                  Valid until: {formatDate(selectedQuotation.validUntil)}
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500">
                    <th className="py-3">Description</th>
                    <th className="py-3 text-center">Qty</th>
                    <th className="py-3 text-right">Unit Price</th>
                    <th className="py-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedQuotation.items.map((item, index) => (
                    <tr key={index} className="border-b border-gray-100">
                      <td className="py-4 font-medium">{item.description}</td>
                      <td className="py-4 text-center">{item.quantity}</td>
                      <td className="py-4 text-right">
                        {currency(item.unitPrice)}
                      </td>
                      <td className="py-4 text-right font-semibold">
                        {currency(item.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="ml-auto mt-6 max-w-sm space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span>{currency(selectedQuotation.subtotal)}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Discount</span>
                <span>
                  - {currency(selectedQuotation.discountAmount)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Tax</span>
                <span>{currency(selectedQuotation.taxAmount)}</span>
              </div>

              <div className="flex justify-between border-t border-gray-200 pt-4 text-base font-bold">
                <span>Total</span>
                <span className="text-xl text-[#B94725]">
                  {currency(selectedQuotation.totalAmount)}
                </span>
              </div>
            </div>

            <div className="mt-8 rounded-xl bg-gray-50 p-5">
              <h3 className="mb-4 font-bold">Payment Terms</h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {(selectedQuotation.paymentTerms || []).map((term) => (
                  <div key={term.label}>
                    <p className="text-xs text-gray-500">{term.label}</p>
                    <p className="mt-1 text-lg font-bold">
                      {currency(term.amount)}
                    </p>
                    <p className="text-xs text-gray-400">
                      {term.percentage}%
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {selectedQuotation.notes && (
              <div className="mt-6">
                <h3 className="mb-2 font-bold">Notes & Conditions</h3>
                <p className="whitespace-pre-wrap text-sm text-gray-600">
                  {selectedQuotation.notes}
                </p>
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="mb-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">Total Quotations</p>
                <p className="mt-2 text-2xl font-bold">{quotations.length}</p>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">Accepted</p>
                <p className="mt-2 text-2xl font-bold text-green-600">
                  {quotations.filter((q) => q.status === "Accepted").length}
                </p>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">Pending / Draft</p>
                <p className="mt-2 text-2xl font-bold text-orange-600">
                  {quotations.filter((q) =>
                    ["Draft", "Sent"].includes(q.status)
                  ).length}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 p-5">
                <div>
                  <h2 className="font-bold">Quotation History</h2>
                  <p className="mt-1 text-xs text-gray-500">
                    All saved client quotations
                  </p>
                </div>

                <button
                  onClick={fetchQuotations}
                  className="rounded-lg border border-gray-200 p-2 text-gray-500 hover:bg-gray-50"
                  title="Refresh"
                >
                  <RefreshCw size={17} />
                </button>
              </div>

              <div className="flex flex-wrap gap-3 p-5">
                <div className="relative min-w-[220px] flex-1">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search quotations..."
                    className={`${inputClass} pl-10`}
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className={`${inputClass} sm:w-48`}
                >
                  {[
                    "All",
                    "Draft",
                    "Sent",
                    "Accepted",
                    "Rejected",
                    "Expired",
                  ].map((status) => (
                    <option key={status} value={status}>
                      {status} Status
                    </option>
                  ))}
                </select>
              </div>

              {loading ? (
                <div className="p-12 text-center text-sm text-gray-500">
                  Loading quotations...
                </div>
              ) : filteredQuotations.length === 0 ? (
                <div className="p-12 text-center">
                  <FileText
                    size={35}
                    className="mx-auto mb-3 text-gray-300"
                  />
                  <h3 className="font-semibold">No quotations found</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Create your first quotation to see it here.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[750px] text-left text-sm">
                    <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                      <tr>
                        <th className="px-5 py-4">Quotation</th>
                        <th className="px-5 py-4">Client</th>
                        <th className="px-5 py-4">Project</th>
                        <th className="px-5 py-4">Amount</th>
                        <th className="px-5 py-4">Status</th>
                        <th className="px-5 py-4">Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredQuotations.map((quotation) => (
                        <tr
                          key={quotation._id}
                          className="border-t border-gray-100 hover:bg-gray-50/70"
                        >
                          <td className="px-5 py-4">
                            <p className="font-semibold text-[#B94725]">
                              {quotation.quotationNumber}
                            </p>
                            <p className="mt-1 text-xs text-gray-400">
                              {formatDate(quotation.createdAt)}
                            </p>
                          </td>

                          <td className="px-5 py-4">
                            <p className="font-medium">
                              {quotation.clientName}
                            </p>
                            <p className="mt-1 text-xs text-gray-400">
                              {quotation.companyName}
                            </p>
                          </td>

                          <td className="px-5 py-4">
                            {quotation.projectTitle}
                          </td>

                          <td className="px-5 py-4 font-semibold">
                            {currency(quotation.totalAmount)}
                          </td>

                          <td className="px-5 py-4">
                            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                              {quotation.status}
                            </span>
                          </td>

                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() =>
                                  setSelectedQuotation(quotation)
                                }
                                className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-100"
                                title="View"
                              >
                                <Eye size={16} />
                              </button>

                              <button
  onClick={() => handleEditQuotation(quotation)}
  className="rounded-lg border border-gray-200 p-2 text-blue-600 hover:bg-blue-50"
  title="Edit"
>
  <Pencil size={16} />
</button>

                              <button
                                onClick={() => downloadPDF(quotation)}
                                className="rounded-lg border border-gray-200 p-2 text-[#B94725] hover:bg-orange-50"
                                title="Download PDF"
                              >
                                <Download size={16} />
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
          </>
        )}
      </div>
    </div>
  );
}

export default Quotations;
