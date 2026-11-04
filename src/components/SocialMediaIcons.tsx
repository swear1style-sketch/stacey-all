import React from "react";
import { Linkedin, Instagram, Youtube } from "lucide-react";

export interface SocialLink {
  name: string;
  url: string;
  ariaLabel: string;
}

export const verifiedSocialLinks: SocialLink[] = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/staceysoans/",
    ariaLabel: "Stacey Soans on LinkedIn",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/stacey.soans/",
    ariaLabel: "Stacey Soans on Instagram",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@StaceySoansGolf",
    ariaLabel: "Stacey Soans on YouTube",
  },
  {
    name: "X",
    url: "https://x.com/Staceysoans",
    ariaLabel: "Stacey Soans on X (formerly Twitter)",
  },
];

interface SocialMediaIconsProps {
  className?: string;
  iconClassName?: string;
  showLabels?: boolean;
}

export const SocialMediaIcons: React.FC<SocialMediaIconsProps> = ({
  className = "flex items-center gap-3",
  iconClassName = "w-4 h-4",
  showLabels = false,
}) => {
  return (
    <div className={className} role="list" aria-label="Social media profiles">
      {verifiedSocialLinks.map((item) => (
        <a
          key={item.name}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.ariaLabel}
          title={item.ariaLabel}
          className="text-white/80 hover:text-[#f97316] hover:scale-110 active:scale-95 transition-all duration-200 inline-flex items-center gap-2 p-1.5 focus:outline-none focus:ring-1 focus:ring-[#f97316] rounded-sm"
        >
          {item.name === "LinkedIn" && <Linkedin className={iconClassName} />}
          {item.name === "Instagram" && <Instagram className={iconClassName} />}
          {item.name === "YouTube" && <Youtube className={iconClassName} />}
          {item.name === "X" && (
            <svg
              className={iconClassName}
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          )}
          {showLabels && (
            <span className="text-xs uppercase tracking-wider font-serif">
              {item.name}
            </span>
          )}
        </a>
      ))}
    </div>
  );
};

export default SocialMediaIcons;
