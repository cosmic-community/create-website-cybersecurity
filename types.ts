// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface SiteSettings extends CosmicObject {
  type: 'site-settings';
  metadata: {
    company_name?: string;
    tagline?: string;
    logo?: CosmicImage;
    contact_email?: string;
    contact_phone?: string;
    address?: string;
    linkedin_url?: string;
    twitter_url?: string;
    default_seo_title?: string;
    default_meta_description?: string;
    default_og_image?: CosmicImage;
    organization_schema?: string;
  };
}

export interface Category extends CosmicObject {
  type: 'categories';
  metadata: {
    name?: string;
    description?: string;
  };
}

export interface Service extends CosmicObject {
  type: 'services';
  metadata: {
    title?: string;
    icon_emoji?: string;
    summary?: string;
    full_description?: string;
    key_features?: string[] | string;
    featured_image?: CosmicImage;
    seo_title?: string;
    meta_description?: string;
    keywords?: string;
    structured_data?: string;
  };
}

export interface Insight extends CosmicObject {
  type: 'insights';
  metadata: {
    title?: string;
    excerpt?: string;
    content?: string;
    author?: string;
    category?: Category;
    featured_image?: CosmicImage;
    publish_date?: string;
    seo_title?: string;
    meta_description?: string;
    keywords?: string;
    og_image?: CosmicImage;
    article_schema?: string;
  };
}

export type CertificateStatus = 'Active' | 'Expired' | 'Revoked' | string;

export interface Certificate extends CosmicObject {
  type: 'certificates';
  metadata: {
    certificate_id?: string;
    organization_name?: string;
    certification_standard?: string;
    status_value?: CertificateStatus;
    scope?: string;
    issue_date?: string;
    expiry_date?: string;
    issued_by?: string;
    qr_validation_url?: string;
    certificate_document?: CosmicImage;
    badge_image?: CosmicImage;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}