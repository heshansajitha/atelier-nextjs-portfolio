import { faBluesky, faGithub, faLinkedinIn, faMastodon, faXTwitter, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { portfolio } from "@/config/portfolio.config";
import { Icon } from "@/components/ui/Icon";

const catalog = [
  ["github", "GitHub", faGithub],
  ["linkedin", "LinkedIn", faLinkedinIn],
  ["x", "X", faXTwitter],
  ["mastodon", "Mastodon", faMastodon],
  ["bluesky", "Bluesky", faBluesky],
  ["youtube", "YouTube", faYoutube],
] as const;

export function SocialLinks() {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-1 p-0">
      {catalog
        .filter(([key]) => portfolio.social[key])
        .map(([key, label, icon]) => (
          <li key={key}>
            <a className="iconbtn" href={portfolio.social[key]} target="_blank" rel="noreferrer me" aria-label={label}>
              <Icon icon={icon} size={17} />
            </a>
          </li>
        ))}
    </ul>
  );
}
