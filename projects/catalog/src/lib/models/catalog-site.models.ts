import { CatalogLocale, CatalogMediaView, CatalogSeoView } from './catalog-core.models';
import { CatalogCategoryView } from './catalog-product.models';

export interface CatalogNavigationItemView {
  readonly id: string;
  readonly label: string;
  readonly path: string;
  readonly children?: readonly CatalogNavigationItemView[];
}

export interface CatalogContactView {
  readonly email: string;
  readonly phone: string;
  readonly address: string;
  readonly mapUrl?: string;
}

export interface CatalogSocialLinkView {
  readonly provider: 'FACEBOOK' | 'LINKEDIN' | 'YOUTUBE' | 'INSTAGRAM' | 'WHATSAPP';
  readonly url: string;
  readonly label: string;
}

export interface CatalogPublicLayoutBrand {
  readonly displayName?: string;
  readonly shortName?: string;
  readonly logoUrl?: string;
  readonly logoDarkUrl?: string;
  readonly faviconUrl?: string;
  readonly supportUrl?: string;
}

export interface CatalogPublicLayoutProfile {
  readonly code: string;
  readonly name: string;
  readonly layoutType: string;
  readonly navigationMode: string;
  readonly themeMode: string;
  readonly density: string;
  readonly topbarEnabled: boolean;
  readonly sidebarEnabled: boolean;
  readonly sidebarCollapsed: boolean;
  readonly footerEnabled: boolean;
  readonly breadcrumbEnabled: boolean;
  readonly commandBarEnabled: boolean;
  readonly rtlEnabled: boolean;
  readonly brand?: CatalogPublicLayoutBrand;
}

export interface CatalogPublicThemePrimaries {
  readonly text: string;
  readonly paper: string;
  readonly card: string;
  readonly accent: string;
  readonly amber: string;
  readonly red: string;
  readonly success: string;
  readonly info: string;
}

export interface CatalogPublicThemeChrome {
  readonly accentSoft?: string | null;
  readonly bg?: string | null;
  readonly border?: string | null;
  readonly borderStrong?: string | null;
  readonly hoverBg?: string | null;
  readonly activeBg?: string | null;
  readonly searchBg?: string | null;
  readonly searchBorder?: string | null;
  readonly searchText?: string | null;
  readonly searchPlaceholder?: string | null;
}

export interface CatalogPublicTheme {
  readonly id: string;
  readonly label: string;
  readonly base: string;
  readonly swatch: string;
  readonly primaries?: CatalogPublicThemePrimaries;
  readonly chromeOverrides?: CatalogPublicThemeChrome | null;
}

export interface CatalogPublicLayoutSizes {
  readonly spaceUnit: number;
  readonly radiusBase: number;
  readonly fontSizeBase: number;
  readonly headerHeight: number;
  readonly statusBarHeight: number;
  readonly railWidthCollapsed: number;
  readonly railWidthExpanded: number;
}

export interface CatalogPublicLayoutFonts {
  readonly bodyFamily: string;
  readonly headingFamily: string;
  readonly monoFamily: string;
  readonly fontSource: string;
  readonly fontUrl?: string | null;
  readonly fallbackStack: string;
}

export interface CatalogPublicLayout {
  readonly activeProfileCode: string;
  readonly availableProfiles: readonly CatalogPublicLayoutProfile[];
  readonly themes: readonly CatalogPublicTheme[];
  readonly sizes?: CatalogPublicLayoutSizes;
  readonly fonts?: CatalogPublicLayoutFonts;
}

export interface CatalogSiteView {
  readonly siteKey: string;
  readonly hostname: string;
  readonly name: string;
  readonly logo: CatalogMediaView;
  readonly supportedLocales: readonly CatalogLocale[];
  readonly defaultLocale: CatalogLocale;
  readonly navigation: readonly CatalogNavigationItemView[];
  readonly categoryNavigation: readonly CatalogCategoryView[];
  readonly contact: CatalogContactView;
  readonly socialLinks: readonly CatalogSocialLinkView[];
  readonly defaultSeo: CatalogSeoView;
  readonly layout: CatalogPublicLayout;
}
