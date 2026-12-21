import Head from "next/head";
import { useRouter } from "next/router";
import profile from "@/profile.json";
import { Portfolio } from "@/components/portfolio";

export default function Home() {
  const en = useRouter().locale === "en";
  const content = en ? profile.en : profile.pt;
  const title = profile.name + " · " + content.role;
  const url = profile.url + (en ? "/en" : "/");
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: content.role,
    knowsAbout: profile.skills,
    url,
  };

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={content.intro} />
        {profile.url.endsWith(".example.com") && <meta name="robots" content="noindex" />}
        <link rel="canonical" href={url} />
        <link rel="alternate" hrefLang="pt-BR" href={profile.url + "/"} />
        <link rel="alternate" hrefLang="en" href={profile.url + "/en"} />
        <link rel="alternate" hrefLang="x-default" href={profile.url + "/"} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={content.intro} />
        <meta property="og:url" content={url} />
        <meta property="og:locale" content={en ? "en_US" : "pt_BR"} />
      </Head>
      <Portfolio en={en} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, "\\u003c"),
      }} />
    </>
  );
}
