"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { ErrorMessage } from "@/components/ui/Feedback";
import { FormInput, FormTextarea } from "@/components/ui/FormInput";
import type {
  AboutContentData,
  ContactInfoData,
  HeroContentData,
  HomepageHighlightsData,
} from "@/types";

interface ContentManagerProps {
  initialHero: HeroContentData;
  initialHighlights: HomepageHighlightsData;
  initialAbout: AboutContentData;
  initialContactInfo: ContactInfoData;
}

export function ContentManager({
  initialHero,
  initialHighlights,
  initialAbout,
  initialContactInfo,
}: ContentManagerProps) {
  const [hero, setHero] = useState(initialHero);
  const [highlights, setHighlights] = useState(initialHighlights);
  const [about, setAbout] = useState(initialAbout);
  const [contactInfo, setContactInfo] = useState(initialContactInfo);

  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function saveSection(
    key: string,
    title: string,
    content: object
  ) {
    setSavingKey(key);
    setMessage(null);
    setError(null);

    try {
      const res = await fetch(`/api/admin/content/${key}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json?.error?.message || `Failed to save ${title}`);
        return;
      }
      setMessage(`${title} updated and published.`);
    } catch {
      setError(`Network error saving ${title}`);
    } finally {
      setSavingKey(null);
    }
  }

  function handleForm(
    e: FormEvent,
    key: string,
    title: string,
    content: object
  ) {
    e.preventDefault();
    void saveSection(key, title, content);
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-brand-ink">
          Website Content Management
        </h1>
        <p className="text-sm text-brand-muted">
          Edit structured homepage copy, company introduction, and contact
          information safely without touching source code.
        </p>
      </div>

      {message ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          {message}
        </div>
      ) : null}
      {error ? <ErrorMessage message={error} /> : null}

      {/* Hero Section */}
      <form
        onSubmit={(e) => handleForm(e, "hero", "Homepage Hero", hero)}
        className="space-y-4 rounded-2xl border border-brand-border bg-white p-6 shadow-sm"
      >
        <h2 className="text-lg font-bold text-brand-ink">Homepage Hero</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput
            id="hero-badge"
            label="Top Badge"
            required
            value={hero.badge}
            onChange={(e) => setHero({ ...hero, badge: e.target.value })}
          />
          <FormInput
            id="hero-title"
            label="Hero Headline"
            required
            value={hero.title}
            onChange={(e) => setHero({ ...hero, title: e.target.value })}
          />
        </div>
        <FormTextarea
          id="hero-subtitle"
          label="Hero Subtitle"
          required
          rows={3}
          value={hero.subtitle}
          onChange={(e) => setHero({ ...hero, subtitle: e.target.value })}
        />
        <div className="grid gap-4 sm:grid-cols-3">
          <FormInput
            id="hero-cta-1"
            label="Primary CTA Label"
            required
            value={hero.primaryCtaLabel}
            onChange={(e) =>
              setHero({ ...hero, primaryCtaLabel: e.target.value })
            }
          />
          <FormInput
            id="hero-cta-2"
            label="Secondary CTA Label"
            required
            value={hero.secondaryCtaLabel}
            onChange={(e) =>
              setHero({ ...hero, secondaryCtaLabel: e.target.value })
            }
          />
          <FormInput
            id="hero-caption"
            label="Visual Concept Caption"
            required
            value={hero.visualCaption}
            onChange={(e) =>
              setHero({ ...hero, visualCaption: e.target.value })
            }
          />
        </div>
        <Button type="submit" loading={savingKey === "hero"}>
          Save Homepage Hero
        </Button>
      </form>

      {/* Homepage Highlights */}
      <form
        onSubmit={(e) =>
          handleForm(
            e,
            "homepage_highlights",
            "Homepage Section Headings",
            highlights
          )
        }
        className="space-y-4 rounded-2xl border border-brand-border bg-white p-6 shadow-sm"
      >
        <h2 className="text-lg font-bold text-brand-ink">
          Homepage Sections
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput
            id="hl-feat-head"
            label="Features Headline"
            required
            value={highlights.featuresHeadline}
            onChange={(e) =>
              setHighlights({ ...highlights, featuresHeadline: e.target.value })
            }
          />
          <FormInput
            id="hl-tech-head"
            label="Technology Headline"
            required
            value={highlights.technologyHeadline}
            onChange={(e) =>
              setHighlights({
                ...highlights,
                technologyHeadline: e.target.value,
              })
            }
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormTextarea
            id="hl-feat-sub"
            label="Features Subtitle"
            required
            rows={2}
            value={highlights.featuresSubtitle}
            onChange={(e) =>
              setHighlights({ ...highlights, featuresSubtitle: e.target.value })
            }
          />
          <FormTextarea
            id="hl-tech-sub"
            label="Technology Subtitle"
            required
            rows={2}
            value={highlights.technologySubtitle}
            onChange={(e) =>
              setHighlights({
                ...highlights,
                technologySubtitle: e.target.value,
              })
            }
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput
            id="hl-cta-head"
            label="Contact CTA Headline"
            required
            value={highlights.ctaHeadline}
            onChange={(e) =>
              setHighlights({ ...highlights, ctaHeadline: e.target.value })
            }
          />
          <FormTextarea
            id="hl-cta-sub"
            label="Contact CTA Subtitle"
            required
            rows={2}
            value={highlights.ctaSubtitle}
            onChange={(e) =>
              setHighlights({ ...highlights, ctaSubtitle: e.target.value })
            }
          />
        </div>
        <Button type="submit" loading={savingKey === "homepage_highlights"}>
          Save Homepage Sections
        </Button>
      </form>

      {/* About Page */}
      <form
        onSubmit={(e) =>
          handleForm(e, "about", "Company Story & Mission", about)
        }
        className="space-y-4 rounded-2xl border border-brand-border bg-white p-6 shadow-sm"
      >
        <h2 className="text-lg font-bold text-brand-ink">
          Company Introduction &amp; Mission
        </h2>
        <FormInput
          id="about-headline"
          label="Headline"
          required
          value={about.headline}
          onChange={(e) => setAbout({ ...about, headline: e.target.value })}
        />
        <FormTextarea
          id="about-summary"
          label="Company Summary"
          required
          rows={3}
          value={about.summary}
          onChange={(e) => setAbout({ ...about, summary: e.target.value })}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <FormTextarea
            id="about-mission"
            label="Mission"
            required
            rows={3}
            value={about.mission}
            onChange={(e) => setAbout({ ...about, mission: e.target.value })}
          />
          <FormTextarea
            id="about-vision"
            label="Vision"
            required
            rows={3}
            value={about.vision}
            onChange={(e) => setAbout({ ...about, vision: e.target.value })}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormTextarea
            id="about-philosophy"
            label="Product Philosophy"
            required
            rows={3}
            value={about.philosophy}
            onChange={(e) => setAbout({ ...about, philosophy: e.target.value })}
          />
          <FormTextarea
            id="about-approach"
            label="Development Approach"
            required
            rows={3}
            value={about.approach}
            onChange={(e) => setAbout({ ...about, approach: e.target.value })}
          />
        </div>
        <Button type="submit" loading={savingKey === "about"}>
          Save About Content
        </Button>
      </form>

      {/* Contact Info */}
      <form
        onSubmit={(e) =>
          handleForm(e, "contact_info", "Contact Information", contactInfo)
        }
        className="space-y-4 rounded-2xl border border-brand-border bg-white p-6 shadow-sm"
      >
        <h2 className="text-lg font-bold text-brand-ink">
          Contact Information
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput
            id="contact-email"
            label="Public Email"
            type="email"
            required
            value={contactInfo.email}
            onChange={(e) =>
              setContactInfo({ ...contactInfo, email: e.target.value })
            }
          />
          <FormInput
            id="contact-phone"
            label="Public Phone"
            required
            value={contactInfo.phone}
            onChange={(e) =>
              setContactInfo({ ...contactInfo, phone: e.target.value })
            }
          />
          <FormInput
            id="contact-location"
            label="Location"
            required
            value={contactInfo.location}
            onChange={(e) =>
              setContactInfo({ ...contactInfo, location: e.target.value })
            }
          />
          <FormInput
            id="contact-hours"
            label="Business Hours"
            required
            value={contactInfo.hours}
            onChange={(e) =>
              setContactInfo({ ...contactInfo, hours: e.target.value })
            }
          />
        </div>
        <FormTextarea
          id="contact-note"
          label="Response Time Note"
          required
          rows={2}
          value={contactInfo.responseNote}
          onChange={(e) =>
            setContactInfo({ ...contactInfo, responseNote: e.target.value })
          }
        />
        <Button type="submit" loading={savingKey === "contact_info"}>
          Save Contact Info
        </Button>
      </form>
    </div>
  );
}
