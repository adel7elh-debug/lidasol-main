import { absoluteUrl, SITE_NAME } from "@/app/_lib/site";

export function ServiceSchema({name,description,path,image}:{
  name:string;description:string;path:string;image:string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absoluteUrl(path+"#service"),
    name, description, url: absoluteUrl(path), image: absoluteUrl(image),
    provider: {"@id":absoluteUrl("/#cabinet"),name:SITE_NAME},
    areaServed: {"@type":"Country",name:"Maroc"},
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>;
}
