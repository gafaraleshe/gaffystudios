
/*
 * Links — every link in one plain list: a small portrait, the social icons,
 * then each link on its own row.
 */

import {
  InstagramIcon,
  TwitterIcon,
  TikTokIcon,
  YouTubeIcon,
  SnapchatIcon,
  DiscordIcon,
  FacebookIcon,
  LinkedInIcon,
  GitHubIcon,
  YouTubeSubscribeIcon,
  CameraIcon,
  GlobeIcon,
  ComputerIcon,
  FilmIcon,
  ServerIcon,
  CodeIcon,
  PaletteIcon,
  MailIcon,
  AcademicIcon,
} from "@/components/LinkIcons";
import { Row, Rows, SimplePage } from "@/components/SiteChrome";

const socials = [
  {
    label: "Instagram",
    handle: "@gaffystudios",
    href: "https://instagram.com/gaffystudios",
    Icon: InstagramIcon,
  },
  {
    label: "Instagram — SHOTBYGAFAR",
    handle: "@shot.by.gafar",
    href: "https://instagram.com/shot.by.gafar",
    Icon: CameraIcon,
  },
  {
    label: "X / Twitter",
    handle: "@GafarAleshe",
    href: "https://x.com/GafarAleshe",
    Icon: TwitterIcon,
  },
  {
    label: "TikTok",
    handle: "@gafaraleshe",
    href: "https://tiktok.com/@gafaraleshe",
    Icon: TikTokIcon,
  },
  {
    label: "YouTube",
    handle: "@gafaraleshe",
    href: "https://www.youtube.com/@gafaraleshe",
    Icon: YouTubeIcon,
  },
  {
    label: "Snapchat",
    handle: "@gafaraleshe",
    href: "https://www.snapchat.com/add/gafaraleshe",
    Icon: SnapchatIcon,
  },
  {
    label: "Discord",
    handle: "Join server",
    href: "https://discord.gg/UeuVcW6J5G",
    Icon: DiscordIcon,
  },
  {
    label: "Facebook",
    handle: "Gafar Aleshe",
    href: "https://www.facebook.com/profile.php?id=61577047186240",
    Icon: FacebookIcon,
  },
  {
    label: "LinkedIn",
    handle: "gafaraleshe",
    href: "https://linkedin.com/in/gafaraleshe/",
    Icon: LinkedInIcon,
  },
  {
    label: "GitHub",
    handle: "gafaraleshe",
    href: "https://github.com/gafaraleshe",
    Icon: GitHubIcon,
  },
];

const features = [
  {
    label: "SHOTBYGAFAR",
    description: "Professional photography & videography — shotbygafar.com",
    href: "https://shotbygafar.com",
    Icon: CameraIcon,
  },
  {
    label: "Gafar Aleshe",
    description: "Personal brand, CV & dev portfolio — gafaraleshe.com",
    href: "https://www.gafaraleshe.com",
    Icon: GlobeIcon,
  },
  {
    label: "Films",
    description: "Coming soon",
    href: "/",
    Icon: FilmIcon,
  },
  {
    label: "Stills",
    description: "Concerts, events, football, lifestyle & brand photography",
    href: "/stills",
    Icon: CameraIcon,
  },
  {
    label: "Wallpapers",
    description: "Wallpaper packs, coming soon",
    href: "https://www.gafaraleshe.com/shop",
    Icon: PaletteIcon,
  },
  {
    label: "HermiteFlow",
    description: "CRM and invoicing for creative businesses",
    href: "https://flow.hermitelabs.com",
    Icon: CodeIcon,
  },
  {
    label: "LinkVault",
    description: "All your affiliate links, one storefront — earn worldwide",
    href: "https://github.com/gafaraleshe/linkvault",
    Icon: ServerIcon,
  },
  {
    label: "Subscribe on YouTube",
    description: "Tech tips, reviews, tutorials & lifestyle vlogs",
    href: "https://youtube.com/@gafaraleshe?sub_confirmation=1",
    Icon: YouTubeSubscribeIcon,
  },
  {
    label: "My PC Build Parts",
    description: "Full parts list on kit.co",
    href: "https://kit.co/gafaraleshe/pc-build",
    Icon: ComputerIcon,
  },
  {
    label: "Dehancer — Code GAFAR10",
    description: "10% off film-like colour grading tools",
    href: "https://www.dehancer.com/shop",
    Icon: FilmIcon,
  },
  {
    label: "Hostinger UK",
    description: "Web hosting deal via my referral",
    href: "https://hostinger.co.uk?referralcode=wjkgafararb2",
    Icon: ServerIcon,
  },
  {
    label: "Amazon Prime Student",
    description: "6-month trial via my student link",
    href: "https://www.amazon.co.uk/joinstudent?tag=gafaraleshe08-21",
    Icon: AcademicIcon,
  },
  {
    label: "FAQ",
    description: "Bookings, delivery, downloads & policies",
    href: "/faq",
    Icon: GlobeIcon,
  },
  {
    label: "Terms & Conditions",
    description: "Gaffy Studios Ltd — service & shop terms",
    href: "/terms",
    Icon: GlobeIcon,
  },
  {
    label: "Email Us",
    description: "contact@shotbygafar.com",
    href: "mailto:contact@shotbygafar.com",
    Icon: MailIcon,
  },
];

export default function Links() {
  return (
    <SimplePage title="Links" intro="Every Gaffy Studios link, in one place.">
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
        {socials.map(s => {
          const Icon = s.Icon;
          return (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              title={`${s.label} — ${s.handle}`}
              aria-label={s.label}
              className="text-white/70 transition-colors hover:text-white [&_svg]:h-[18px] [&_svg]:w-[18px]"
            >
              <Icon />
            </a>
          );
        })}
      </div>
      <Rows>
        {features.map(f => (
          <Row
            key={f.label}
            label={f.label}
            detail={f.description}
            href={f.href}
          />
        ))}
      </Rows>
    </SimplePage>
  );
}
