"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { PortfolioItem, ProjectKind } from "@/lib/admin-client/types";
import { newId } from "@/lib/admin-client/ids";
import { adminClient, errorMessage } from "@/lib/admin-client";
import { useToast } from "@/components/admin/ToastContext";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { MediaPickerModal } from "@/components/admin/MediaPickerModal";
import {
  Save,
  CheckCircle2,
  Trash2,
  Plus } from "lucide-react";

/** Blank draft: nothing is pre-filled with claims, and it starts as a CONCEPT until the owner sets the real maturity. */
function blankProject(): PortfolioItem {
  return {
    id: newId("proj"), name: "", slug: "", status: "Draft", projectType: "CONCEPT", category: "", industry: "", shortDescription: "", fullDescription: "",
    thumbnail: "", heroImage: "", gallery: [], technologies: [], services: [], problem: [], solution: [], features: [], architecture: [],
    clickBehaviour: "No Link", updatedAt: "",
    seo: { title: "", metaDescription: "", slug: "", canonicalUrl: "", focusKeyword: "", secondaryKeywords: "", ogTitle: "", ogDescription: "", ogImage: "", index: true, follow: true },
  };
}

export default function PortfolioEditorPage() {
  const params = useParams();
  const router = useRouter();
  const { addToast } = useToast();
  const projectId = params.id as string;
  const isNew = projectId === "new" || !projectId;

  const [project, setProject] = useState<PortfolioItem | null>(() => (isNew ? blankProject() : null));
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "content" | "media" | "seo">("overview");

  // Media Picker
  const [mediaPickerOpen, setMediaPickerOpen] = useState(false);
  const [mediaPickerTarget, setMediaPickerTarget] = useState<
    | { kind: "thumbnail" }
    | { kind: "featuredImage" }
    | { kind: "heroImage" }
    | { kind: "desktopAdd" }
    | { kind: "desktopReplace"; index: number }
    | { kind: "mobileAdd" }
    | { kind: "mobileReplace"; index: number }
    | { kind: "galleryAdd" }
    | { kind: "galleryReplace"; index: number }
  >({ kind: "thumbnail" });

  useEffect(() => {
    if (isNew) return;
    let alive = true;
    adminClient.getProject(projectId).then((data) => {
      if (!alive) return;
      if (data) setProject(data);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [projectId, isNew]);

  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#FF5A00] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="p-8 text-center">
        <p className="text-sm font-semibold text-red-600">Project not found.</p>
        <Link href="/admin/portfolio" className="text-xs text-[#FF5A00] underline mt-2 inline-block">
          Return to Portfolio
        </Link>
      </div>
    );
  }

  const handleSave = async (publish: boolean = false) => {
    setSaving(true);
    const updated: PortfolioItem = {
      ...project,
      status: publish ? "Published" : project.status,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    let saved: PortfolioItem;
    try {
      saved = await adminClient.saveProject(updated);
    } catch (err) {
      setSaving(false);
      addToast({ title: "Save failed", message: errorMessage(err), type: "error" });
      return;
    }
    setProject(saved);
    setSaving(false);
    addToast({
      title: publish ? "Project Published" : "Project Saved",
      message: `Changes for "${saved.name}" updated successfully.`,
      type: "success",
    });
    if (isNew) {
      router.push(`/admin/portfolio/${saved.id}`);
    }
  };

  return (
    <div className="space-y-6">
      <AdminHeader
        title={isNew ? "Create Portfolio Project" : `Edit: ${project.name}`}
        subtitle="Manage project details, screenshots, technical breakdown, and case study content"
        breadcrumbs={[{ label: "Portfolio", href: "/admin/portfolio" }, { label: project.name }]}
        actions={
          <div className="flex items-center gap-2">
            <Link
              href="/admin/portfolio"
              className="px-3.5 py-2 border border-[#E8E5E2] text-xs font-semibold rounded-lg text-[#4B5563] hover:bg-stone-50 transition-colors"
            >
              Cancel
            </Link>
            <button
              onClick={() => handleSave(false)}
              disabled={saving}
              className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-[#0B0B0F] text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Draft</span>
            </button>
            <button
              onClick={() => handleSave(true)}
              disabled={saving}
              className="px-4 py-2 bg-gradient-to-r from-[#FF5A00] to-[#FF8A3D] text-white text-xs font-semibold rounded-lg shadow-sm hover:opacity-95 transition-opacity flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Publish Live</span>
            </button>
          </div>
        }
      />

      {/* TABS */}
      <div className="flex border-b border-[#E8E5E2] bg-white rounded-t-xl px-4 pt-1">
        {(["overview", "content", "media", "seo"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-3 px-5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
              activeTab === tab
                ? "border-[#FF5A00] text-[#FF5A00]"
                : "border-transparent text-[#4B5563] hover:text-[#0B0B0F]"
            }`}
          >
            {tab === "overview"
              ? "1. Overview & Type"
              : tab === "content"
              ? "2. Case Study Breakdown"
              : tab === "media"
              ? "3. Screenshots & Assets"
              : "4. SEO & Linkage"}
          </button>
        ))}
      </div>

      {/* FORM BODY */}
      <div className="bg-white rounded-b-xl border border-[#E8E5E2] border-t-0 p-6 space-y-6">
        {activeTab === "overview" && (
          <div className="space-y-4 max-w-3xl text-xs">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-[#0B0B0F] mb-1">Project Name</label>
                <input
                  type="text"
                  value={project.name}
                  onChange={(e) => setProject({ ...project, name: e.target.value })}
                  className="w-full px-3 py-2 border border-[#E8E5E2] rounded-lg text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#0B0B0F] mb-1">URL Slug</label>
                <input
                  type="text"
                  value={project.slug}
                  onChange={(e) => setProject({ ...project, slug: e.target.value })}
                  className="w-full px-3 py-2 border border-[#E8E5E2] rounded-lg text-xs font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block font-semibold text-[#0B0B0F] mb-1">Project Kind</label>
                <select
                  value={project.projectType}
                  onChange={(e) => setProject({ ...project, projectType: e.target.value as ProjectKind })}
                  className="w-full px-3 py-2 border border-[#E8E5E2] rounded-lg text-xs font-medium"
                >
                  <option value="REAL PROJECT">REAL PROJECT (Production)</option>
                  <option value="STAGING">STAGING</option>
                  <option value="IN DEVELOPMENT">IN DEVELOPMENT</option>
                  <option value="PROTOTYPE">PROTOTYPE</option>
                  <option value="CONCEPT">CONCEPT</option>
                </select>
                <p className="text-[10px] text-stone-400 mt-1">Truthful status shown on public cards &amp; case studies</p>
              </div>

              <div>
                <label className="block font-semibold text-[#0B0B0F] mb-1">Display Order</label>
                <input
                  type="number"
                  min={0}
                  max={9999}
                  value={project.displayOrder ?? 0}
                  onChange={(e) => setProject({ ...project, displayOrder: Number(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-[#E8E5E2] rounded-lg text-xs font-mono"
                />
                <p className="text-[10px] text-stone-400 mt-1">Lower numbers appear first in Portfolio</p>
              </div>

              <div>
                <label className="block font-semibold text-[#0B0B0F] mb-1">Category</label>
                <input
                  type="text"
                  value={project.category}
                  onChange={(e) => setProject({ ...project, category: e.target.value })}
                  placeholder="e.g. ERP / SaaS, Web Platform"
                  className="w-full px-3 py-2 border border-[#E8E5E2] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#0B0B0F] mb-1">Industry</label>
                <input
                  type="text"
                  value={project.industry}
                  onChange={(e) => setProject({ ...project, industry: e.target.value })}
                  placeholder="e.g. EdTech, Operations"
                  className="w-full px-3 py-2 border border-[#E8E5E2] rounded-lg text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#0B0B0F] mb-1">Short Description (Card Summary)</label>
              <textarea
                rows={2}
                value={project.shortDescription}
                onChange={(e) => setProject({ ...project, shortDescription: e.target.value })}
                className="w-full px-3 py-2 border border-[#E8E5E2] rounded-lg text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#0B0B0F] mb-1">Full Executive Overview</label>
              <textarea
                rows={4}
                value={project.fullDescription}
                onChange={(e) => setProject({ ...project, fullDescription: e.target.value })}
                className="w-full px-3 py-2 border border-[#E8E5E2] rounded-lg text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-[#0B0B0F] mb-1">Technologies Used (Comma-separated)</label>
                <input
                  type="text"
                  value={project.technologies.join(", ")}
                  onChange={(e) =>
                    setProject({
                      ...project,
                      technologies: e.target.value.split(",").map((t) => t.trim()).filter(Boolean),
                    })
                  }
                  className="w-full px-3 py-2 border border-[#E8E5E2] rounded-lg text-xs font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#0B0B0F] mb-1">Services Provided (Comma-separated)</label>
                <input
                  type="text"
                  value={project.services.join(", ")}
                  onChange={(e) =>
                    setProject({
                      ...project,
                      services: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                    })
                  }
                  className="w-full px-3 py-2 border border-[#E8E5E2] rounded-lg text-xs"
                />
              </div>
            </div>

            {/* Proprietary Product & SaaS Pricing Controls */}
            <div className="p-4 rounded-xl bg-[#FFF9F4] border border-[#E8E5E2] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xs font-bold text-[#0B0B0F]">KASH Own Product &amp; SaaS Pricing</h3>
                  <p className="text-[11px] text-[#4B5563]">
                    Enable for proprietary KASH SaaS products (displayed under the Own Products section on /portfolio). Official Website &amp; Free Trial buttons only activate publicly once Project Maturity is set to REAL PROJECT.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 font-semibold text-[#0B0B0F] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(project.isOwnProduct)}
                    onChange={(e) => setProject({ ...project, isOwnProduct: e.target.checked })}
                    className="h-4 w-4 accent-[#FF5A00] rounded"
                  />
                  <span>Own Product</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#0B0B0F] mb-1">Ownership Label</label>
                  <input
                    type="text"
                    placeholder="KASH Technology Proprietary SaaS"
                    value={project.ownershipLabel ?? ""}
                    onChange={(e) => setProject({ ...project, ownershipLabel: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8E5E2] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0B0B0F] mb-1">Target Customers</label>
                  <input
                    type="text"
                    placeholder="Restaurants, cafés, pizza outlets, bakeries and food businesses"
                    value={project.targetCustomers ?? ""}
                    onChange={(e) => setProject({ ...project, targetCustomers: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8E5E2] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0B0B0F] mb-1">Pricing Display Label</label>
                  <input
                    type="text"
                    placeholder="From ₹2,499 / year"
                    value={project.pricingLabel ?? ""}
                    onChange={(e) => setProject({ ...project, pricingLabel: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8E5E2] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0B0B0F] mb-1">Annual Price (INR, numeric for SEO schema)</label>
                  <input
                    type="number"
                    min={0}
                    placeholder="2499"
                    value={project.annualPriceInr ?? ""}
                    onChange={(e) =>
                      setProject({
                        ...project,
                        annualPriceInr: e.target.value ? Number(e.target.value) : undefined,
                      })
                    }
                    className="w-full px-3 py-2 bg-white border border-[#E8E5E2] rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0B0B0F] mb-1">Free Trial Label</label>
                  <input
                    type="text"
                    placeholder="7-day free trial"
                    value={project.freeTrialLabel ?? ""}
                    onChange={(e) => setProject({ ...project, freeTrialLabel: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8E5E2] rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0B0B0F] mb-1">Official Free Trial URL (only when launched)</label>
                  <input
                    type="url"
                    placeholder="Leave empty while in Staging / Pre-launch"
                    value={project.trialUrl ?? ""}
                    onChange={(e) => setProject({ ...project, trialUrl: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#E8E5E2] rounded-lg text-xs font-mono"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "content" && (
          <div className="space-y-5 max-w-3xl text-xs">
            {/* Problem Statements */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="font-semibold text-[#0B0B0F]">Client Challenges / Problems</label>
                <button
                  type="button"
                  onClick={() => setProject({ ...project, problem: [...project.problem, ""] })}
                  className="text-[#FF5A00] font-semibold text-[11px] hover:underline flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> Add Challenge
                </button>
              </div>
              {project.problem.map((prob, idx) => (
                <div key={idx} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={prob}
                    onChange={(e) => {
                      const updated = [...project.problem];
                      updated[idx] = e.target.value;
                      setProject({ ...project, problem: updated });
                    }}
                    placeholder="Describe specific friction or problem"
                    className="flex-1 px-3 py-1.5 border border-[#E8E5E2] rounded-lg text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const updated = project.problem.filter((_, i) => i !== idx);
                      setProject({ ...project, problem: updated });
                    }}
                    className="p-1.5 text-stone-400 hover:text-red-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Solutions Delivered */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="font-semibold text-[#0B0B0F]">Engineered Solutions</label>
                <button
                  type="button"
                  onClick={() => setProject({ ...project, solution: [...project.solution, ""] })}
                  className="text-[#FF5A00] font-semibold text-[11px] hover:underline flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> Add Solution
                </button>
              </div>
              {project.solution.map((sol, idx) => (
                <div key={idx} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={sol}
                    onChange={(e) => {
                      const updated = [...project.solution];
                      updated[idx] = e.target.value;
                      setProject({ ...project, solution: updated });
                    }}
                    placeholder="Describe technical implementation delivered"
                    className="flex-1 px-3 py-1.5 border border-[#E8E5E2] rounded-lg text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const updated = project.solution.filter((_, i) => i !== idx);
                      setProject({ ...project, solution: updated });
                    }}
                    className="p-1.5 text-stone-400 hover:text-red-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Architecture Highlights */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="font-semibold text-[#0B0B0F]">Architecture & Tech Highlights</label>
                <button
                  type="button"
                  onClick={() =>
                    setProject({
                      ...project,
                      architecture: [...project.architecture, { label: "Layer", description: "Details" }],
                    })
                  }
                  className="text-[#FF5A00] font-semibold text-[11px] hover:underline flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> Add Highlight
                </button>
              </div>
              {project.architecture.map((arch, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 mb-2">
                  <input
                    type="text"
                    value={arch.label}
                    onChange={(e) => {
                      const updated = [...project.architecture];
                      updated[idx].label = e.target.value;
                      setProject({ ...project, architecture: updated });
                    }}
                    placeholder="Layer / Area"
                    className="col-span-4 px-3 py-1.5 border border-[#E8E5E2] rounded-lg text-xs font-semibold"
                  />
                  <input
                    type="text"
                    value={arch.description}
                    onChange={(e) => {
                      const updated = [...project.architecture];
                      updated[idx].description = e.target.value;
                      setProject({ ...project, architecture: updated });
                    }}
                    placeholder="Implementation specification"
                    className="col-span-7 px-3 py-1.5 border border-[#E8E5E2] rounded-lg text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const updated = project.architecture.filter((_, i) => i !== idx);
                      setProject({ ...project, architecture: updated });
                    }}
                    className="col-span-1 p-1.5 text-stone-400 hover:text-red-600 flex items-center justify-center"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "media" && (
          <div className="space-y-8 max-w-4xl text-xs">
            {/* Project Cover Image */}
            <div className="p-4 rounded-xl border border-[#E8E5E2] bg-stone-50/40 space-y-3">
              <label className="block font-bold text-[#0B0B0F]">Project Cover Image (16:9 Portfolio Card)</label>
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div className="w-40 aspect-video bg-stone-100 rounded-lg overflow-hidden relative border border-[#E8E5E2] shrink-0">
                  {project.thumbnail ? (
                    <Image src={project.thumbnail} alt={project.coverAlt || "Cover"} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-stone-400">No image</div>
                  )}
                </div>
                <div className="flex-1 w-full space-y-2">
                  <input
                    type="text"
                    value={project.thumbnail}
                    onChange={(e) => setProject({ ...project, thumbnail: e.target.value })}
                    placeholder="/images/projects/..."
                    className="w-full px-3 py-1.5 border border-[#E8E5E2] rounded-lg font-mono text-[11px] bg-white"
                  />
                  <input
                    type="text"
                    value={project.coverAlt || ""}
                    onChange={(e) => setProject({ ...project, coverAlt: e.target.value })}
                    placeholder="Cover alternative text (accessibility & SEO)"
                    className="w-full px-3 py-1.5 border border-[#E8E5E2] rounded-lg text-xs bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setMediaPickerTarget({ kind: "thumbnail" });
                      setMediaPickerOpen(true);
                    }}
                    className="px-3 py-1.5 bg-[#FFF3E9] text-[#FF5A00] font-semibold rounded-lg hover:bg-[#FF5A00] hover:text-white transition-colors"
                  >
                    {project.thumbnail ? "Replace from Media Library" : "Choose from Media Library"}
                  </button>
                </div>
              </div>
            </div>

            {/* Featured Homepage Controls & Optional Image Override */}
            <div className="p-4 rounded-xl border border-[#E8E5E2] bg-stone-50/40 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-[#E8E5E2]">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(project.featuredOnHomepage)}
                    onChange={(e) => setProject({ ...project, featuredOnHomepage: e.target.checked })}
                    className="rounded border-[#E8E5E2] text-[#FF5A00] focus:ring-[#FF5A00]"
                  />
                  <div>
                    <span className="font-bold text-[#0B0B0F] block">Featured on Homepage</span>
                    <span className="text-[11px] text-stone-500">Show this published project in the homepage 6-project showcase</span>
                  </div>
                </label>
                <div className="flex items-center gap-2">
                  <label className="text-[11px] font-semibold text-stone-600">Featured Order</label>
                  <input
                    type="number"
                    min={0}
                    max={999}
                    value={project.featuredOrder ?? 0}
                    onChange={(e) => setProject({ ...project, featuredOrder: Number(e.target.value) || 0 })}
                    className="w-20 px-2.5 py-1 border border-[#E8E5E2] rounded-lg text-xs bg-white font-mono"
                  />
                </div>
              </div>

              <label className="block font-bold text-[#0B0B0F]">Featured Homepage Image (Optional Override)</label>
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div className="w-40 aspect-video bg-stone-100 rounded-lg overflow-hidden relative border border-[#E8E5E2] shrink-0">
                  {project.featuredImage ? (
                    <Image src={project.featuredImage} alt="Featured" fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-stone-400 text-[11px]">Uses cover</div>
                  )}
                </div>
                <div className="flex-1 w-full space-y-2">
                  <input
                    type="text"
                    value={project.featuredImage || ""}
                    onChange={(e) => setProject({ ...project, featuredImage: e.target.value })}
                    placeholder="Leave blank to reuse cover image"
                    className="w-full px-3 py-1.5 border border-[#E8E5E2] rounded-lg font-mono text-[11px] bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setMediaPickerTarget({ kind: "featuredImage" });
                      setMediaPickerOpen(true);
                    }}
                    className="px-3 py-1.5 bg-[#FFF3E9] text-[#FF5A00] font-semibold rounded-lg hover:bg-[#FF5A00] hover:text-white transition-colors"
                  >
                    Choose / Replace from Media Library
                  </button>
                </div>
              </div>
            </div>

            {/* Case Study Hero Image */}
            <div className="p-4 rounded-xl border border-[#E8E5E2] bg-stone-50/40 space-y-3">
              <label className="block font-bold text-[#0B0B0F]">Case Study Hero Image</label>
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div className="w-40 aspect-video bg-stone-100 rounded-lg overflow-hidden relative border border-[#E8E5E2] shrink-0">
                  {project.heroImage ? (
                    <Image src={project.heroImage} alt={project.heroAlt || "Hero"} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-stone-400">No image</div>
                  )}
                </div>
                <div className="flex-1 w-full space-y-2">
                  <input
                    type="text"
                    value={project.heroImage}
                    onChange={(e) => setProject({ ...project, heroImage: e.target.value })}
                    placeholder="/images/projects/..."
                    className="w-full px-3 py-1.5 border border-[#E8E5E2] rounded-lg font-mono text-[11px] bg-white"
                  />
                  <input
                    type="text"
                    value={project.heroAlt || ""}
                    onChange={(e) => setProject({ ...project, heroAlt: e.target.value })}
                    placeholder="Hero image alternative text"
                    className="w-full px-3 py-1.5 border border-[#E8E5E2] rounded-lg text-xs bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setMediaPickerTarget({ kind: "heroImage" });
                      setMediaPickerOpen(true);
                    }}
                    className="px-3 py-1.5 bg-[#FFF3E9] text-[#FF5A00] font-semibold rounded-lg hover:bg-[#FF5A00] hover:text-white transition-colors"
                  >
                    {project.heroImage ? "Replace from Media Library" : "Choose from Media Library"}
                  </button>
                </div>
              </div>
            </div>

            {/* Desktop Screenshots */}
            <div className="p-4 rounded-xl border border-[#E8E5E2] bg-stone-50/40 space-y-3">
              <div className="flex items-center justify-between">
                <label className="font-bold text-[#0B0B0F]">Desktop Application Screenshots</label>
                <button
                  type="button"
                  onClick={() => {
                    setMediaPickerTarget({ kind: "desktopAdd" });
                    setMediaPickerOpen(true);
                  }}
                  className="px-3 py-1.5 bg-[#0B0B0F] text-white font-semibold rounded-lg hover:bg-[#FF5A00] transition-colors flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> Add Desktop Screenshot
                </button>
              </div>
              {(project.desktopScreenshots || []).map((shot, idx, arr) => (
                <div key={idx} className="flex flex-col sm:flex-row gap-3 p-3 bg-white rounded-lg border border-[#E8E5E2] items-start">
                  <div className="w-28 aspect-video bg-stone-100 rounded overflow-hidden relative shrink-0 border border-[#E8E5E2]">
                    <Image src={shot.url} alt={shot.alt || "Desktop screenshot"} fill className="object-cover" />
                  </div>
                  <div className="flex-1 w-full space-y-1.5">
                    <input
                      type="text"
                      value={shot.alt || ""}
                      onChange={(e) => {
                        const next = [...arr];
                        next[idx] = { ...shot, alt: e.target.value };
                        setProject({ ...project, desktopScreenshots: next });
                      }}
                      placeholder="Alternative text"
                      className="w-full px-2.5 py-1 border border-[#E8E5E2] rounded text-xs"
                    />
                    <input
                      type="text"
                      value={shot.caption || ""}
                      onChange={(e) => {
                        const next = [...arr];
                        next[idx] = { ...shot, caption: e.target.value };
                        setProject({ ...project, desktopScreenshots: next });
                      }}
                      placeholder="Caption (optional)"
                      className="w-full px-2.5 py-1 border border-[#E8E5E2] rounded text-xs"
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <button type="button" disabled={idx === 0} onClick={() => { const n = [...arr]; [n[idx - 1], n[idx]] = [n[idx], n[idx - 1]]; setProject({ ...project, desktopScreenshots: n }); }} className="px-2 py-1 border rounded text-[10px] disabled:opacity-30">↑</button>
                    <button type="button" disabled={idx === arr.length - 1} onClick={() => { const n = [...arr]; [n[idx + 1], n[idx]] = [n[idx], n[idx + 1]]; setProject({ ...project, desktopScreenshots: n }); }} className="px-2 py-1 border rounded text-[10px] disabled:opacity-30">↓</button>
                    <button type="button" onClick={() => { setMediaPickerTarget({ kind: "desktopReplace", index: idx }); setMediaPickerOpen(true); }} className="px-2 py-1 bg-[#FFF3E9] text-[#FF5A00] rounded text-[10px] font-semibold">Replace</button>
                    <button type="button" onClick={() => setProject({ ...project, desktopScreenshots: arr.filter((_, i) => i !== idx) })} className="p-1 text-stone-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Screenshots */}
            <div className="p-4 rounded-xl border border-[#E8E5E2] bg-stone-50/40 space-y-3">
              <div className="flex items-center justify-between">
                <label className="font-bold text-[#0B0B0F]">Mobile Application Screenshots</label>
                <button
                  type="button"
                  onClick={() => {
                    setMediaPickerTarget({ kind: "mobileAdd" });
                    setMediaPickerOpen(true);
                  }}
                  className="px-3 py-1.5 bg-[#0B0B0F] text-white font-semibold rounded-lg hover:bg-[#FF5A00] transition-colors flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> Add Mobile Screenshot
                </button>
              </div>
              {(project.mobileScreenshots || []).map((shot, idx, arr) => (
                <div key={idx} className="flex flex-col sm:flex-row gap-3 p-3 bg-white rounded-lg border border-[#E8E5E2] items-start">
                  <div className="w-16 aspect-[9/16] bg-stone-100 rounded overflow-hidden relative shrink-0 border border-[#E8E5E2]">
                    <Image src={shot.url} alt={shot.alt || "Mobile screenshot"} fill className="object-cover" />
                  </div>
                  <div className="flex-1 w-full space-y-1.5">
                    <input
                      type="text"
                      value={shot.alt || ""}
                      onChange={(e) => {
                        const next = [...arr];
                        next[idx] = { ...shot, alt: e.target.value };
                        setProject({ ...project, mobileScreenshots: next });
                      }}
                      placeholder="Alternative text"
                      className="w-full px-2.5 py-1 border border-[#E8E5E2] rounded text-xs"
                    />
                    <input
                      type="text"
                      value={shot.caption || ""}
                      onChange={(e) => {
                        const next = [...arr];
                        next[idx] = { ...shot, caption: e.target.value };
                        setProject({ ...project, mobileScreenshots: next });
                      }}
                      placeholder="Caption (optional)"
                      className="w-full px-2.5 py-1 border border-[#E8E5E2] rounded text-xs"
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <button type="button" disabled={idx === 0} onClick={() => { const n = [...arr]; [n[idx - 1], n[idx]] = [n[idx], n[idx - 1]]; setProject({ ...project, mobileScreenshots: n }); }} className="px-2 py-1 border rounded text-[10px] disabled:opacity-30">↑</button>
                    <button type="button" disabled={idx === arr.length - 1} onClick={() => { const n = [...arr]; [n[idx + 1], n[idx]] = [n[idx], n[idx + 1]]; setProject({ ...project, mobileScreenshots: n }); }} className="px-2 py-1 border rounded text-[10px] disabled:opacity-30">↓</button>
                    <button type="button" onClick={() => { setMediaPickerTarget({ kind: "mobileReplace", index: idx }); setMediaPickerOpen(true); }} className="px-2 py-1 bg-[#FFF3E9] text-[#FF5A00] rounded text-[10px] font-semibold">Replace</button>
                    <button type="button" onClick={() => setProject({ ...project, mobileScreenshots: arr.filter((_, i) => i !== idx) })} className="p-1 text-stone-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Project Gallery */}
            <div className="p-4 rounded-xl border border-[#E8E5E2] bg-stone-50/40 space-y-3">
              <div className="flex items-center justify-between">
                <label className="font-bold text-[#0B0B0F]">Additional Project Gallery</label>
                <button
                  type="button"
                  onClick={() => {
                    setMediaPickerTarget({ kind: "galleryAdd" });
                    setMediaPickerOpen(true);
                  }}
                  className="px-3 py-1.5 bg-[#0B0B0F] text-white font-semibold rounded-lg hover:bg-[#FF5A00] transition-colors flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> Add Gallery Image
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(project.gallery || []).map((url, idx, arr) => (
                  <div key={idx} className="flex items-center gap-3 p-2.5 bg-white rounded-lg border border-[#E8E5E2]">
                    <div className="w-24 aspect-video bg-stone-100 rounded overflow-hidden relative shrink-0 border border-[#E8E5E2]">
                      <Image src={url} alt={`Gallery ${idx + 1}`} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-mono text-stone-500 truncate">{url}</p>
                      <div className="flex items-center gap-1 mt-1.5">
                        <button type="button" disabled={idx === 0} onClick={() => { const n = [...arr]; [n[idx - 1], n[idx]] = [n[idx], n[idx - 1]]; setProject({ ...project, gallery: n }); }} className="px-1.5 py-0.5 border rounded text-[10px] disabled:opacity-30">↑</button>
                        <button type="button" disabled={idx === arr.length - 1} onClick={() => { const n = [...arr]; [n[idx + 1], n[idx]] = [n[idx], n[idx + 1]]; setProject({ ...project, gallery: n }); }} className="px-1.5 py-0.5 border rounded text-[10px] disabled:opacity-30">↓</button>
                        <button type="button" onClick={() => { setMediaPickerTarget({ kind: "galleryReplace", index: idx }); setMediaPickerOpen(true); }} className="px-2 py-0.5 bg-[#FFF3E9] text-[#FF5A00] rounded text-[10px] font-semibold">Replace</button>
                        <button type="button" onClick={() => setProject({ ...project, gallery: arr.filter((_, i) => i !== idx) })} className="p-0.5 text-stone-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "seo" && (
          <div className="space-y-4 max-w-2xl text-xs">
            <div>
              <label className="block font-semibold text-[#0B0B0F] mb-1">Click Behaviour on Public Cards</label>
              <select
                value={project.clickBehaviour}
                onChange={(e) => setProject({ ...project, clickBehaviour: e.target.value as PortfolioItem["clickBehaviour"] })}
                className="w-full px-3 py-2 border border-[#E8E5E2] rounded-lg text-xs"
              >
                <option value="Open Case Study">Open Dedicated Case Study Page</option>
                <option value="External Website">Open External Client Website (New Tab)</option>
                <option value="Modal">Open Quickview Modal</option>
                <option value="No Link">No Link (Display Only)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-[#0B0B0F] mb-1">External Live URL (Optional)</label>
              <input
                type="text"
                placeholder="https://example.com"
                value={project.externalUrl || ""}
                onChange={(e) => setProject({ ...project, externalUrl: e.target.value })}
                className="w-full px-3 py-1.5 border border-[#E8E5E2] rounded-lg text-xs font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#0B0B0F] mb-1">Case Study SEO Title</label>
              <input
                type="text"
                value={project.seo.title}
                onChange={(e) => setProject({ ...project, seo: { ...project.seo, title: e.target.value } })}
                className="w-full px-3 py-1.5 border border-[#E8E5E2] rounded-lg text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#0B0B0F] mb-1">Meta Description</label>
              <textarea
                rows={3}
                value={project.seo.metaDescription}
                onChange={(e) =>
                  setProject({ ...project, seo: { ...project.seo, metaDescription: e.target.value } })
                }
                className="w-full px-3 py-1.5 border border-[#E8E5E2] rounded-lg text-xs"
              />
            </div>
          </div>
        )}
      </div>

      {/* Media Picker Modal */}
      <MediaPickerModal
        isOpen={mediaPickerOpen}
        onClose={() => setMediaPickerOpen(false)}
        onSelect={(media) => {
          if (mediaPickerTarget.kind === "thumbnail") {
            setProject({ ...project, thumbnail: media.url, coverAlt: project.coverAlt || media.altText || "" });
          } else if (mediaPickerTarget.kind === "featuredImage") {
            setProject({ ...project, featuredImage: media.url });
          } else if (mediaPickerTarget.kind === "heroImage") {
            setProject({ ...project, heroImage: media.url, heroAlt: project.heroAlt || media.altText || "" });
          } else if (mediaPickerTarget.kind === "desktopAdd") {
            setProject({
              ...project,
              desktopScreenshots: [...(project.desktopScreenshots || []), { url: media.url, alt: media.altText || "", caption: "" }],
            });
          } else if (mediaPickerTarget.kind === "desktopReplace") {
            const next = [...(project.desktopScreenshots || [])];
            if (next[mediaPickerTarget.index]) {
              next[mediaPickerTarget.index] = { ...next[mediaPickerTarget.index], url: media.url };
            }
            setProject({ ...project, desktopScreenshots: next });
          } else if (mediaPickerTarget.kind === "mobileAdd") {
            setProject({
              ...project,
              mobileScreenshots: [...(project.mobileScreenshots || []), { url: media.url, alt: media.altText || "", caption: "" }],
            });
          } else if (mediaPickerTarget.kind === "mobileReplace") {
            const next = [...(project.mobileScreenshots || [])];
            if (next[mediaPickerTarget.index]) {
              next[mediaPickerTarget.index] = { ...next[mediaPickerTarget.index], url: media.url };
            }
            setProject({ ...project, mobileScreenshots: next });
          } else if (mediaPickerTarget.kind === "galleryAdd") {
            setProject({ ...project, gallery: [...(project.gallery || []), media.url] });
          } else if (mediaPickerTarget.kind === "galleryReplace") {
            const next = [...(project.gallery || [])];
            next[mediaPickerTarget.index] = media.url;
            setProject({ ...project, gallery: next });
          }
        }}
      />
    </div>
  );
}
