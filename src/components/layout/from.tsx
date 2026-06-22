import React, { useState, KeyboardEvent } from "react";
import emailjs from '@emailjs/browser';


type Priority = "Low" | "Medium" | "High";

interface TodoItem {
  id: number;
  text: string;
  done: boolean;
  priority: Priority;
}

interface FormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  contactTime: string;
  projectTitle: string;
  projectDesc: string;
  budget: string;
  timeline: string;
  notes: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const RECIPIENT = "monalisa.mohapatra@fidelsya.com";
const EMAILJS_CONFIG = {
  PUBLIC_KEY: "abc123",   // e.g. "abc123XYZ"
  SERVICE_ID: "",   // e.g. "service_xxxxxxx"
  TEMPLATE_ID: "",  // e.g. "template_xxxxxxx"
};

const SERVICES = [
  "Web Development",
  "Mobile App",
  "UI/UX Design",
  "Cloud & DevOps",
  "AI / ML",
  "Data Analytics",
  "IT Consulting",
  "Other",
];

const COUNTRIES = [
  "India", "United States", "United Kingdom",
  "Singapore", "UAE", "Australia", "Other",
];

const BUDGETS = [
  "Under ₹5 Lakh", "₹5 – 15 Lakh", "₹15 – 50 Lakh",
  "₹50 Lakh – 1 Cr", "Above ₹1 Crore",
];

const TIMELINES = [
  "Less than 1 month", "1 – 3 months",
  "3 – 6 months", "6 – 12 months", "12+ months",
];

const CONTACT_TIMES = [
  "Morning (9 AM – 12 PM)",
  "Afternoon (12 PM – 5 PM)",
  "Evening (5 PM – 8 PM)",
];

const DEFAULT_TODOS: TodoItem[] = [
  { id: 1, text: "Share current website / app link (if any)", done: false, priority: "Low" },
  { id: 2, text: "Confirm target launch date", done: false, priority: "Medium" },
  { id: 3, text: "List key stakeholders / approvers", done: false, priority: "Medium" },
];

const PRIORITY_STYLES: Record<Priority, { dot: string; label: string; badge: string }> = {
  Low:    { dot: "#3B6D11", label: "#3B6D11", badge: "bg-green-50 text-green-800 border-green-300" },
  Medium: { dot: "#BA7517", label: "#BA7517", badge: "bg-amber-50 text-amber-800 border-amber-300" },
  High:   { dot: "#A32D2D", label: "#A32D2D", badge: "bg-red-50 text-red-800 border-red-300" },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

interface StepHeaderProps {
  step: number;
  title: string;
}

const StepHeader: React.FC<StepHeaderProps> = ({ step, title }) => (
  <div className="flex items-center gap-3 mb-5">
    <span className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold flex items-center justify-center flex-shrink-0">
      {step}
    </span>
    <span className="text-sm font-semibold text-slate-700 tracking-wide uppercase">
      {title}
    </span>
  </div>
);

interface FieldProps {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}

const Field: React.FC<FieldProps> = ({ label, required, error, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-medium text-slate-500">
      {label}{required && <span className="text-red-400 ml-0.5">*</span>}
    </label>
    {children}
    {error && <p className="text-xs text-red-500 mt-0.5">{error}</p>}
  </div>
);

const inputCls =
  "w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition";

const selectCls =
  "w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition appearance-none";

// ─── Toast ────────────────────────────────────────────────────────────────────

interface ToastProps {
  message: string;
  visible: boolean;
  type?: "success" | "error";
}

const Toast: React.FC<ToastProps> = ({ message, visible, type = "success" }) => (
  <div
    className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl text-sm font-medium shadow-lg transition-all duration-300 ${
      visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
    } ${type === "success" ? "bg-blue-700 text-white" : "bg-red-600 text-white"}`}
  >
    {message}
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────

const ClientInquiryForm: React.FC = () => {
  // Form state
  const [form, setForm] = useState<FormData>({
    name: "", company: "", email: "", phone: "",
    country: "", contactTime: "", projectTitle: "",
    projectDesc: "", budget: "", timeline: "", notes: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [selectedServices, setSelectedServices] = useState<Set<string>>(new Set());

  // Todo state
  const [todos, setTodos] = useState<TodoItem[]>(DEFAULT_TODOS);
  const [todoInput, setTodoInput] = useState("");
  const [todoPriority, setTodoPriority] = useState<Priority>("Low");
  const [nextId, setNextId] = useState(4);

  // UI state
  const [toast, setToast] = useState({ visible: false, message: "", type: "success" as "success" | "error" });
  const [sending, setSending] = useState(false);

  // EmailJS is initialized per-send call via the publicKey option (no global init needed)

  // ── Handlers ──

  const setField = (key: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const toggleService = (s: string) => {
    setSelectedServices((prev) => {
      const next = new Set(prev);
      next.has(s) ? next.delete(s) : next.add(s);
      return next;
    });
  };

  const addTodo = () => {
    const text = todoInput.trim();
    if (!text) return;
    setTodos((t) => [...t, { id: nextId, text, done: false, priority: todoPriority }]);
    setNextId((n) => n + 1);
    setTodoInput("");
  };

  const toggleTodo = (id: number) =>
    setTodos((t) => t.map((item) => item.id === id ? { ...item, done: !item.done } : item));

  const deleteTodo = (id: number) =>
    setTodos((t) => t.filter((item) => item.id !== id));

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ visible: true, message, type });
    setTimeout(() => setToast((t) => ({ ...t, visible: false })), 3500);
  };

  // ── Validation ──

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.trim()) newErrors.email = "Email is required.";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      newErrors.email = "Enter a valid email address.";
    if (!form.projectTitle.trim()) newErrors.projectTitle = "Project title is required.";
    if (!form.projectDesc.trim()) newErrors.projectDesc = "Please describe your project.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Email dispatch with EmailJS ──

  const handleSend = async () => {
    if (!validate()) {
      showToast("Please fill in all required fields.", "error");
      return;
    }

    setSending(true);

    // Guard against unconfigured keys
    if (!EMAILJS_CONFIG.PUBLIC_KEY || !EMAILJS_CONFIG.SERVICE_ID || !EMAILJS_CONFIG.TEMPLATE_ID) {
      showToast("EmailJS is not configured. Please add your Service ID, Template ID, and Public Key.", "error");
      setSending(false);
      return;
    }

    try {
      const services = selectedServices.size > 0
        ? Array.from(selectedServices).join(", ")
        : "Not specified";

      const todoLines = todos.length > 0
        ? todos.map((t) => `  [${t.done ? "x" : " "}] [${t.priority}] ${t.text}`).join("\n")
        : "  No tasks added.";

      // Prepare email template parameters
      const templateParams = {
        to_email: RECIPIENT,
        from_name: form.name,
        from_email: form.email,
        company: form.company || "Not specified",
        phone: form.phone || "Not specified",
        country: form.country || "Not specified",
        contact_time: form.contactTime || "Anytime",
        project_title: form.projectTitle,
        project_desc: form.projectDesc,
        services: services,
        budget: form.budget || "Not specified",
        timeline: form.timeline || "Flexible",
        todo_list: todoLines,
        notes: form.notes || "No additional notes",
        // Add current date
        submitted_date: new Date().toLocaleString('en-US', {
          dateStyle: 'full',
          timeStyle: 'medium'
        })
      };

      // Send email using EmailJS (publicKey passed here instead of global init)
      const response = await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams,
        { publicKey: EMAILJS_CONFIG.PUBLIC_KEY }
      );

      if (response.status === 200) {
        showToast("✓ Enquiry sent successfully! We'll get back to you soon.", "success");
        
        // Optional: Reset form after successful submission
        // resetForm();
      } else {
        throw new Error("Failed to send email");
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      showToast("Failed to send enquiry. Please try again or contact us directly.", "error");
    } finally {
      setSending(false);
    }
  };

  // Optional: Reset form function
  const resetForm = () => {
    setForm({
      name: "", company: "", email: "", phone: "",
      country: "", contactTime: "", projectTitle: "",
      projectDesc: "", budget: "", timeline: "", notes: "",
    });
    setSelectedServices(new Set());
    setTodos(DEFAULT_TODOS);
    setTodoInput("");
    setTodoPriority("Low");
    setErrors({});
  };

  // ─── Render ───────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 mt-20">
      <div className="max-w-2xl mx-auto">

        {/* Page header */}
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 mb-2">
            Fidelsya Technologies
          </p>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">
            Start a project with us
          </h1>
          <p className="text-slate-500 text-sm max-w-md mx-auto">
            Fill in your details below and we'll get back to you within one business day.
          </p>
        </div>

        <div className="flex flex-col gap-4">

          {/* ── Step 1: Client Details ── */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <StepHeader step={1} title="Your details" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Full name" required error={errors.name}>
                <input
                  className={inputCls}
                  type="text"
                  placeholder="Jane Smith"
                  value={form.name}
                  onChange={setField("name")}
                />
              </Field>
              <Field label="Company / Organisation">
                <input
                  className={inputCls}
                  type="text"
                  placeholder="Acme Corp"
                  value={form.company}
                  onChange={setField("company")}
                />
              </Field>
              <Field label="Email address" required error={errors.email}>
                <input
                  className={inputCls}
                  type="email"
                  placeholder="jane@acme.com"
                  value={form.email}
                  onChange={setField("email")}
                />
              </Field>
              <Field label="Phone number">
                <input
                  className={inputCls}
                  type="tel"
                  placeholder="+91 9876543210"
                  value={form.phone}
                  onChange={setField("phone")}
                />
              </Field>
              <Field label="Country">
                <select className={selectCls} value={form.country} onChange={setField("country")}>
                  <option value="">Select country</option>
                  {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </Field>
              <Field label="Preferred contact time">
                <select className={selectCls} value={form.contactTime} onChange={setField("contactTime")}>
                  <option value="">Anytime</option>
                  {CONTACT_TIMES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
            </div>
          </div>

          {/* ── Step 2: Project Details ── */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <StepHeader step={2} title="Project details" />
            <div className="flex flex-col gap-4">
              <Field label="Project title" required error={errors.projectTitle}>
                <input
                  className={inputCls}
                  type="text"
                  placeholder="e.g. E-commerce Platform Redesign"
                  value={form.projectTitle}
                  onChange={setField("projectTitle")}
                />
              </Field>

              {/* Service tags */}
              <div>
                <p className="text-xs font-medium text-slate-500 mb-2">Service required</p>
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => toggleService(s)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        selectedServices.has(s)
                          ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                          : "bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-600"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <Field label="Project description" required error={errors.projectDesc}>
                <textarea
                  className={`${inputCls} min-h-[100px] resize-y`}
                  placeholder="Describe what you want to build, the problem you're solving, and any specific requirements…"
                  value={form.projectDesc}
                  onChange={setField("projectDesc")}
                />
              </Field>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Estimated budget">
                  <select className={selectCls} value={form.budget} onChange={setField("budget")}>
                    <option value="">Not specified</option>
                    {BUDGETS.map((b) => <option key={b}>{b}</option>)}
                  </select>
                </Field>
                <Field label="Expected timeline">
                  <select className={selectCls} value={form.timeline} onChange={setField("timeline")}>
                    <option value="">Flexible</option>
                    {TIMELINES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </Field>
              </div>
            </div>
          </div>

          {/* ── Step 3: Requirements Checklist ── */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <StepHeader step={3} title="Requirements checklist" />
            <p className="text-xs text-slate-400 mb-4">
              Add tasks or requirements you'd like addressed. Check off anything already defined.
            </p>

            {/* Todo list */}
            <div className="flex flex-col divide-y divide-slate-100 mb-4">
              {todos.length === 0 && (
                <p className="text-sm text-slate-400 py-3">No tasks yet — add one below.</p>
              )}
              {todos.map((todo) => {
                const ps = PRIORITY_STYLES[todo.priority];
                return (
                  <div key={todo.id} className="flex items-center gap-3 py-3">
                    <input
                      type="checkbox"
                      checked={todo.done}
                      onChange={() => toggleTodo(todo.id)}
                      className="w-4 h-4 rounded accent-blue-600 flex-shrink-0 cursor-pointer"
                      aria-label={todo.text}
                    />
                    <span
                      className={`flex-1 text-sm ${todo.done ? "line-through text-slate-400" : "text-slate-700"}`}
                    >
                      <span
                        className="inline-block w-2 h-2 rounded-full mr-2 flex-shrink-0 align-middle"
                        style={{ backgroundColor: ps.dot }}
                      />
                      {todo.text}
                    </span>
                    <span
                      className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${ps.badge}`}
                    >
                      {todo.priority}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteTodo(todo.id)}
                      className="text-slate-300 hover:text-red-400 transition text-lg leading-none px-1"
                      aria-label="Remove task"
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Add todo row */}
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                className={`${inputCls} flex-1`}
                type="text"
                placeholder="Add a requirement or task…"
                value={todoInput}
                onChange={(e) => setTodoInput(e.target.value)}
                onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                  if (e.key === "Enter") { e.preventDefault(); addTodo(); }
                }}
              />
              {/* Priority selector */}
              <div className="flex gap-1.5 items-center">
                {(["Low", "Medium", "High"] as Priority[]).map((p) => {
                  const ps = PRIORITY_STYLES[p];
                  const isSelected = todoPriority === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setTodoPriority(p)}
                      className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
                        isSelected
                          ? `border-current ${ps.badge}`
                          : "bg-slate-50 text-slate-500 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <span
                        className="inline-block w-2 h-2 rounded-full mr-1 align-middle"
                        style={{ backgroundColor: isSelected ? ps.dot : "#94a3b8" }}
                      />
                      {p}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={addTodo}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium border border-slate-200 transition whitespace-nowrap"
                >
                  + Add
                </button>
              </div>
            </div>
          </div>

          {/* ── Step 4: Additional Notes ── */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <StepHeader step={4} title="Anything else?" />
            <Field label="Additional notes or references">
              <textarea
                className={`${inputCls} min-h-[80px] resize-y`}
                placeholder="Reference links, competitor sites, special constraints, NDAs, or anything else you'd like us to know…"
                value={form.notes}
                onChange={setField("notes")}
              />
            </Field>
          </div>

          {/* ── Submit ── */}
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={handleSend}
              disabled={sending}
              className={`w-full py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                sending
                  ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                  : "bg-blue-700 hover:bg-blue-800 text-white shadow-md shadow-blue-200 active:scale-[0.99]"
              }`}
            >
              {sending ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  Sending enquiry…
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 2L11 13M22 2L15 22 11 13 2 9l20-7z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Send enquiry to Fidelsya
                </>
              )}
            </button>
          </div>

        </div>
      </div>

      <Toast message={toast.message} visible={toast.visible} type={toast.type} />
    </div>
  );
};

export default ClientInquiryForm;