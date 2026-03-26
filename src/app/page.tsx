"use client";

import { useState } from "react";

interface AdverseEventForm {
  patientInitials: string;
  patientAge: string;
  patientSex: string;
  productName: string;
  ndc: string;
  eventDate: string;
  eventDescription: string;
  severity: string;
  outcome: string;
  reporterName: string;
  reporterTitle: string;
}

interface ReportResult {
  medwatchDraft: string;
  severityClassification: string;
  followUpRecommendations: string[];
  summary: string;
}

const initialForm: AdverseEventForm = {
  patientInitials: "",
  patientAge: "",
  patientSex: "",
  productName: "",
  ndc: "",
  eventDate: "",
  eventDescription: "",
  severity: "",
  outcome: "",
  reporterName: "",
  reporterTitle: "",
};

export default function Home() {
  const [form, setForm] = useState<AdverseEventForm>(initialForm);
  const [report, setReport] = useState<ReportResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setReport(null);

    try {
      const res = await fetch("/api/generate-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to generate report");
      }
      const data = await res.json();
      setReport(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setForm(initialForm);
    setReport(null);
    setError("");
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-jnj-red text-white py-4 px-6 shadow-md no-print">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Adverse Event Reporter
            </h1>
            <p className="text-red-100 text-sm mt-0.5">
              AI-Powered MedWatch Draft Generation for Pharma Safety Teams
            </p>
          </div>
          <div className="text-right text-sm text-red-100">
            <div>FDA MedWatch Format</div>
            <div>Form 3500A Compatible</div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-8">
        {!report ? (
          /* ── INTAKE FORM ── */
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Patient Info */}
            <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-jnj-red text-white flex items-center justify-center text-sm font-bold">
                  1
                </span>
                Patient Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    Patient Initials
                  </label>
                  <input
                    type="text"
                    name="patientInitials"
                    value={form.patientInitials}
                    onChange={handleChange}
                    required
                    maxLength={4}
                    placeholder="e.g. J.D."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-jnj-red focus:border-jnj-red outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    Age
                  </label>
                  <input
                    type="number"
                    name="patientAge"
                    value={form.patientAge}
                    onChange={handleChange}
                    required
                    min={0}
                    max={150}
                    placeholder="e.g. 45"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-jnj-red focus:border-jnj-red outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    Sex
                  </label>
                  <select
                    name="patientSex"
                    value={form.patientSex}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-jnj-red focus:border-jnj-red outline-none"
                  >
                    <option value="">Select...</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Unknown">Unknown</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Product Info */}
            <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-jnj-red text-white flex items-center justify-center text-sm font-bold">
                  2
                </span>
                Product Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    Product / Drug Name
                  </label>
                  <input
                    type="text"
                    name="productName"
                    value={form.productName}
                    onChange={handleChange}
                    required
                    placeholder="e.g. STELARA (ustekinumab)"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-jnj-red focus:border-jnj-red outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    NDC # (optional)
                  </label>
                  <input
                    type="text"
                    name="ndc"
                    value={form.ndc}
                    onChange={handleChange}
                    placeholder="e.g. 57894-030-01"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-jnj-red focus:border-jnj-red outline-none"
                  />
                </div>
              </div>
            </section>

            {/* Event Details */}
            <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-jnj-red text-white flex items-center justify-center text-sm font-bold">
                  3
                </span>
                Event Details
              </h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">
                      Date of Event
                    </label>
                    <input
                      type="date"
                      name="eventDate"
                      value={form.eventDate}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-jnj-red focus:border-jnj-red outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">
                      Severity
                    </label>
                    <select
                      name="severity"
                      value={form.severity}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-jnj-red focus:border-jnj-red outline-none"
                    >
                      <option value="">Select severity...</option>
                      <option value="Mild">Mild</option>
                      <option value="Moderate">Moderate</option>
                      <option value="Severe">Severe</option>
                      <option value="Life-Threatening">Life-Threatening</option>
                      <option value="Fatal">Fatal</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    Outcome
                  </label>
                  <select
                    name="outcome"
                    value={form.outcome}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-jnj-red focus:border-jnj-red outline-none"
                  >
                    <option value="">Select outcome...</option>
                    <option value="Recovered/Resolved">
                      Recovered / Resolved
                    </option>
                    <option value="Recovering/Resolving">
                      Recovering / Resolving
                    </option>
                    <option value="Not Recovered/Not Resolved">
                      Not Recovered / Not Resolved
                    </option>
                    <option value="Recovered with Sequelae">
                      Recovered with Sequelae
                    </option>
                    <option value="Fatal">Fatal</option>
                    <option value="Unknown">Unknown</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    Describe the Adverse Event
                  </label>
                  <textarea
                    name="eventDescription"
                    value={form.eventDescription}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Describe what happened, including onset, symptoms, duration, treatment actions taken, and any relevant medical history..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-jnj-red focus:border-jnj-red outline-none resize-y"
                  />
                </div>
              </div>
            </section>

            {/* Reporter Info */}
            <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-jnj-red text-white flex items-center justify-center text-sm font-bold">
                  4
                </span>
                Reporter Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    Reporter Name
                  </label>
                  <input
                    type="text"
                    name="reporterName"
                    value={form.reporterName}
                    onChange={handleChange}
                    required
                    placeholder="Full name"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-jnj-red focus:border-jnj-red outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    Title / Role
                  </label>
                  <input
                    type="text"
                    name="reporterTitle"
                    value={form.reporterTitle}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Drug Safety Associate"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-jnj-red focus:border-jnj-red outline-none"
                  />
                </div>
              </div>
            </section>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={loading}
                className="bg-jnj-red hover:bg-red-700 disabled:bg-slate-400 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
              >
                {loading ? "Generating Report..." : "Generate MedWatch Draft"}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="border border-slate-300 text-slate-600 hover:bg-slate-100 px-6 py-3 rounded-lg transition-colors"
              >
                Clear Form
              </button>
            </div>
          </form>
        ) : (
          /* ── REPORT VIEW ── */
          <div className="space-y-6">
            <div className="no-print flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">
                Generated MedWatch Draft Report
              </h2>
              <div className="flex gap-3">
                <button
                  onClick={handlePrint}
                  className="bg-jnj-red hover:bg-red-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
                >
                  Export / Print PDF
                </button>
                <button
                  onClick={handleReset}
                  className="border border-slate-300 text-slate-600 hover:bg-slate-100 px-6 py-2.5 rounded-lg transition-colors"
                >
                  New Report
                </button>
              </div>
            </div>

            {/* Severity Badge */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center gap-4 mb-4">
                <h3 className="text-lg font-semibold text-slate-800">
                  Severity Classification
                </h3>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-bold text-white ${
                    report.severityClassification === "Critical"
                      ? "bg-red-600"
                      : report.severityClassification === "High"
                        ? "bg-orange-500"
                        : report.severityClassification === "Moderate"
                          ? "bg-yellow-500"
                          : "bg-green-500"
                  }`}
                >
                  {report.severityClassification}
                </span>
              </div>
              <p className="text-slate-600 text-sm">{report.summary}</p>
            </div>

            {/* MedWatch Draft */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">
                MedWatch Form 3500A Draft
              </h3>
              <div className="bg-slate-50 rounded-lg p-5 font-mono text-sm leading-relaxed whitespace-pre-wrap border border-slate-200">
                {report.medwatchDraft}
              </div>
            </div>

            {/* Follow-up Recommendations */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">
                Follow-Up Recommendations
              </h3>
              <ul className="space-y-2">
                {report.followUpRecommendations.map(
                  (rec: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="mt-1 w-2 h-2 rounded-full bg-jnj-red flex-shrink-0" />
                      <span className="text-slate-700">{rec}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-4 px-6 text-center text-xs text-slate-400 no-print">
        <p>
          AI-generated draft — must be reviewed by qualified safety personnel
          before submission. Not for direct FDA submission.
        </p>
        <p className="mt-1">
          Built by{" "}
          <a
            href="https://tzdev.us"
            className="text-jnj-red hover:underline"
          >
            tzdev.us
          </a>{" "}
          | Fortune 500 Challenge: Johnson & Johnson
        </p>
      </footer>
    </div>
  );
}
