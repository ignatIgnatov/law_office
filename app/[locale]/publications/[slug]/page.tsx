import { publicationsData, PublicationData } from "../data";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";

export async function generateStaticParams() {
  return publicationsData.map((pub) => ({
    slug: pub.slug,
  }));
}

const getPublication = (slug: string): PublicationData | undefined => {
  return publicationsData.find((pub) => pub.slug === slug);
};

export default async function PublicationPage({
  params,
}: {
  params: { slug: string };
}) {
  const pub = getPublication(params.slug);
  const locale = await getLocale();

  if (!pub) {
    notFound();
  }

  const pubLocaleData = pub[locale as "en" | "bg"] || pub.en;

  return (
    <>
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-4 font-serif">{pubLocaleData.title}</h1>
            <p className="text-gray-500 mb-8">{pub.date}</p>
            {/* <Image
              src={pub.imageUrl}
              alt={pubLocaleData.title}
              width={800}
              height={400}
              className="rounded-lg shadow-lg mb-8"
            /> */}
            <div
              className="prose lg:prose-xl"
              dangerouslySetInnerHTML={{ __html: pubLocaleData.content }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
