import { useState } from "react";
import emailjs from "@emailjs/browser";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import { FiMail, FiPhone, FiMapPin, FiUser, FiSend } from "react-icons/fi";

const info = [
  {
    icon: <FiMail size={18} />,
    label: "Email",
    value: "nadanmarketersltd@gmail.com",
  },
  { icon: <FiPhone size={18} />, label: "Phone", value: "+92 3090794620" },
  {
    icon: <FiMapPin size={18} />,
    label: "Location",
    value: "Near Haider Stadium, Khadimabad Colony, Bahawalnagar, Pakistan",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "Website Development",
    message: "",
  });

  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_8i91mlk",
        "template_o82lqkh",
        {
          name: form.name,
          email: form.email,
          service: form.service,
          message: form.message,
        },
        "UGJEAMs29-gQuABqg",
      )
      .then(() => {
        setSent(true);
        setLoading(false);

        setForm({
          name: "",
          email: "",
          service: "Website Development",
          message: "",
        });

        setTimeout(() => setSent(false), 3000);
      })
      .catch((err) => {
        setLoading(false);
        console.log(err);
        alert("EmailJS failed. Check config.");
      });
  };

  const inputStyles =
    "w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3.5 text-white text-xs sm:text-sm placeholder:text-slate-500 outline-none transition-all duration-300 focus:border-purple-500/50 focus:bg-white/[0.05] focus:shadow-[0_0_0_3px_rgba(168,85,247,0.1)]";

  return (
    <section
      id="contact"
      className="relative bg-[#090B16] py-24 overflow-hidden"
    >
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionTitle
          eyebrow="Get In Touch"
          title="Let's talk about your project"
          description="We usually respond within 24 hours."
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* LEFT SIDE — info cards */}
          <div className="space-y-4 sm:space-y-5 md:col-span-2">
            {info.map((i) => (
              <div
                key={i.label}
                className="flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 sm:p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/30 hover:bg-purple-500/[0.08]"
              >
                <div className="flex h-10 w-10 sm:h-11 sm:w-11  shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-500 text-white">
                  {i.icon}
                </div>

                <div>
                  <p className="text-[10px] sm:text-[11px] font-semibold text-purple-300 uppercase tracking-widest">
                    {i.label}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-white break-words">
                    {i.value}
                  </p>
                </div>
              </div>
            ))}

            {/* extra decorative card */}
            <div className="rounded-2xl border border-white/[0.07] bg-gradient-to-br from-purple-600/10 to-fuchsia-500/5 p-4 sm:p-5">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Prefer a quick call? Drop your number in the message and we'll
                reach out directly.
              </p>
            </div>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="md:col-span-3 space-y-5 rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-8 backdrop-blur-xl shadow-[0_30px_100px_rgba(124,58,237,.12)]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="relative">
                <FiUser
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  size={16}
                />
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className={`${inputStyles} pl-11`}
                  required
                />
              </div>

              <div className="relative">
                <FiMail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  size={16}
                />
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className={`${inputStyles} pl-11`}
                  required
                />
              </div>
            </div>

            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              className={inputStyles}
            >
              <option
                value="Website Development"
                style={{ backgroundColor: "#1a0b2e", color: "#fff" }}
              >
                Website Development
              </option>
              <option
                value="App Development"
                style={{ backgroundColor: "#1a0b2e", color: "#fff" }}
              >
                App Development
              </option>
            </select>

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about your project..."
              rows="5"
              className={`${inputStyles} resize-none`}
              required
            />

            <Button
              type="submit"
              className="w-full !py-3.5 sm:!py-4 !rounded-xl flex items-center justify-center gap-2 !bg-gradient-to-r !from-purple-600 !to-fuchsia-500 hover:scale-[1.02] transition-all duration-300"
            >
              {loading ? (
                "Sending..."
              ) : sent ? (
                "Message Sent ✓"
              ) : (
                <>
                  Send Message <FiSend size={16} />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
