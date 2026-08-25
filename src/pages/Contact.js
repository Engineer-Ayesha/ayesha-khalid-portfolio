import { useState } from "react";
import { Mail, MapPin, MessageCircle, Send, CheckCircle } from "lucide-react";

function Contact() {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);

    setStatus("sending");

    try {
      const response = await fetch("https://formspree.io/f/xkjwaarq", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();

        setTimeout(() => {
          setStatus("");
        }, 4000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-container">
          <div className="contact-heading-row">
            <div className="contact-heading">
              <p className="section-eyebrow">GET IN TOUCH</p>

              <h1>
                Let's create something
                <span>meaningful together.</span>
              </h1>

              <p>
                Have a project, opportunity or idea in mind? I'd love to hear
                about it and see how we can work together.
              </p>
            </div>

            <div className="contact-heading-visual">
              <div className="contact-visual-circle">
                <Send size={28} />
              </div>

              <span>DESIGN</span>
              <span>BUILD</span>
              <span>CREATE</span>
            </div>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-info-intro">
                <span>AVAILABLE FOR</span>

                <h2>
                  Projects,
                  <span>freelance & opportunities.</span>
                </h2>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <Mail size={20} />
                </div>

                <div>
                  <span>Email</span>
                  <p>engineerayeshakhalid@gmail.com</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <MapPin size={20} />
                </div>

                <div>
                  <span>Location</span>
                  <p>Pakistan</p>
                </div>
              </div>

              <div className="whatsapp-card">
                <div className="whatsapp-icon">
                  <MessageCircle size={24} />
                </div>

                <div className="whatsapp-content">
                  <span>QUICK CONTACT</span>

                  <h3>Let's talk on WhatsApp</h3>

                  <p>Have a quick question or want to discuss a project?</p>

                  <a
                    href="https://wa.me/923021114882"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp-btn"
                  >
                    Message me
                    <MessageCircle size={17} />
                  </a>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-header">
                <span>START A CONVERSATION</span>
                <h2>Tell me about your idea.</h2>
              </div>

              <div className="form-group">
                <label htmlFor="name">Name</label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>

                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  placeholder="Tell me about your project..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="contact-submit"
                disabled={status === "sending"}
              >
                {status === "sending" ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}
              </button>

              {status === "success" && (
                <div className="form-success">
                  <CheckCircle size={18} />
                  <span>
                    Message sent successfully! I'll get back to you soon.
                  </span>
                </div>
              )}

              {status === "error" && (
                <div className="form-error">
                  Something went wrong. Please try again.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
