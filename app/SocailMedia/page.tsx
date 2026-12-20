import { LinkPreview } from "@/components/ui/link-preview";
import { socialLinks } from "@/components/Data";
import GitCalendar from "@/components/GitCalendar";

export const metadata = { title: "Social Media" };

export default function SocialMedia() {
  return (
    <>
      <section>
        <h3>
          Here are my{" "}
          <span className="font-bold text-primary-foreground">Social Media</span>{" "}
          profiles
        </h3>
        <div className="actions mt-[11px]">
          {socialLinks.map(({ name, url, icon }) => (
            <LinkPreview key={url} url={url} className="gap-2">{icon}{name}</LinkPreview>
          ))}
        </div>
      </section>
      <GitCalendar />
    </>
  );
}
