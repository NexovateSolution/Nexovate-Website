import Link from 'next/link';
import Image from 'next/image';
import { placeholderPosts } from '@/lib/posts';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export const LatestPostSection = () => {
  // Assuming the first post in the array is the latest one
  const latestPost = placeholderPosts[0];

  if (!latestPost) {
    return null; // Don't render anything if there are no posts
  }

  return (
    <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">From Our Blog</h2>
          <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
            Check out our latest article for insights on technology and business growth.
          </p>
        </div>
        <div className="max-w-4xl mx-auto bg-card rounded-lg shadow-lg overflow-hidden md:flex">
          <div className="md:w-1/2">
            <Image
              src={latestPost.image}
              alt={latestPost.title}
              width={600}
              height={400}
              className="w-full h-64 md:h-full object-cover"
            />
          </div>
          <div className="p-8 md:w-1/2 flex flex-col justify-center">
            <div className="flex flex-wrap gap-2 mb-3">
              {latestPost.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-semibold bg-primary/10 text-primary px-2 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="text-2xl font-bold mb-3 text-card-foreground">{latestPost.title}</h3>
            <p className="text-muted-foreground mb-6">{latestPost.excerpt}</p>
            <Link href={`/blog/${latestPost.slug}`}>
              <Button variant="default">
                Read More
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
