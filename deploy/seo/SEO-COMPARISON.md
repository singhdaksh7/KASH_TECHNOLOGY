# V6 CMS SEO comparison (production CMS rows vs optimized)

Source: production dump taken 2026-12-12 (read-only), restored to an isolated database. Canonicals are identical in every row.

| Page | Current title (len) | New title (len) | Desc len old→new |
|---|---|---|---|
| / | KASH Technology | Websites, Mobile Apps, Custom Software & Digital Marketing (76) | KASH Technology | Websites, Apps, Software & Marketing (54) | 186→133 |
| /ai-automation | AI & Business Automation Solutions Company | Delhi NCR | KASH Technology (72) | AI & Business Automation Solutions | KASH Technology (52) | 144→144 |
| /api-integration | Custom API Development & Systems Integration Company | KASH Technology (70) | API Development & Systems Integration | KASH Technology (55) | 140→140 |
| /baghpat | Website & Software Development Company in Baghpat | KASH Technology (67) | Website & Software Development in Baghpat | KASH Technology (59) | 151→151 |
| /baraut | Website & Custom Software Development in Baraut | KASH Technology (65) | Website & Custom Software in Baraut | KASH Technology (53) | 135→135 |
| /branding | Brand Strategy & Visual Identity Systems | KASH Technology (58) | Brand Strategy & Visual Identity Systems | KASH Technology (58) | 171→138 |
| /business-automation | Business Process Automation & Software Engineering | KASH Technology (68) | Business Process Automation Software | KASH Technology (54) | 145→145 |
| /contact | Contact KASH Technology — Start Your Project (44) | Contact KASH Technology — Start Your Project (44) | 169→156 |
| /crm-development | Custom CRM Software Development Company | Delhi NCR | KASH Technology (69) | Custom CRM Development in Delhi NCR | KASH Technology (53) | 142→142 |
| /custom-software-development | Custom Software Development Company in Delhi NCR & Western UP | KASH Technology (79) | Custom Software Development in Delhi NCR | KASH Technology (58) | 193→132 |
| /delhi-ncr | Website & Custom Software Development Company in Delhi NCR | KASH Technology (76) | Website & Custom Software in Delhi NCR | KASH Technology (56) | 152→152 |
| /ecommerce-development | E-Commerce Website & App Development | Delhi NCR | KASH Technology (66) | E-Commerce Website & App Development | KASH Technology (54) | 123→123 |
| /erp-development | Custom ERP Development Company in Delhi NCR & Western UP | KASH Technology (74) | Custom ERP Development in Delhi NCR | KASH Technology (53) | 138→138 |
| /ghaziabad | Website & Software Development Company in Ghaziabad | KASH Technology (69) | Website & Software Company in Ghaziabad | KASH Technology (57) | 146→146 |
| /greater-noida | Website & Custom Software Development in Greater Noida | KASH Technology (72) | Website & Custom Software in Greater Noida | KASH Technology (60) | 147→147 |
| /lead-generation | Lead Generation & Pipeline Automation Services | KASH Technology (64) | Lead Generation & Pipeline Automation | KASH Technology (55) | 158→158 |
| /meerut | Website & Custom Software Development Company in Meerut | KASH Technology (73) | Website & Custom Software in Meerut | KASH Technology (53) | 143→143 |
| /mobile-app-development | Mobile App Development Company in Delhi NCR | iOS & Android | KASH Technology (77) | Mobile App Development in Delhi NCR | KASH Technology (53) | 160→160 |
| /noida | Custom Software & App Development for Businesses in Noida | KASH Technology (75) | Custom Software & App Development in Noida | KASH Technology (60) | 136→136 |
| /performance-marketing | Performance Marketing Services | Meta & Google Ads | KASH Technology (68) | Performance Marketing: Meta & Google Ads | KASH Technology (58) | 153→153 |
| /saas-development | SaaS Application Development Company | Multi-Tenant Cloud Software | KASH Technology (84) | SaaS Application Development Company | KASH Technology (54) | 138→138 |
| /services | Services — Custom Technology Services for Growing Businesses | KASH Technology (78) | Custom Technology Services for Businesses | KASH Technology (59) | 174→146 |
| /social-media-management | Social Media Management Services | KASH Technology (50) | Social Media Management Services | KASH Technology (50) | 163→143 |
| /video-editing | Professional Video Editing Services | KASH Technology (53) | Professional Video Editing Services | KASH Technology (53) | 183→150 |
| /western-up | Website & Software Development Company in Western UP | KASH Technology (70) | Website & Software Company in Western UP | KASH Technology (58) | 150→150 |

Project pages (/work/*) are fitted in code at render time (no database change needed); only `/work/restroclik` has a CMS row change in the SQL.
