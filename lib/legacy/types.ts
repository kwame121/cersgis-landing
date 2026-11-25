export type LegacyExportFormat = 'cersgis-portal-published-v1' | 'cersgis-portal-published-v2';

export interface LegacyRecord<T extends Record<string, unknown>> {
  id: number;
  fields: T;
}

export interface LegacyBlogFields {
  title: string;
  text_summary: string;
  full_text: string;
  blog_date: string | null;
  system_date: string;
  image: string;
  image2: string;
}

export interface LegacyGalleryFields {
  title: string;
  component_description: string;
  tag: string;
  system_date: string;
  image: string;
}

export interface LegacyMapFields {
  title: string;
  map_description: string;
  map_date: string;
  system_date: string;
  map_image: string;
}

export interface LegacyProjectFields {
  title: string;
  project_description: string;
  application_developer: string;
  client: string;
  application_link: string | null;
  project_date: string | null;
  project_id: number;
  system_date: string;
  icon: string;
  image: string;
}

export interface LegacySliderFields {
  description: string;
  system_date: string;
  image: string;
}

export interface LegacyHomeProductFields {
  title: string;
  description: string;
  description2: string;
  product_link: string | null;
  system_date: string;
  image: string;
}

export interface LegacyHomeServiceFields {
  service: string;
  description: string;
  icon_class: string;
  system_date: string;
}

export interface LegacyWhoWeAreFields {
  who_we_are: string;
  system_date: string;
}

export interface LegacyWhoWeAreImageFields {
  description: string;
  system_date: string;
  image: string;
}

export interface LegacyCapabilityFields {
  title: string;
  component_description: string;
  system_date: string;
  image: string;
}

export interface LegacyIntroFields {
  introduction: string;
  system_date: string;
}

export interface LegacyTeamFields {
  name: string;
  designation: string;
  email: string;
  order_number: string;
  system_date: string;
  image: string;
}

export interface LegacyPublishedData {
  blog: LegacyRecord<LegacyBlogFields>[];
  gallery: LegacyRecord<LegacyGalleryFields>[];
  maps: LegacyRecord<LegacyMapFields>[];
  projects: LegacyRecord<LegacyProjectFields>[];
  homepage_slider: LegacyRecord<LegacySliderFields>[];
  homepage_products: LegacyRecord<LegacyHomeProductFields>[];
  homepage_services: LegacyRecord<LegacyHomeServiceFields>[];
  homepage_who_we_are: LegacyRecord<LegacyWhoWeAreFields>[];
  homepage_who_we_are_image: LegacyRecord<LegacyWhoWeAreImageFields>[];
  remote_sensing: LegacyRecord<LegacyCapabilityFields>[];
  remote_sensing_intro: LegacyRecord<LegacyIntroFields>[];
  gis_and_gps: LegacyRecord<LegacyCapabilityFields>[];
  team: LegacyRecord<LegacyTeamFields>[];
}

export interface LegacyPublishedExport {
  format: LegacyExportFormat;
  data: LegacyPublishedData;
}