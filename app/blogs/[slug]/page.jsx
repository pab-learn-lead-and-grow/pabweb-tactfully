import { notFound } from "next/navigation";
import { getBlogBySlug } from "@/app/actions/getBlogBySlug";
import BlogContent from "@/components/Blogs/BlogContent";
import BreadcrumbSchema from "@/components/Schema/BreadcrumbSchema";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://radhyaeducationacademy.com";

export const revalidate = 3600;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getBlogBySlug(slug);

  if (!data) {
    return {
      title: "Not Found | Radhya Education Academy",
      robots: { index: false, follow: false },
    };
  }

  const { article, imageUrl, articleSchema } = data;

  return {
    title: article.metaTitle?.trim() || article.title,
    description: article.metaDescription?.trim() || article.excerpt || "Read the latest blogs and articles from Radhya Education Academy",
    alternates: {
      canonical: `${siteUrl}/blogs/${slug}/`,
    },
    openGraph: {
      title: article.metaTitle?.trim() || article.title,
      description: article.metaDescription?.trim() || article.excerpt,
      url: `${siteUrl}/blogs/${slug}/`,
      siteName: "Radhya Education Academy",
      type: "article",
      images: imageUrl ? [{ url: imageUrl }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: article.metaTitle?.trim() || article.title,
      description: article.metaDescription?.trim() || article.excerpt,
      images: [imageUrl],
      creator: "@radhyaeducation",
    },
    other: {
      "schema-article": JSON.stringify(articleSchema),
    },
  };
}

export default async function BlogPage({ params }) {
  const { slug } = await params;
  const data = await getBlogBySlug(slug);

  if (!data) {
    notFound();
  }

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", item: siteUrl },
          { name: "Blogs", item: `${siteUrl}/blogs/` },
          { name: data.article.title, item: `${siteUrl}/blogs/${slug}/` },
        ]}
      />
      <BlogContent 
        article={data.article}
        articleFormattedDate={data.articleFormattedDate}
        categoryData={data.categoryData}
        related={data.related}
        imageUrl={data.imageUrl}
        articleSchema={data.articleSchema}
        faqSchema={data.faqSchema}
      />
    </>
  );
}
