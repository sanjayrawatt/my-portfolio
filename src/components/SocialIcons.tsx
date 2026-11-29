import linkedinIcon from "../assets/img/nav-icon1.svg";
import leetcodeIcon from "../assets/img/nav-icon2.svg";
import githubIcon from "../assets/img/nav-icon3.svg";
import emailIcon from "../assets/img/nav-icon4.svg";
import { site } from "../data/site";

type SocialKey = "linkedin" | "github" | "leetcode" | "email";

const socials: Record<SocialKey, { href: string; icon: string; label: string }> = {
  linkedin: { href: site.links.linkedin, icon: linkedinIcon, label: "LinkedIn" },
  github: { href: site.links.github, icon: githubIcon, label: "GitHub" },
  leetcode: { href: site.links.leetcode, icon: leetcodeIcon, label: "LeetCode" },
  email: { href: `mailto:${site.email}`, icon: emailIcon, label: "Email" },
};

export function SocialIcons({ items }: { items: SocialKey[] }) {
  return (
    <div className="social-icon">
      {items.map((key) => {
        const { href, icon, label } = socials[key];
        const external = !href.startsWith("mailto:");
        return (
          <a
            key={key}
            href={href}
            aria-label={label}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          >
            <img src={icon} alt="" width={17} height={17} />
          </a>
        );
      })}
    </div>
  );
}
